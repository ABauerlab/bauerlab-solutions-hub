"use client";

import { useEffect, useRef } from "react";

/** Conta até o valor quando entra na tela. O HTML já traz o número final, para buscadores e leitores de tela. */
const NumeroVivo = ({ valor, className }: { valor: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const partes = valor.match(/^(\D*)([\d.]+(?:,\d+)?)(.*)$/);
    if (!el || !partes || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, antes, numero, depois] = partes;
    const casas = numero.split(",")[1]?.length ?? 0;
    const alvo = Number(numero.replace(/\./g, "").replace(",", "."));
    const formato = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    let quadro = 0;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const inicio = performance.now();
      const passo = (t: number) => {
        const x = Math.min(1, Math.max(0, (t - inicio) / 1400));
        el.textContent = x === 1 ? valor : antes + formato.format(alvo * (1 - (1 - x) ** 4)) + depois;
        if (x < 1) quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    }, { threshold: 0.6 });
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(quadro);
      el.textContent = valor;
    };
  }, [valor]);

  // O texto oculto guarda a largura final, para a tabela não se mexer, e é o que o leitor de tela lê.
  return (
    <span className="relative inline-block tabular-nums">
      <span className={`opacity-0 ${className ?? ""}`}>{valor}</span>
      <span ref={ref} aria-hidden className={`absolute inset-0 ${className ?? ""}`}>{valor}</span>
    </span>
  );
};

export default NumeroVivo;
