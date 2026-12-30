// Gera a imagem de compartilhamento (1200x630) de cada projeto. Roda sozinho antes do build.
import { mkdir, readFile } from "node:fs/promises";
import sharp from "sharp";

const { sites } = JSON.parse(await readFile("public/vitrine/manifest.json", "utf8"));
await mkdir("public/og", { recursive: true });
await Promise.all(
  Object.entries(sites).map(([slug, s]) =>
    sharp(`public/vitrine/${s.capa.arquivo}`).resize(1200, 630, { position: "top" }).jpeg({ quality: 82 }).toFile(`public/og/${slug}.jpg`),
  ),
);
console.log(`${Object.keys(sites).length} imagens de compartilhamento prontas.`);
