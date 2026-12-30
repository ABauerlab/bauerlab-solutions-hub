import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

const etapas = [
  { titulo: "Diagnóstico", texto: "Entendemos o negócio, o mercado, o público e o objetivo antes de propor qualquer solução.", recebe: "Uma leitura do que está travando e do que atacar primeiro." },
  { titulo: "Proposta", texto: "Escopo, prazo e entrega definidos antes de começar.", recebe: "Documento com o que será feito, quando e por quanto." },
  { titulo: "Produção", texto: "Execução com acompanhamento durante todo o processo.", recebe: "Prévias para acompanhar o andamento." },
  { titulo: "Validação", texto: "Revisamos juntos antes da entrega final, comparando com o que foi combinado.", recebe: "A versão quase final, com espaço para ajustes." },
  { titulo: "Entrega", texto: "Publicação, impressão ou evento, conforme o projeto.", recebe: "Tudo funcionando, com os acessos e a orientação de uso." },
  { titulo: "Acompanhamento", texto: "Nos projetos de tráfego pago, o relatório sai toda segunda-feira e vira ajuste.", recebe: "Números, comparação com a semana anterior e próximos passos." },
];

const Metodologia = () => (
  <Layout>
    <PageHero tag="Metodologia" title="Do primeiro contato ao relatório." description="O processo é o mesmo para um cartão de visita ou um sistema inteiro. Muda o tamanho, não o cuidado." />
    <Section className="!pt-0">
      <h2 className="sr-only">Etapas do processo</h2>
      <ol className="border-t border-border">
        {etapas.map((e, i) => (
          <li key={e.titulo} className="grid gap-x-12 gap-y-3 border-b border-border py-7 md:grid-cols-[1.1fr_1fr_1fr] md:py-10">
            <h3 className="titulo text-3xl md:text-4xl"><span className="text-primary">{i + 1}.</span> {e.titulo}</h3>
            <p className="texto">{e.texto}</p>
            <p className="leading-relaxed"><span className="font-semibold">Você recebe: </span>{e.recebe}</p>
          </li>
        ))}
      </ol>
      <Link href="/trafego-pago" className="link mt-10">Ver resultados de tráfego pago <ArrowRight size={18} aria-hidden /></Link>
    </Section>
    <CTASection title="Quer ver isso no seu projeto?" description="Explicamos como cada etapa funcionaria no seu caso." />
  </Layout>
);

export default Metodologia;
