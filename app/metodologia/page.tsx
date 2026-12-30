import JsonLd from "@/components/JsonLd";
import Metodologia from "@/views/Metodologia";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "As seis etapas de um projeto na BauerLab e o que você recebe em cada uma, do diagnóstico gratuito ao relatório semanal.";

export const metadata = pageMetadata({ title: "Como trabalhamos: do diagnóstico à entrega", description, path: "/metodologia" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Metodologia", path: "/metodologia" }])} />
      <Metodologia />
    </>
  );
}
