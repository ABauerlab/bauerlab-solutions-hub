import JsonLd from "@/components/JsonLd";
import Projetos from "@/views/Projetos";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, listaProjetosJsonLd } from "@/lib/schema";

const description = "Sites, lojas virtuais, sistemas e produtos próprios da BauerLab, com imagens atualizadas automaticamente e link para abrir cada projeto.";

export const metadata = pageMetadata({ title: "Portfólio: sites, lojas e sistemas no ar", description, path: "/projetos" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Projetos", path: "/projetos" }])} />
      <JsonLd data={listaProjetosJsonLd} />
      <Projetos />
    </>
  );
}
