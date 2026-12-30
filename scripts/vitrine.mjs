// Fotografa os sites do portfólio e grava imagens + manifesto em public/vitrine.
//
//   npm run vitrine                 todos os sites
//   npm run vitrine -- teggly asari só os slugs informados
//
// A lista de sites fica em src/data/portfolio.json. Se um site falhar, a última
// captura boa é mantida. Depois de 3 falhas seguidas ele sai do ar na vitrine
// (online: false) e volta sozinho quando responder de novo.
import { chromium } from "playwright";
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const SAIDA = path.resolve(process.env.VITRINE_DIR ?? "public/vitrine");
const LIMITE_FALHAS = 3;
const MUDANCA_MINIMA = 0.03; // maior diferença em um trecho da tela (0 a 1) para considerar que o site mudou
const PARALELO = 3;

const sites = JSON.parse(await readFile("src/data/portfolio.json", "utf8"));
const filtro = process.argv.slice(2);
const alvo = filtro.length ? sites.filter((s) => filtro.includes(s.slug)) : sites;

await mkdir(SAIDA, { recursive: true });
const arquivoManifesto = path.join(SAIDA, "manifest.json");
const anterior = await readFile(arquivoManifesto, "utf8").then(JSON.parse, () => ({ sites: {} }));
const resultado = { ...anterior.sites };
// Miniaturas usadas só para comparar com a próxima captura. Ficam fora do manifesto, que vai para o visitante.
const arquivoImpressoes = path.join(SAIDA, "impressoes.json");
const impressoes = await readFile(arquivoImpressoes, "utf8").then(JSON.parse, () => ({}));

// Avisos de cookies e botões de chat cobrem o site na foto.
const CSS_LIMPEZA = `
  [class*="cookie" i]:not(body):not(html), [id*="cookie" i]:not(body):not(html),
  [class*="consent" i]:not(body):not(html), [aria-label*="cookie" i],
  .elfsight-app, #chat-widget, [class*="joinchat" i], [class*="chaty" i],
  [class*="whatsapp-float" i], [class*="floating-whatsapp" i] { display: none !important; }
  * { caret-color: transparent !important; }`;

async function limpar(page) {
  const recusar = page.getByRole("button", { name: /^(recusar|rechazar|aceitar|aceptar|aceitar cookies|entendi|entendido|decline|deny|ok)$/i }).first();
  await recusar.click({ timeout: 700 }).catch(() => {});
  await page.addStyleTag({ content: CSS_LIMPEZA }).catch(() => {});
  // Botões e balões fixos no rodapé da tela (chat, cookies sem classe reconhecível).
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("body *")) {
      const s = getComputedStyle(el);
      if (s.position !== "fixed") continue;
      const r = el.getBoundingClientRect();
      if (r.height && r.top > innerHeight * 0.45) el.style.setProperty("display", "none", "important");
    }
  });
}

async function percorrer(page) {
  // Rola a página inteira para disparar imagens e animações que esperam a rolagem.
  await page.evaluate(async () => {
    const fim = Math.min(document.documentElement.scrollHeight, 9000);
    for (let y = 0; y < fim; y += 500) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 500));
  });
}

async function abrir(contexto, url, rolar = 0) {
  const page = await contexto.newPage();
  const resposta = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45_000 });
  if (!resposta || resposta.status() >= 400) throw new Error(`HTTP ${resposta?.status() ?? "sem resposta"}`);
  await page.waitForLoadState("networkidle", { timeout: 9_000 }).catch(() => {});
  await page.waitForTimeout(2_200);
  await limpar(page);
  if (rolar) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), rolar);
    await page.waitForTimeout(1_200);
  }
  return page;
}

// Miniatura em cinza. Comparar trecho por trecho pega até troca de título ou de preço.
const impressao = (buffer, altura = 15) => sharp(buffer).resize(24, altura, { fit: "fill" }).greyscale().raw().toBuffer();

function diferenca(a, b) {
  if (!a || a.length !== b.length) return 1;
  let maior = 0;
  for (let i = 0; i < b.length; i++) maior = Math.max(maior, Math.abs(a[i] - b[i]));
  return maior / 255;
}

