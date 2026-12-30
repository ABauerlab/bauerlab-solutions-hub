import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import VideoYoutube from "@/components/VideoYoutube";
import { projetos } from "@/lib/portfolio";

const valores = [
  { titulo: "Resolver", texto: "O trabalho começa no problema. Antes de criar, entendemos o que precisa mudar no negócio." },
  { titulo: "Estruturar", texto: "Marca, comunicação e entrega com sistema, cronograma e padrão de qualidade." },
  { titulo: "Ativar", texto: "Projeto na gaveta não gera resultado. Colocamos no ar, na rua e na mão do cliente." },
  { titulo: "Evoluir", texto: "Cada entrega é uma versão. O mercado muda e a gente ajusta junto." },
];

const principios = [
  "Escutamos antes de propor e analisamos antes de criar.",
  "Escopo, prazo e valor são definidos antes de começar.",
  "Não prometemos o que não podemos entregar.",
  "A comunicação é clara do primeiro contato à entrega.",
  "Depois de entregar, continuamos acompanhando.",
];

const Sobre = () => (
  <Layout>
    <PageHero
      tag="Sobre"
      title="Uma equipe que constrói para os clientes e para si mesma."
      description={`A BauerLab foi fundada por João Victor Bauer em Belo Horizonte. Hoje são ${projetos.length} projetos no ar, entre clientes, marcas do grupo e produtos próprios.`}
    />
    <div className="container px-5 md:px-8">
      <VideoYoutube id="ktxhpmlbPvo" titulo="Produção audiovisual BauerLab" />
    </div>

    <Section>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="titulo-2">Por que juntar tudo</h2>
          <div className="texto mt-6 max-w-[58ch] space-y-4">
            <p>Quando site, anúncio, marca e vídeo saem de fornecedores diferentes, cada um resolve a própria parte e ninguém olha o conjunto. A empresa vira a ponte entre eles.</p>
            <p>Aqui estratégia, tecnologia, audiovisual e material físico ficam sob o mesmo teto. A decisão tomada em uma área chega pronta nas outras.</p>
          </div>
        </div>
        <div>
          <h2 className="titulo-2">Por que ter marcas próprias</h2>
          <div className="texto mt-6 max-w-[58ch] space-y-4">
            <p>Operamos a Vista Kodara, a Asari e a Mambaia com o mesmo método que aplicamos para clientes. O que erra custa do nosso bolso, e o que funciona vira padrão.</p>
            <p>Isso muda a conversa: a recomendação que você recebe já passou por uma operação real.</p>
          </div>
          <Link href="/empresas-do-grupo" className="link mt-6">Conhecer as empresas do grupo <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </Section>

    <Section className="tinta">
      <h2 className="titulo-2">O que nos move.</h2>
      <dl className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
        {valores.map((v) => <div key={v.titulo}><dt className="titulo text-3xl text-primary">{v.titulo}</dt><dd className="mt-3 leading-relaxed text-muted-foreground">{v.texto}</dd></div>)}
      </dl>
    </Section>

    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="titulo-2">O combinado com cada cliente.</h2>
        <ul className="border-t border-border">
          {principios.map((p) => <li key={p} className="border-b border-border py-5 text-lg leading-relaxed md:text-xl">{p}</li>)}
        </ul>
      </div>
    </Section>
    <CTASection title="Quer conhecer a BauerLab de perto?" description="Estamos no Centro de Belo Horizonte, a poucos passos da Praça Sete. Marque uma conversa." />
  </Layout>
);

export default Sobre;
