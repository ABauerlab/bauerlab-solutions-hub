import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { caminhoProjeto, capturas, projetos } from "@/lib/portfolio";
import { SITE_URL, urlAbsoluta } from "@/lib/site";

const rotas = ["/", "/projetos", "/servicos", "/sistemas-digital", "/trafego-pago", "/posicionamento-marca", "/audiovisual", "/materiais-fisicos", "/ativacao-de-marca", "/consultoria-digital", "/design-grafico", "/empresas-do-grupo", "/metodologia", "/sobre", "/blog", "/contato", "/carreiras", "/kit-imprensa"];

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return [
    ...rotas.map((r) => ({ url: urlAbsoluta(r), lastModified: agora })),
    ...projetos.map((p) => ({
      url: urlAbsoluta(caminhoProjeto(p)),
      lastModified: new Date(capturas.sites[p.slug].mudouEm),
      images: [`${SITE_URL}/vitrine/${capturas.sites[p.slug].capa.arquivo}`],
    })),
    ...blogPosts.map((p) => ({ url: urlAbsoluta(`/blog/${p.slug}`), lastModified: new Date(p.date) })),
  ];
}
