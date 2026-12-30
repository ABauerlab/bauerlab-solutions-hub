"use client";

import { useState } from "react";
import { UltimaVerificacao } from "@/components/Captura";
import CTASection from "@/components/CTASection";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProjetoCartao from "@/components/ProjetoCartao";
import { projetos, type Categoria, type Projeto } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

type Filtro = "todos" | Categoria | "campanha";

const filtros: { id: Filtro; nome: string }[] = [
  { id: "todos", nome: "Todos" },
  { id: "site", nome: "Sites" },
  { id: "loja", nome: "Lojas virtuais" },
  { id: "sistema", nome: "Sistemas" },
  { id: "produto", nome: "Produtos próprios" },
  { id: "campanha", nome: "Com tráfego pago" },
];

const passa = (p: Projeto, f: Filtro) => f === "todos" || (f === "campanha" ? !!p.resultados : p.categoria === f);

const Projetos = () => {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const lista = projetos.filter((p) => passa(p, filtro));

  return (
    <Layout>
      <PageHero
        tag="Projetos"
        title={`${projetos.length} projetos no ar para você abrir e testar.`}
        description={<>Sites, lojas, sistemas e produtos próprios. As imagens vêm dos sites reais e se atualizam sozinhas. Última verificação em <UltimaVerificacao />.</>}
      />
      <section className="pb-20 md:pb-28">
        <div className="container px-5 md:px-8">
          <div role="group" aria-label="Filtrar projetos" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mb-14 md:flex-wrap md:px-0">
            {filtros.map((f) => (
              <button key={f.id} type="button" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}
                className={cn("shrink-0 rounded-full border px-5 py-2.5 font-medium transition-colors", filtro === f.id ? "border-foreground bg-foreground text-background" : "border-input hover:border-foreground")}>
                {f.nome} <span className="tabular-nums opacity-80">{projetos.filter((p) => passa(p, f.id)).length}</span>
              </button>
            ))}
          </div>
          <h2 className="sr-only">Lista de projetos</h2>
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20 xl:grid-cols-6">
            {lista.map((p, i) => {
              const grande = i % 5 < 2;
              return <ProjetoCartao key={p.slug} projeto={p} comCelular={grande} sizes={grande ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"} className={grande ? "xl:col-span-3" : "xl:col-span-2"} />;
            })}
          </div>
        </div>
      </section>
      <CTASection title="O próximo pode ser o seu." />
    </Layout>
  );
};

export default Projetos;
