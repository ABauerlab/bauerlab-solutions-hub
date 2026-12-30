import JsonLd from "@/components/JsonLd";
import Carreiras from "@/views/Carreiras";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "Envie seu portfólio para o banco de talentos da BauerLab: design, desenvolvimento, audiovisual, tráfego pago e atendimento.";

export const metadata = pageMetadata({ title: "Carreiras e banco de talentos", description, path: "/carreiras" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Carreiras", path: "/carreiras" }])} />
      <Carreiras />
    </>
  );
}
