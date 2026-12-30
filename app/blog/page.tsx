import JsonLd from "@/components/JsonLd";
import Blog from "@/views/Blog";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";

const description = "Artigos da BauerLab sobre sites, SEO, identidade visual, audiovisual e tráfego pago, escritos a partir de projetos reais.";

export const metadata = pageMetadata({ title: "Blog: sites, marca, audiovisual e tráfego pago", description, path: "/blog" });

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <Blog />
    </>
  );
}
