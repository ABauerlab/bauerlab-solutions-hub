import JsonLd from "@/components/JsonLd";
import EmpresasDoGrupo from "@/views/EmpresasDoGrupo";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "As marcas e os produtos digitais que a BauerLab constrói e opera no dia a dia, em Belo Horizonte.";

export const metadata = pageMetadata({ title: "Empresas do grupo: Kodara, Asari e Mambaia", description, path: "/empresas-do-grupo" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Empresas do grupo", path: "/empresas-do-grupo" }])} />
      <EmpresasDoGrupo />
    </>
  );
}
