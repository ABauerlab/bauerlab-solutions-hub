import Link from "next/link";
import Captura from "@/components/Captura";
import { caminhoProjeto, categorias, type Projeto } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

interface Props {
  projeto: Projeto;
  /** Mostra também a tela do celular, sobreposta. */
  comCelular?: boolean;
  sizes?: string;
  className?: string;
}

const ProjetoCartao = ({ projeto, comCelular, sizes, className }: Props) => (
  <article className={cn("group relative", className)}>
    <div className={cn("relative", comCelular && "pb-8 pr-6 md:pr-10")}>
      <div className="captura aspect-[16/10]">
        <Captura slug={projeto.slug} alt={`Página inicial de ${projeto.nome}`} sizes={sizes ?? (comCelular ? "(max-width: 768px) 85vw, 50vw" : undefined)} className="h-full object-cover object-top transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.025]" />
      </div>
      {comCelular && (
        <div className="celular absolute bottom-0 right-0 aspect-[9/18.5] w-[21%] min-w-[84px] transition-transform duration-500 ease-out will-change-transform group-hover:-translate-y-3">
          <Captura slug={projeto.slug} tipo="mobile" alt="" className="h-full object-cover object-top" />
        </div>
      )}
    </div>
    <div className="mt-5 flex items-baseline justify-between gap-4">
      <h3 className="titulo-3">
        <Link href={caminhoProjeto(projeto)} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-primary group-hover:decoration-2 group-hover:underline-offset-4">{projeto.nome}</Link>
      </h3>
      <span className="shrink-0 text-sm text-muted-foreground">{categorias[projeto.categoria]}</span>
    </div>
    <p className="mt-1.5 max-w-[52ch] leading-relaxed text-muted-foreground">{projeto.resumo}</p>
  </article>
);

export default ProjetoCartao;
