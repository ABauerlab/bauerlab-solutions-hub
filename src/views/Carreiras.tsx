import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { getWhatsAppUrl } from "@/lib/contact";

const areas = ["Design e identidade visual", "Desenvolvimento web e sistemas", "Audiovisual e produção", "Tráfego pago", "Atendimento e gestão de projetos"];

const Carreiras = () => (
  <Layout>
    <PageHero tag="Carreiras" title="Não há vaga aberta agora, mas queremos te conhecer." description="Mantemos um banco de talentos. Quando surge uma posição, é por ele que começamos.">
      <a href={getWhatsAppUrl("Olá! Gostaria de deixar meu portfólio no banco de talentos da BauerLab.")} target="_blank" rel="noopener noreferrer" className="botao-cheio mt-8">Enviar portfólio pelo WhatsApp</a>
    </PageHero>
    <Section className="!pt-4">
      <h2 className="titulo-2">Áreas que mais procuramos</h2>
      <ul className="mt-8 border-t border-border">{areas.map((a) => <li key={a} className="titulo-3 border-b border-border py-5">{a}</li>)}</ul>
    </Section>
  </Layout>
);

export default Carreiras;
