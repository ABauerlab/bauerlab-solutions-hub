import CTASection from "@/components/CTASection";
import Faq from "@/components/Faq";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProjetosRelacionados from "@/components/ProjetosRelacionados";
import Section from "@/components/Section";
import TabelaCampanhas from "@/components/TabelaCampanhas";

const etapas = [
  { titulo: "Conferir o rastreamento", texto: "Pixel, eventos de conversão e domínio verificado vêm primeiro. Sem isso, toda decisão é tomada com dado incompleto." },
  { titulo: "Testar anúncio e público", texto: "Rodamos variações controladas de ângulo, formato e segmentação e cortamos cedo o que não responde." },
  { titulo: "Ler o funil inteiro", texto: "CTR mostra se o anúncio chamou atenção e CPC mostra quanto custou o clique. O que decide é o custo por lead, conversa ou venda." },
  { titulo: "Ajustar toda semana", texto: "Cada relatório vira mudança de verba, público ou criativo para o ciclo seguinte." },
];

const faq = [
  { question: "Vocês garantem resultado com anúncios pagos?", answer: "Não prometemos resultado garantido, porque cada conta e cada nicho se comporta de um jeito. Trabalhamos com dados reais e relatório recorrente." },
  { question: "Como sei se minha conta está rastreando corretamente?", answer: "Fazemos auditoria de pixel e eventos de conversão antes de escalar qualquer campanha. Já identificamos e corrigimos essa falha em contas que operamos." },
  { question: "Recebo relatório do desempenho?", answer: "Sim. Toda segunda-feira, clientes ativos recebem investimento por canal, CTR, CPC, custo por resultado e a comparação com o ciclo anterior." },
];

const TrafegoPago = () => (
  <Layout>
    <PageHero
      tag="Tráfego pago"
      pai={{ nome: "Serviços", href: "/servicos" }}
      title="Você sabe quanto custou cada cliente que chamou?"
      description="Estruturamos e operamos campanhas de anúncio com rastreamento conferido, teste de criativo e relatório toda segunda-feira."
    />

    <Section className="tinta">
      <div className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <h2 className="titulo-2">Números das contas que operamos.</h2>
        <p className="texto">CTR é a porcentagem de pessoas que viram o anúncio e clicaram. O custo ao lado mostra quanto saiu cada clique, lead ou conversa.</p>
      </div>
      <TabelaCampanhas />
    </Section>

    <Section>
      <h2 className="titulo-2 max-w-[12.2em]">Como estruturamos uma campanha.</h2>
      <ol className="mt-10 border-t border-border md:mt-14">
        {etapas.map((e, i) => (
          <li key={e.titulo} className="grid gap-2 border-b border-border py-6 md:grid-cols-[1fr_1.6fr] md:gap-12 md:py-8">
            <h3 className="titulo-3"><span className="text-primary">{i + 1}.</span> {e.titulo}</h3>
            <p className="texto max-w-[62ch]">{e.texto}</p>
          </li>
        ))}
      </ol>
    </Section>

    <Section className="bg-secondary">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="titulo-2">Uma falha que o relatório escondia.</h2>
          <p className="texto mt-6 max-w-[56ch]">
            Na conta da Kodara, a campanha de vendas não registrava as compras pelo pixel. É um problema comum: o custo por resultado parece pior do que é e a verba vai para o lugar errado. Corrigimos o rastreamento antes de aumentar o investimento.
          </p>
        </div>
        <div>
          <h2 className="titulo-2">Relatório toda segunda-feira.</h2>
          <p className="texto mt-6 max-w-[56ch]">
            Investimento por canal, CTR, CPC, custo por resultado e comparação com a semana anterior. O objetivo é sair com uma decisão: o que aumentar, o que pausar e o que testar em seguida.
          </p>
        </div>
      </div>
    </Section>

    <ProjetosRelacionados slugs={["mindra-performance", "mambaia", "vista-kodara"]} titulo="As contas por trás dos números" />
    <Faq items={faq} />
    <CTASection title="Quanto custa um cliente para você hoje?" description="Se a resposta for não sei, já temos por onde começar. O diagnóstico da conta é gratuito." />
  </Layout>
);

export default TrafegoPago;
