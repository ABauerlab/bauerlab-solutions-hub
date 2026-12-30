"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Captura from "@/components/Captura";
import { servicos } from "@/lib/servicos";
import { cn } from "@/lib/utils";

/** Lista de serviços da home. No computador, a imagem ao lado acompanha o item sob o cursor ou o foco. */
const ListaServicos = () => {
  const [ativo, setAtivo] = useState(0);
  const [vistos, setVistos] = useState<number[]>([0]);
  // As demais imagens só são pedidas quando o cursor chega à lista.
  const mostrar = (i: number) => {
    setAtivo(i);
    setVistos((v) => (v.includes(i) ? v : [...v, i]));
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.75fr] lg:gap-16">
      <div>
        <h2 className="titulo-2">Tudo com a mesma equipe.</h2>
        <p className="texto mt-5 max-w-[42ch]">
          Site, anúncio e marca feitos por fornecedores diferentes acabam falando línguas diferentes. Aqui eles nascem juntos.
        </p>
        <Link href="/servicos" className="link mt-6">Conhecer os serviços <ArrowRight size={18} aria-hidden /></Link>
        <div aria-hidden className="captura mt-10 hidden aspect-[16/10] lg:block">
          {servicos.map((s, i) => vistos.includes(i) && (
            <div key={s.caminho} className={cn("cortina", i === ativo && "cortina-aberta")}>
              {"foto" in s
                ? <img src={`/servicos-fotos/${s.foto}-mini.webp`} alt="" width={800} height={450} decoding="async" className="h-full w-full object-cover" />
                : <Captura slug={s.projeto} alt="" sizes="34vw" prioridade={i > 0} className="h-full object-cover object-top" />}
            </div>
          ))}
        </div>
      </div>
      <ul className="border-t border-border" onPointerEnter={(e) => e.pointerType === "mouse" && setVistos(servicos.map((_, i) => i))}>
        {servicos.map((s, i) => (
          <li key={s.caminho} data-surge>
            <Link href={s.caminho} onPointerEnter={(e) => e.pointerType === "mouse" && mostrar(i)} onFocus={() => mostrar(i)}
              className="group grid items-center gap-x-8 gap-y-1 border-b border-border py-5 md:grid-cols-[1fr_1.15fr_auto] md:py-6">
              <span className="titulo text-2xl transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-primary md:text-3xl">{s.nome}</span>
              <span className="leading-relaxed text-muted-foreground">{s.resumo}</span>
              <ArrowRight aria-hidden className="hidden text-primary transition-transform duration-300 group-hover:translate-x-1.5 md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaServicos;
