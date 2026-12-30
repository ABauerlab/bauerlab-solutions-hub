"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Captura from "@/components/Captura";
import { caminhoProjeto, categorias, destaques } from "@/lib/portfolio";
import { getWhatsAppUrl } from "@/lib/contact";

const TITULO = "Sites, sistemas e anúncios que trabalham todo dia.";

const K = 80; // rigidez e amortecimento da mola de cada tela
const C = 13;

/** Abertura: fileira de telas reais que sobem em onda perto do cursor. */
const VitrineHero = () => {
  const palco = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);

  useEffect(() => {
    const el = palco.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const telas = Array.from(el.querySelectorAll<HTMLElement>("[data-tela]"));
    const mola = telas.map(() => ({ y: 0, v: 0 }));
    const toque = window.matchMedia("(pointer: coarse)").matches;
    let centros: number[] = [];
    let mouse: { x: number; y: number } | null = null;
    let foco = -1;
    let quadro = 0;
    let antes = 0;
    let inicioOnda = 0;
    let naTela = true;
    let ultimo = 0;
    let ociosoAte = performance.now() + 24000; // sem cursor, a onda passeia sozinha por um tempo

    const medir = () => {
      // Só a faixa esquerda de cada tela fica visível, então é ela que responde ao cursor.
      const base = el.getBoundingClientRect().left;
      const caixas = telas.map((t) => t.getBoundingClientRect().left - base);
      centros = caixas.map((x, i) => (i === 0 ? x + telas[0].offsetWidth / 2 : (x + caixas[i - 1]) / 2));
    };

    const passo = (t: number) => {
      const dt = Math.min((t - (antes || t)) / 1000, 0.05);
      antes = t;
      const altura = telas[0].offsetHeight * (toque ? 0.3 : 0.5);
      const largura = Math.max(90, el.clientWidth * 0.085);
      let x: number | null = mouse && mouse.y > el.clientHeight * 0.3 ? mouse.x : null;
      if (foco >= 0) x = centros[foco];
      else if (x === null && !mouse && t < ociosoAte) {
        inicioOnda ||= t;
        x = el.clientWidth * (0.5 - 0.44 * Math.cos((t - inicioOnda) * (toque ? 0.00055 : 0.0004)));
      }

      let movendo = foco < 0 && !mouse && t < ociosoAte;
      let maior = -1;
      let maiorY = 0.35;
      telas.forEach((tela, i) => {
        const alvo = x === null ? 0 : Math.exp(-((centros[i] - x) ** 2) / largura ** 2);
        const m = mola[i];
        for (let s = 0; s < 4; s++) {
          m.v += ((alvo - m.y) * K - m.v * C) * (dt / 4);
          m.y += m.v * (dt / 4);
        }
        if (Math.abs(m.v) > 0.002 || Math.abs(alvo - m.y) > 0.002) movendo = true;
        if (alvo > maiorY) { maiorY = alvo; maior = i; }
        tela.style.setProperty("--sobe", `${(-m.y * altura).toFixed(1)}px`);
      });
      if (maior >= 0 && maior !== ultimo) { ultimo = maior; setAtivo(maior); }
      quadro = movendo && naTela ? requestAnimationFrame(passo) : 0;
      if (!quadro) antes = 0;
    };
    const acordar = () => { if (!quadro && naTela) quadro = requestAnimationFrame(passo); };

    const mover = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
      acordar();
    };
    const sair = () => { mouse = null; inicioOnda = 0; ociosoAte = performance.now() + 24000; acordar(); };
    const focar = (e: FocusEvent) => { foco = telas.indexOf(e.target as HTMLElement); acordar(); };
    const desfocar = () => { foco = -1; acordar(); };

    medir();
    acordar();
    const secao = el.parentElement!;
    const obs = new IntersectionObserver(([e]) => { naTela = e.isIntersecting; acordar(); });
    // Ao rolar, as telas viram de frente e se abrem em leque.
    let quadroRolagem = 0;
    const abrir = () => {
      quadroRolagem = 0;
      el.style.setProperty("--abre", Math.min(1, Math.max(0, window.scrollY / secao.offsetHeight)).toFixed(4));
    };
    const rolar = () => { quadroRolagem ||= requestAnimationFrame(abrir); };
    abrir();
    window.addEventListener("scroll", rolar, { passive: true });
    obs.observe(el);
    window.addEventListener("resize", medir);
    secao.addEventListener("pointermove", mover);
    secao.addEventListener("pointerleave", sair);
    el.addEventListener("focusin", focar);
    el.addEventListener("focusout", desfocar);
    return () => {
      cancelAnimationFrame(quadro);
      cancelAnimationFrame(quadroRolagem);
      window.removeEventListener("scroll", rolar);
      obs.disconnect();
      window.removeEventListener("resize", medir);
      secao.removeEventListener("pointermove", mover);
      secao.removeEventListener("pointerleave", sair);
      el.removeEventListener("focusin", focar);
      el.removeEventListener("focusout", desfocar);
    };
  }, []);

  const projeto = destaques[ativo];

  return (
    <section className="violeta relative flex min-h-[100svh] flex-col overflow-hidden md:h-[100svh] md:max-h-[1080px] md:min-h-[720px]">
      <div className="container px-5 pt-28 md:px-8 md:pt-[clamp(6.5rem,14vh,9rem)] lg:grid lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-x-10">
        <h1 className="titulo max-w-[10.1em] text-[clamp(2.55rem,6.3vw,6rem)] !leading-[0.98]">
          {TITULO.split(" ").map((palavra, i) => (
            <span key={i}><span className="palavra"><span style={{ animationDelay: `${i * 55}ms` }}>{palavra}</span></span>{" "}</span>
          ))}
        </h1>
        <div className="mt-6 max-w-[46ch] lg:mt-2">
          <p className="text-lg leading-relaxed md:text-xl">
            A BauerLab é uma agência digital de Belo Horizonte. As telas abaixo são projetos nossos, no ar agora.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={getWhatsAppUrl("Olá! Vim pelo site e quero pedir um orçamento.")} target="_blank" rel="noopener noreferrer" className="botao bg-white text-[hsl(256_87%_46%)] hover:bg-white/90">
              Pedir orçamento
            </a>
            <Link href="/projetos" className="botao border border-white/50 hover:border-white hover:bg-white/10">Ver projetos</Link>
          </div>
        </div>
        <p aria-hidden className="mt-8 min-h-[3.1em] md:min-h-0 lg:mt-6">
          <span className="font-semibold">{projeto.nome}</span>, {categorias[projeto.categoria].toLowerCase()} <span className="block md:inline"><span className="hidden md:inline">em </span>{projeto.dominio}</span>
        </p>
      </div>

      <div ref={palco} className="vitrine-palco">
        {destaques.map((p, i) => (
          <Link
            key={p.slug}
            href={caminhoProjeto(p)}
            data-tela
            prefetch={false}
            draggable={false}
            className="vitrine-tela group"
            style={{ "--i": i, zIndex: destaques.length - i } as React.CSSProperties}
          >
            <Captura slug={p.slug} alt={`Ver o projeto ${p.nome}`} mobileEmTelaPequena sizes="(max-width: 767px) 46vw, 34vw" prioridade={i < 5} className="h-full object-cover object-left-top" />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default VitrineHero;
