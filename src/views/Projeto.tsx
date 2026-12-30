import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Captura, { LinkDoSite } from "@/components/Captura";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { campanhas } from "@/lib/campanhas";
import { caminhoProjeto, categorias, projetos, type Projeto as TProjeto } from "@/lib/portfolio";

const Projeto = ({ projeto: p }: { projeto: TProjeto }) => {
  const proximo = projetos[(projetos.findIndex((x) => x.slug === p.slug) + 1) % projetos.length];
  const campanha = campanhas.find((c) => c.id === p.resultados);

  return (
    <Layout>
      <PageHero tag={p.nome} pai={{ nome: "Projetos", href: "/projetos" }} title={p.nome} description={p.resumo}>
        <LinkDoSite slug={p.slug} dominio={p.dominio} className="botao-cheio mt-8">Abrir {p.dominio} <ArrowUpRight size={18} aria-hidden /></LinkDoSite>
      </PageHero>

      <div className="container px-5 md:px-8">
        <div className="relative pb-10 pr-8 md:pb-14 md:pr-20">
          <div className="captura"><Captura slug={p.slug} alt={`Página inicial de ${p.nome} no computador`} sizes="100vw" prioridade /></div>
          <div className="celular absolute bottom-0 right-0 w-[24%] md:w-[17%]"><Captura slug={p.slug} tipo="mobile" alt={`Página inicial de ${p.nome} no celular`} /></div>
        </div>
      </div>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className="titulo-2">O que precisava ser resolvido</h2>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed md:text-xl">{p.contexto}</p>
            {campanha && (
              <div className="mt-12">
                <h2 className="titulo-2">O que a campanha entregou</h2>
                <dl className="mt-6 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
                  {[["CTR", campanha.ctr], ["Custo", campanha.custo], ["Resultado", campanha.volume]].map(([k, v]) => (
                    <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="titulo-3 mt-1">{v}</dd></div>
                  ))}
                </dl>
                <p className="texto mt-6 max-w-[62ch]">{campanha.contexto}</p>
              </div>
            )}
          </div>
          <div>
            <h2 className="titulo-3">O que entregamos</h2>
            <ul className="mt-4 border-t border-border">
              {p.entregas.map((e) => <li key={e} className="border-b border-border py-3.5 leading-relaxed">{e}</li>)}
            </ul>
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt className="text-muted-foreground">Tipo</dt><dd>{categorias[p.categoria]}</dd>
              <dt className="text-muted-foreground">Local</dt><dd>{p.local}</dd>
              {p.grupo && <><dt className="text-muted-foreground">Vínculo</dt><dd><Link href="/empresas-do-grupo" className="link">Marca do grupo BauerLab</Link></dd></>}
            </dl>
          </div>
        </div>
      </Section>

      <Section className="bg-secondary">
        <h2 className="titulo-2">Role a página inteira.</h2>
        <div role="region" aria-label={`Página completa de ${p.nome}`} tabIndex={0} className="captura mt-8 h-[70vh] max-h-[760px] !overflow-y-auto overscroll-auto md:mt-12">
          <Captura slug={p.slug} tipo="longa" alt={`Página completa de ${p.nome}, do topo ao rodapé`} />
        </div>
      </Section>

      <Section>
        <Link href={caminhoProjeto(proximo)} className="group grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <span>
            <span className="text-muted-foreground">Próximo projeto</span>
            <span className="titulo-1 mt-2 block transition-colors group-hover:text-primary">{proximo.nome} <ArrowRight aria-hidden className="inline h-[0.7em] w-[0.7em] transition-transform duration-300 group-hover:translate-x-2" /></span>
          </span>
          <span className="captura block aspect-[16/10]"><Captura slug={proximo.slug} alt="" className="h-full object-cover object-top" /></span>
        </Link>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default Projeto;
