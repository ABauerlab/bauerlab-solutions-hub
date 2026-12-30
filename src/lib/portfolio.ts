import dados from "@/data/portfolio.json";
import manifesto from "../../public/vitrine/manifest.json";

export type Categoria = "site" | "loja" | "sistema" | "produto";
export type TipoCaptura = "capa" | "mini" | "mobile" | "longa";

export interface Projeto {
  slug: string;
  nome: string;
  dominio: string;
  categoria: Categoria;
  destaque?: number;
  local: string;
  grupo?: boolean;
  resumo: string;
  contexto: string;
  entregas: string[];
  resultados?: string;
}

export interface ArquivoCaptura { arquivo: string; w: number; h: number }
export type SiteCapturado = Record<TipoCaptura, ArquivoCaptura> & { online: boolean; mudouEm: string };
export interface Manifesto { verificadoEm: string; base?: string; sites: Record<string, SiteCapturado> }

/** Capturas embutidas no build. O navegador troca por versões mais novas quando existem (ver Captura.tsx). */
export const capturas = manifesto as unknown as Manifesto;

export const categorias: Record<Categoria, string> = {
  site: "Site",
  loja: "Loja virtual",
  sistema: "Sistema",
  produto: "Produto próprio",
};

export const projetos: Projeto[] = (dados as Projeto[]).filter((p) => capturas.sites[p.slug]?.online);

export const destaques = projetos
  .filter((p) => p.destaque)
  .sort((a, b) => a.destaque! - b.destaque!);

export const projetoPorSlug = (slug: string) => projetos.find((p) => p.slug === slug);
export const caminhoProjeto = (p: Pick<Projeto, "slug">) => `/projetos/${p.slug}`;
