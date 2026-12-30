"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { capturas, type Manifesto, type SiteCapturado, type TipoCaptura } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

/**
 * As capturas novas são publicadas pelo GitHub Actions na branch "vitrine".
 * O site mostra a imagem embutida no build e troca pela nova quando ela existe,
 * sem precisar subir o site de novo na Hostinger.
 */
const MANIFESTO_AO_VIVO = "https://raw.githubusercontent.com/ABauerlab/bauerlab-solutions-hub/vitrine/manifest.json";

let pedido: Promise<Manifesto | null> | null = null;
/** Guardado fora do React: nas próximas páginas a imagem nova já é a primeira a aparecer. */
let guardado: Manifesto | null = null;
const buscarManifesto = () =>
  (pedido ??= fetch(MANIFESTO_AO_VIVO)
    .then((r) => (r.ok ? r.json() : null))
    .then((m: Manifesto | null) => (guardado = m?.base && m.verificadoEm > capturas.verificadoEm ? m : null))
    .catch(() => null));

export function useManifesto() {
  const [aoVivo, setAoVivo] = useState<Manifesto | null>(guardado);
  useEffect(() => {
    if (guardado) return;
    let ativo = true;
    const id = window.setTimeout(() => buscarManifesto().then((m) => ativo && setAoVivo(m)), 600);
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

interface Fonte { base: string; site: SiteCapturado }

const fonteNova = (m: Manifesto | null, slug: string, tipo: TipoCaptura): Fonte | null => {
  const nova = m?.sites[slug];
  return m?.base && nova && nova[tipo].arquivo !== capturas.sites[slug][tipo].arquivo ? { base: m.base, site: nova } : null;
};

/**
 * Uma imagem que já apareceu nunca tem o endereço trocado: isso a apagava por um instante.
 * A versão nova é carregada por cima, invisível, e surge em transição quando está pronta.
 */
const Captura = ({ slug, alt, tipo = "capa", mobileEmTelaPequena, sizes = "(max-width: 768px) 100vw, 50vw", prioridade, className }: CapturaProps) => {
  const aoVivo = useManifesto();
  const local = useMemo<Fonte>(() => ({ base: LOCAL, site: capturas.sites[slug] }), [slug]);
  const [atual, setAtual] = useState<Fonte>(() => fonteNova(guardado, slug, tipo) ?? local);
  const [camada, setCamada] = useState<Fonte | null>(null);
  const [pronta, setPronta] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const nova = fonteNova(aoVivo, slug, tipo);
    if (!nova || atual.base === nova.base || camada) return;
    if (ref.current?.complete) setCamada(nova);
    else setAtual(nova); // ainda não apareceu: já carrega a nova
    // Só reage à chegada do manifesto.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aoVivo]);

  const imagem = ({ base, site }: Fonte, porCima: boolean) => {
    const img = site[tipo];
    return (
      <picture>
        {mobileEmTelaPequena && <source media="(max-width: 767px)" srcSet={base + site.mobile.arquivo} width={site.mobile.w} height={site.mobile.h} />}
        <img
          ref={porCima ? undefined : ref}
          src={base + img.arquivo}
          srcSet={tipo === "capa" ? `${base}${site.mini.arquivo} ${site.mini.w}w, ${base}${img.arquivo} ${img.w}w` : undefined}
          sizes={tipo === "capa" ? sizes : undefined}
          width={img.w}
          height={img.h}
          alt={porCima ? "" : alt}
          loading={prioridade && !porCima ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onLoad={porCima ? (e) => { e.currentTarget.decode().catch(() => undefined).then(() => setPronta(true)); } : undefined}
          onError={() => (porCima ? setCamada(null) : base !== LOCAL && setAtual(local))}
          className={cn("block h-auto w-full", className, porCima && "captura-nova", porCima && pronta && "captura-pronta")}
        />
      </picture>
    );
  };

  return (
    <>
      {imagem(atual, false)}
      {camada && imagem(camada, true)}
    </>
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
