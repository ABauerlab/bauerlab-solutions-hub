import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const NotFound = () => (
  <Layout>
    <div className="min-h-[70vh]">
      <PageHero title="Esta página não existe mais." description="O endereço pode ter mudado. Os projetos e os serviços continuam no lugar.">
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="botao-cheio">Ir para o início</Link>
          <Link href="/projetos" className="botao-linha">Ver projetos</Link>
        </div>
      </PageHero>
    </div>
  </Layout>
);

export default NotFound;
