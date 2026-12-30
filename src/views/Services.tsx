import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProjetosRelacionados from "@/components/ProjetosRelacionados";
import Section from "@/components/Section";
import { servicos } from "@/lib/servicos";

const combinacoes = [
  { titulo: "Abrindo a empresa", texto: "Marca, site e cartão prontos para o primeiro cliente." },
  { titulo: "Querendo vender mais", texto: "Página de venda, criativos e tráfego pago no mesmo plano." },
  { titulo: "Organizando a operação", texto: "Diagnóstico, sistema sob medida e automação do que é repetitivo." },
];

const Services = () => (
  <Layout>
    <PageHero tag="Serviços" title="Contrate uma área ou a equipe inteira." description="Cada serviço funciona sozinho. Juntos, eles economizam o tempo que você gastaria alinhando fornecedores." />

    <section className="pb-14 md:pb-24">
      <div className="container px-5 md:px-8">
        <h2 className="sr-only">Lista de serviços</h2>
        <ul className="border-t border-border">
          {servicos.map((s) => (
            <li key={s.caminho}>
              <Link href={s.caminho} className="group grid items-center gap-x-10 gap-y-2 border-b border-border py-6 md:grid-cols-[1.3fr_1fr_auto] md:py-9">
                <span className="titulo text-[clamp(1.8rem,4vw,3.4rem)] transition-colors group-hover:text-primary">{s.nome}</span>
                <span className="texto max-w-[46ch]">{s.resumo}</span>
                <ArrowRight aria-hidden size={28} className="hidden text-primary transition-transform duration-300 group-hover:translate-x-2 md:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <Section className="bg-secondary">
      <h2 className="titulo-2 max-w-[13.5em]">O que costuma andar junto.</h2>
      <dl className="mt-10 grid gap-x-10 gap-y-8 md:mt-14 md:grid-cols-3">
        {combinacoes.map((c) => <div key={c.titulo}><dt className="titulo-3">{c.titulo}</dt><dd className="texto mt-2 max-w-[40ch]">{c.texto}</dd></div>)}
      </dl>
      <Link href="/metodologia" className="link mt-10">Ver como trabalhamos <ArrowRight size={18} aria-hidden /></Link>
    </Section>

    <ProjetosRelacionados slugs={["sua-grafica-bh", "teggly", "parapente-arraial"]} titulo="Serviços virando projeto" />
    <CTASection title="Não sabe qual deles escolher?" description="Conte o problema. No diagnóstico gratuito a gente diz o que resolve, mesmo que seja só um deles." />
  </Layout>
);

export default Services;
