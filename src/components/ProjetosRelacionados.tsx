import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProjetoCartao from "@/components/ProjetoCartao";
import Section from "@/components/Section";
import { projetos } from "@/lib/portfolio";

const ProjetosRelacionados = ({ slugs, titulo = "Projetos desta área" }: { slugs: string[]; titulo?: string }) => {
  const lista = slugs.map((s) => projetos.find((p) => p.slug === s)).filter((p) => p !== undefined);
  if (!lista.length) return null;
  return (
    <Section className="border-t border-border">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
        <h2 className="titulo-2">{titulo}</h2>
        <Link href="/projetos" className="link">Ver todos <ArrowRight size={18} aria-hidden /></Link>
      </div>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {lista.map((p) => <ProjetoCartao key={p.slug} projeto={p} sizes="(max-width: 768px) 100vw, 33vw" />)}
      </div>
    </Section>
  );
};

export default ProjetosRelacionados;
