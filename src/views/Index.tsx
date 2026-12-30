import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Captura, { LinkDoSite, UltimaVerificacao } from "@/components/Captura";
import CTASection from "@/components/CTASection";
import Faq from "@/components/Faq";
import Layout from "@/components/Layout";
import ProjetoCartao from "@/components/ProjetoCartao";
import Section from "@/components/Section";
import TabelaCampanhas from "@/components/TabelaCampanhas";
import VitrineHero from "@/components/VitrineHero";
import { faqHome } from "@/lib/faq-home";
import { caminhoProjeto, projetoPorSlug, projetos } from "@/lib/portfolio";
import { servicos } from "@/lib/servicos";

const pegar = (slugs: string[]) => slugs.map(projetoPorSlug).filter((p) => p !== undefined);

const etapas = [
  { titulo: "Diagnóstico", texto: "Entendemos o negócio, o público e o objetivo. É gratuito e vem antes de qualquer proposta." },
  { titulo: "Proposta", texto: "Escopo, prazo e valor fechados por escrito. Você sabe o que vai receber e quando." },
  { titulo: "Produção", texto: "Você acompanha o andamento e valida cada parte antes da entrega final." },
  { titulo: "Acompanhamento", texto: "Depois de publicar, medimos e ajustamos. Quem anuncia recebe relatório toda semana." },
];

const Index = () => {
  const [maior, ...outros] = pegar(["parapente-arraial", "sua-grafica-bh", "bruna-vitebro", "fluxo-dos-mercados", "mister-barbosa"]);
  const produtos = pegar(["teggly", "sualojalab", "astroweb-atlas"]);

  return (
    <Layout>
      <VitrineHero />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="titulo-2">Tudo com a mesma equipe.</h2>
            <p className="texto mt-5 max-w-[42ch]">
              Site, anúncio e marca feitos por fornecedores diferentes acabam falando línguas diferentes. Aqui eles nascem juntos.
            </p>
            <Link href="/servicos" className="link mt-6">Conhecer os serviços <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <ul className="border-t border-border">
            {servicos.map((s) => (
              <li key={s.caminho}>
                <Link href={s.caminho} className="group grid items-center gap-x-8 gap-y-1 border-b border-border py-5 md:grid-cols-[1fr_1.15fr_auto] md:py-6">
                  <span className="titulo text-2xl transition-colors group-hover:text-primary md:text-3xl">{s.nome}</span>
                  <span className="leading-relaxed text-muted-foreground">{s.resumo}</span>
                  <ArrowRight aria-hidden className="hidden text-primary transition-transform duration-300 group-hover:translate-x-1.5 md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className="bg-secondary">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 md:mb-16">
          <h2 className="titulo-2 max-w-[18ch]">{projetos.length} projetos no ar, do parapente ao direito penal.</h2>
          <p className="max-w-[40ch] leading-relaxed text-muted-foreground">
            As telas são fotografadas dos sites reais, de forma automática. Última verificação em <UltimaVerificacao />.
          </p>
        </div>
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20">
          <ProjetoCartao projeto={maior} comCelular sizes="100vw" className="md:col-span-2" />
          {outros.map((p, i) => <ProjetoCartao key={p.slug} projeto={p} comCelular={i === 1 || i === 2} />)}
        </div>
        <Link href="/projetos" className="botao-cheio mt-12 md:mt-16">Ver todos os projetos <ArrowRight size={18} aria-hidden /></Link>
      </Section>

      <Section className="tinta">
        <div className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h2 className="titulo-2">Anúncio se mede pelo custo do resultado.</h2>
          <p className="texto">
            Números de contas que operamos, sem projeção. Curtida não entra na tabela: o que decide é quanto custou cada visita, lead ou conversa.
          </p>
        </div>
        <TabelaCampanhas />
        <Link href="/trafego-pago" className="link mt-10">Como estruturamos uma campanha <ArrowRight size={18} aria-hidden /></Link>
      </Section>

      <Section>
        <h2 className="titulo-2 max-w-[20ch]">Também construímos os nossos próprios sistemas.</h2>
        <p className="texto mt-5 max-w-[60ch]">
          Manter um produto no ar todos os dias ensina o que nenhum projeto pontual ensina.
        </p>
        <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
          {produtos.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`captura aspect-[16/10] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <Captura slug={p.slug} alt={`Tela do ${p.nome}`} sizes="(max-width: 1024px) 100vw, 60vw" className="h-full object-cover object-top" />
              </div>
              <div className="lg:col-span-5">
                <h3 className="titulo text-3xl md:text-4xl">{p.nome}</h3>
                <p className="texto mt-4">{p.contexto}</p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  <Link href={caminhoProjeto(p)} className="link">Ver o projeto <ArrowRight size={18} aria-hidden /></Link>
                  <LinkDoSite slug={p.slug} dominio={p.dominio} className="link">Abrir o site <ArrowUpRight size={18} aria-hidden /></LinkDoSite>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <h2 className="titulo-2">Como um projeto anda.</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {etapas.map((e, i) => (
            <li key={e.titulo} className="border-t-2 border-foreground pt-5">
              <h3 className="titulo-3"><span className="text-primary">{i + 1}.</span> {e.titulo}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{e.texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Faq items={faqHome} titulo="O que costumam perguntar" />
      <CTASection />
    </Layout>
  );
};

export default Index;
