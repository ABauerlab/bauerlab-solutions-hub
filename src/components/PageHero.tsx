import { ReactNode } from "react";
import Link from "next/link";

interface PageHeroProps {
  /** Nome curto da página, usado na trilha de navegação. */
  tag?: string;
  /** Nível intermediário da trilha. */
  pai?: { nome: string; href: string };
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}

const PageHero = ({ tag, pai, title, description, children }: PageHeroProps) => (
  <section className="pb-10 pt-28 md:pb-16 md:pt-40">
    <div className="container px-5 md:px-8">
      {tag && (
        <nav aria-label="Trilha" className="mb-6 md:mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-foreground">Início</Link></li>
            {pai && <li className="before:mr-2 before:content-['/']"><Link href={pai.href} className="hover:text-foreground">{pai.nome}</Link></li>}
            <li aria-current="page" className="text-foreground before:mr-2 before:text-muted-foreground before:content-['/']">{tag}</li>
          </ol>
        </nav>
      )}
      <h1 className="titulo-1 max-w-[11.5em]">{title}</h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</p>
      {children}
    </div>
  </section>
);

export default PageHero;
