import JsonLd from "@/components/JsonLd";
import Services from "@/views/Services";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "Sites e sistemas, tráfego pago, identidade visual, audiovisual, impressos, ativação de marca e consultoria digital com a mesma equipe em BH.";

export const metadata = pageMetadata({ title: "Serviços: sites, sistemas, tráfego e marca", description, path: "/servicos" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Serviços", path: "/servicos" }])} />
      <Services />
    </>
  );
}
