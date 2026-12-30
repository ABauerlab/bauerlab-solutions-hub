import JsonLd from "@/components/JsonLd";
import KitImprensa from "@/views/KitImprensa";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "Logo da BauerLab em SVG e PNG, texto institucional e dados da empresa para imprensa e parceiros.";

export const metadata = pageMetadata({ title: "Kit de imprensa e logo", description, path: "/kit-imprensa" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Kit de imprensa", path: "/kit-imprensa" }])} />
      <KitImprensa />
    </>
  );
}
