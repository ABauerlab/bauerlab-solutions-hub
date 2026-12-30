import { ReactNode } from "react";
import Link from "next/link";
import Captura from "@/components/Captura";
import CTASection from "@/components/CTASection";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProjetosRelacionados from "@/components/ProjetosRelacionados";
import Section from "@/components/Section";
import ServiceDetailList from "@/components/ServiceDetailList";
import { pageMetadata } from "@/lib/metadata";
import { paginasServico, type ChaveServico, type PaginaServico } from "@/lib/paginas-servico";
import { caminhoProjeto, projetoPorSlug } from "@/lib/portfolio";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/schema";

export const metadataServico = (chave: ChaveServico) => {
  const p = paginasServico[chave];
  return pageMetadata({ title: p.metaTitulo, description: p.metaDescricao, path: p.caminho });
};

const Servico = ({ chave, abertura, children }: { chave: ChaveServico; abertura?: ReactNode; children?: ReactNode }) => {
  const p: PaginaServico = paginasServico[chave];
  const capa = p.capa ? projetoPorSlug(p.projetos[0]) : undefined;
  const relacionados = capa ? p.projetos.slice(1) : p.projetos;

  const telaDoProjeto = capa && (
        <div className="container px-5 md:px-8">
          <Link href={caminhoProjeto(capa)} className="group block">
            <span className="relative block pb-8 pr-6 md:pb-12 md:pr-16">
              <span className="captura block"><Captura slug={capa.slug} alt={`Página inicial de ${capa.nome}`} sizes="100vw" prioridade={!p.foto} /></span>
              <span className="celular absolute bottom-0 right-0 block w-[24%] transition-transform duration-500 ease-out group-hover:-translate-y-3 md:w-[16%]"><Captura slug={capa.slug} tipo="mobile" alt="" /></span>
            </span>
            <span className="mt-4 block text-muted-foreground"><span className="font-semibold text-foreground underline decoration-primary/40 decoration-2 underline-offset-4 group-hover:decoration-primary">{capa.nome}</span>, {capa.dominio}</span>
          </Link>
        </div>
      );

  return (
    <Layout>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Serviços", path: "/servicos" }, { name: p.nome, path: p.caminho }])} />
      <JsonLd data={serviceJsonLd({ name: p.nome, description: p.metaDescricao, path: p.caminho })} />
      <PageHero tag={p.nome} pai={{ nome: "Serviços", href: "/servicos" }} title={p.titulo} description={p.descricao} />

      {abertura}
      {p.foto && (
        <div className="container px-5 md:px-8">
          <div className="captura">
            <img src={`/servicos-fotos/${p.foto}.webp`} srcSet={`/servicos-fotos/${p.foto}-mini.webp 800w, /servicos-fotos/${p.foto}.webp 1344w`} sizes="100vw" width={1344} height={756} alt="" fetchPriority="high" className="block h-auto w-full" />
          </div>
        </div>
      )}
      {!p.foto && telaDoProjeto}

      <Section>
        <div className="mb-8 grid gap-4 md:mb-12 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <h2 className="titulo-2">O que entregamos</h2>
          <p className="texto max-w-[60ch] lg:self-end">{p.intro}</p>
        </div>
        <ServiceDetailList items={p.itens} />
      </Section>

      {p.texto && (
        <Section className="bg-secondary">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="titulo-2">{p.texto.titulo}</h2>
              <div className="texto mt-6 max-w-[56ch] space-y-4">{p.texto.paragrafos.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
            <dl className="grid content-start gap-x-8 gap-y-8 sm:grid-cols-2">
              {p.texto.pontos.map((x) => (
                <div key={x.titulo}><dt className="titulo-3">{x.titulo}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{x.texto}</dd></div>
              ))}
            </dl>
          </div>
        </Section>
      )}

      {p.foto && telaDoProjeto && <div className="pt-14 md:pt-24">{telaDoProjeto}</div>}
      {children}
      {relacionados.length > 1 && <ProjetosRelacionados slugs={relacionados} />}
      <Faq items={p.faq} />
      <CTASection title={p.cta.titulo} description={p.cta.descricao} />
    </Layout>
  );
};

export default Servico;
