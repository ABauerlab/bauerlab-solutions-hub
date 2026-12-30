import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Projeto from "@/views/Projeto";
import { pageMetadata } from "@/lib/metadata";
import { caminhoProjeto, categorias, projetoPorSlug, projetos } from "@/lib/portfolio";
import { breadcrumbJsonLd, projetoJsonLd } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => projetos.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = projetoPorSlug(params.slug)!;
  return pageMetadata({
    title: `${p.nome}: ${categorias[p.categoria].toLowerCase()}`,
    description: `${p.resumo} Projeto da BauerLab, no ar em ${p.dominio}.`,
    path: caminhoProjeto(p),
    image: `/og/${p.slug}.jpg`,
  });
}

export default function Page({ params }: { params: { slug: string } }) {
  const p = projetoPorSlug(params.slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Projetos", path: "/projetos" }, { name: p.nome, path: caminhoProjeto(p) }])} />
      <JsonLd data={projetoJsonLd(p)} />
      <Projeto projeto={p} />
    </>
  );
}
