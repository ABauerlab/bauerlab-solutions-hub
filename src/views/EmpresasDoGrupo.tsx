import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Captura, { LinkDoSite } from "@/components/Captura";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProjetosRelacionados from "@/components/ProjetosRelacionados";
import Section from "@/components/Section";
import { caminhoProjeto, projetos } from "@/lib/portfolio";

const marcas = projetos.filter((p) => p.grupo);
const produtos = projetos.filter((p) => p.categoria === "produto").map((p) => p.slug);

const EmpresasDoGrupo = () => (
  <Layout>
    <PageHero tag="Empresas do grupo" title="Marcas que a gente opera todo dia." description="Além de atender clientes, a BauerLab constrói e mantém negócios próprios. É neles que testamos o que depois recomendamos." />
    <Section className="!pt-0">
      <div className="space-y-16 md:space-y-28">
        {marcas.map((p, i) => (
          <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className={`captura aspect-[16/10] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
              <Captura slug={p.slug} alt={`Página inicial de ${p.nome}`} sizes="(max-width: 1024px) 100vw, 60vw" prioridade={i === 0} className="h-full object-cover object-top" />
            </div>
            <div className="lg:col-span-5">
              <h2 className="titulo-2">{p.nome}</h2>
              <p className="texto mt-4">{p.resumo}</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link href={caminhoProjeto(p)} className="link">Ver o projeto <ArrowRight size={18} aria-hidden /></Link>
                <LinkDoSite slug={p.slug} dominio={p.dominio} className="link">{p.dominio} <ArrowUpRight size={18} aria-hidden /></LinkDoSite>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
    <ProjetosRelacionados slugs={produtos} titulo="Produtos digitais próprios" />
    <CTASection title="Quer tirar a sua marca do papel?" description="Usamos com você o mesmo processo que usamos nas nossas." />
  </Layout>
);

export default EmpresasDoGrupo;
