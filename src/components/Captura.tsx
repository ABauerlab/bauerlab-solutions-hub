"use client";

import { useEffect, useState } from "react";
import { capturas, type Manifesto, type SiteCapturado, type TipoCaptura } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

/**
 * As capturas novas são publicadas pelo GitHub Actions na branch "vitrine".
 * O site mostra a imagem embutida no build e troca pela nova quando ela existe,
 * sem precisar subir o site de novo na Hostinger.
 */
const MANIFESTO_AO_VIVO = "https://raw.githubusercontent.com/ABauerlab/bauerlab-solutions-hub/vitrine/manifest.json";

let pedido: Promise<Manifesto | null> | null = null;
const buscarManifesto = () =>
  (pedido ??= fetch(MANIFESTO_AO_VIVO)
    .then((r) => (r.ok ? r.json() : null))
    .then((m: Manifesto | null) => (m?.base && m.verificadoEm > capturas.verificadoEm ? m : null))
    .catch(() => null));

export function useManifesto() {
  const [aoVivo, setAoVivo] = useState<Manifesto | null>(null);
  useEffect(() => {
    let ativo = true;
    const id = window.setTimeout(() => buscarManifesto().then((m) => ativo && setAoVivo(m)), 1200);
    return () => {
      ativo = false;
      window.clearTimeout(id);
    };
  }, []);
  return aoVivo;
}

const LOCAL = "/vitrine/";

interface CapturaProps {
  slug: string;
  alt: string;
  tipo?: Exclude<TipoCaptura, "mini">;
  /** Troca pela captura de celular em telas pequenas. */
  mobileEmTelaPequena?: boolean;
  sizes?: string;
  prioridade?: boolean;
  className?: string;
}

const Captura = ({ slug, alt, tipo = "capa", mobileEmTelaPequena, sizes = "(max-width: 768px) 100vw, 50vw", prioridade, className }: CapturaProps) => {
  const aoVivo = useManifesto();
  const embutida = capturas.sites[slug];
  const [atual, setAtual] = useState<{ base: string; site: SiteCapturado }>({ base: LOCAL, site: embutida });

  useEffect(() => {
    const nova = aoVivo?.sites[slug];
    if (!aoVivo?.base || !nova || nova[tipo].arquivo === embutida[tipo].arquivo) return;
    const teste = new Image();
    teste.onload = () => setAtual({ base: aoVivo.base!, site: nova });
    teste.src = aoVivo.base + nova[tipo === "capa" ? "mini" : tipo].arquivo;
  }, [aoVivo, embutida, slug, tipo]);

  const { base, site } = atual;
  const img = site[tipo];
  return (
    <picture>
      {mobileEmTelaPequena && <source media="(max-width: 767px)" srcSet={base + site.mobile.arquivo} width={site.mobile.w} height={site.mobile.h} />}
      <img
        src={base + img.arquivo}
        srcSet={tipo === "capa" ? `${base}${site.mini.arquivo} ${site.mini.w}w, ${base}${img.arquivo} ${img.w}w` : undefined}
        sizes={tipo === "capa" ? sizes : undefined}
        width={img.w}
        height={img.h}
        alt={alt}
        loading={prioridade ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        onError={() => base !== LOCAL && setAtual({ base: LOCAL, site: embutida })}
        className={cn("block h-auto w-full", className)}
      />
    </picture>
  );
};

export default Captura;

/** Some com o link se o site saiu do ar depois do último build. */
export const LinkDoSite = ({ slug, dominio, className, children }: { slug: string; dominio: string; className?: string; children: React.ReactNode }) => {
  const aoVivo = useManifesto();
  if (aoVivo?.sites[slug]?.online === false) return null;
  return (
    <a href={`https://${dominio}`} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
};

export const UltimaVerificacao = () => {
  const aoVivo = useManifesto();
  const data = new Date((aoVivo ?? capturas).verificadoEm);
  return (
    <time dateTime={data.toISOString()} suppressHydrationWarning>
      {data.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" })}
    </time>
  );
};
