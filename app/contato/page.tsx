import JsonLd from "@/components/JsonLd";
import Contato from "@/views/Contato";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "Peça um orçamento ou um diagnóstico gratuito pelo WhatsApp (31) 99802-1169, por e-mail ou no Centro de Belo Horizonte.";

export const metadata = pageMetadata({ title: "Contato e orçamento", description, path: "/contato" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Contato", path: "/contato" }])} />
      <Contato />
    </>
  );
}
