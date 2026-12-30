import JsonLd from "@/components/JsonLd";
import TrafegoPago from "@/views/TrafegoPago";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/schema";

const description = "Gestão de tráfego com rastreamento conferido e relatório semanal. Veja CTR, custo por clique, lead e conversa de contas reais que operamos.";

export const metadata = pageMetadata({ title: "Tráfego pago em Belo Horizonte: gestão de anúncios", description, path: "/trafego-pago" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Serviços", path: "/servicos" }, { name: "Tráfego pago", path: "/trafego-pago" }])} />
      <JsonLd data={serviceJsonLd({ name: "Tráfego pago", description, path: "/trafego-pago" })} />
      <TrafegoPago />
    </>
  );
}