async function fotografar(navegador, site) {
  const url = `https://${site.dominio}`;
  const desktop = await navegador.newContext({ viewport: { width: 1440, height: 900 }, locale: "pt-BR", timezoneId: "America/Sao_Paulo" });
  const celular = await navegador.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "pt-BR", timezoneId: "America/Sao_Paulo",
  });
  try {
    const pd = await abrir(desktop, url, site.rolar?.desktop);
    const capa = await pd.screenshot({ type: "png" });
    await percorrer(pd);
    const altura = await pd.evaluate(() => document.documentElement.scrollHeight);
    const longa = await pd.screenshot({ type: "png", fullPage: true, clip: { x: 0, y: 0, width: 1440, height: Math.min(altura, 5200) } });
    const pm = await abrir(celular, url, site.rolar?.mobile);
    const mobile = await pm.screenshot({ type: "png" });
    return { capa, longa, mobile };
  } finally {
    await desktop.close();
    await celular.close();
  }
}

async function gravar(site, fotos) {
  const id = createHash("sha256").update(fotos.capa).update(fotos.mobile).digest("hex").slice(0, 8);
  const versoes = {
    capa: sharp(fotos.capa).resize(1280).webp({ quality: 80 }),
    mini: sharp(fotos.capa).resize(640).webp({ quality: 78 }),
    mobile: sharp(fotos.mobile).resize(520).webp({ quality: 78 }),
    longa: sharp(fotos.longa).resize(960).webp({ quality: 66 }),
  };
  const arquivos = {};
  for (const [nome, img] of Object.entries(versoes)) {
    const { data, info } = await img.toBuffer({ resolveWithObject: true });
    const arquivo = `${site.slug}-${nome}-${id}.webp`;
    await writeFile(path.join(SAIDA, arquivo), data);
    arquivos[nome] = { arquivo, w: info.width, h: info.height };
  }
  return arquivos;
}

const navegador = await chromium.launch();
const fila = [...alvo];
const agora = new Date().toISOString();
const relatorio = [];

await Promise.all(Array.from({ length: PARALELO }, async () => {
  for (let site = fila.shift(); site; site = fila.shift()) {
    const antes = resultado[site.slug];
    let fotos, erro;
    for (let tentativa = 0; tentativa < 2 && !fotos; tentativa++) {
      try { fotos = await fotografar(navegador, site); } catch (e) { erro = e; }
    }
    if (!fotos) {
      const falhas = (antes?.falhas ?? 0) + 1;
      if (antes) resultado[site.slug] = { ...antes, falhas, online: falhas < LIMITE_FALHAS && antes.online };
      relatorio.push(`falhou    ${site.dominio} (${falhas}x): ${String(erro?.message).split("\n")[0]}`);
      continue;
    }
    const digital = Buffer.concat([await impressao(fotos.capa), await impressao(fotos.mobile, 40), await impressao(fotos.longa, 60)]);
    const delta = diferenca(antes && impressoes[site.slug] && Buffer.from(impressoes[site.slug], "base64"), digital);
    if (delta < MUDANCA_MINIMA) {
      resultado[site.slug] = { ...antes, falhas: 0, online: true };
      relatorio.push(`igual     ${site.dominio}`);
    } else {
      resultado[site.slug] = { ...(await gravar(site, fotos)), online: true, falhas: 0, mudouEm: agora };
      impressoes[site.slug] = digital.toString("base64");
      relatorio.push(`atualizou ${site.dominio} (${(delta * 100).toFixed(1)}%)`);
    }
  }
}));
await navegador.close();

const slugs = new Set(sites.map((s) => s.slug));
for (const slug of Object.keys(resultado)) if (!slugs.has(slug)) delete resultado[slug];
for (const slug of Object.keys(impressoes)) if (!slugs.has(slug)) delete impressoes[slug];
const usados = new Set();
for (const s of Object.values(resultado)) for (const k of ["capa", "mini", "mobile", "longa"]) usados.add(s[k].arquivo);
for (const f of await readdir(SAIDA)) if (f.endsWith(".webp") && !usados.has(f)) await rm(path.join(SAIDA, f));

const ordenado = Object.fromEntries(sites.filter((s) => resultado[s.slug]).map((s) => [s.slug, resultado[s.slug]]));
await writeFile(arquivoManifesto, JSON.stringify({ verificadoEm: agora, sites: ordenado }, null, 1) + "\n");
await writeFile(arquivoImpressoes, JSON.stringify(impressoes) + "\n");

console.log(relatorio.sort().join("\n"));
if (relatorio.length && relatorio.every((l) => l.startsWith("falhou"))) process.exit(1);
