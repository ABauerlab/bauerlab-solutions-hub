import JsonLd from "@/components/JsonLd";
import Sobre from "@/views/Sobre";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "Fundada por João Victor Bauer em Belo Horizonte, a BauerLab atende clientes e opera marcas e produtos digitais próprios.";

export const metadata = pageMetadata({ title: "Sobre a BauerLab, agência digital de Belo Horizonte", description, path: "/sobre" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Sobre", path: "/sobre" }])} />
      <Sobre />
    </>
  );
}
