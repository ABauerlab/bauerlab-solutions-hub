"use client";

import { useEffect } from "react";

const SAIDA = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Animações de rolagem do site inteiro, sem biblioteca.
 * - Títulos (.titulo-2), telas (.captura) e [data-surge] entram quando chegam à tela.
 * - [data-progresso] recebe --p de 0 a 1 conforme atravessa a tela; o CSS decide o que fazer.
 * Só esconde o que ainda está abaixo da dobra: sem JavaScript, ou com "reduzir movimento", tudo já aparece pronto.
 */
const Movimento = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("conteudo");
    if (!main) return;

    const esperando = new Set<HTMLElement>();
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.filter((e) => e.isIntersecting || e.boundingClientRect.top < 0).forEach(({ target }, i) => {
          const el = target as HTMLElement;
          obs.unobserve(el);
          esperando.delete(el);
          el.style.opacity = "";
          const tela = el.classList.contains("captura");
          el.animate(
            tela
              ? [{ opacity: 0, transform: "translateY(56px) scale(0.96)" }, { opacity: 1, transform: "none" }]
              : [{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }],
            { duration: tela ? 1000 : 750, delay: Math.min(i, 5) * 70, easing: SAIDA, fill: "backwards" },
          );
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    main.querySelectorAll<HTMLElement>(".titulo-2, .captura, [data-surge]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight || el.closest("[data-parado]")) return;
      el.style.opacity = "0";
      esperando.add(el);
      obs.observe(el);
    });

    // Dentro de uma faixa cortada, o navegador só pede a imagem quando ela já apareceu. Aqui ela é pedida antes.
    const adiantar = new IntersectionObserver(
      (entradas) => entradas.filter((e) => e.isIntersecting).forEach(({ target }) => {
        adiantar.unobserve(target);
        target.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
      }),
      { rootMargin: "1200px 0px" },
    );
    main.querySelectorAll(".esteira").forEach((el) => adiantar.observe(el));

    const trilhos = Array.from(main.querySelectorAll<HTMLElement>("[data-progresso]"));
    let quadro = 0;
    const medir = () => {
      quadro = 0;
      const h = window.innerHeight;
      const medidas = trilhos.map((el) => el.getBoundingClientRect());
      medidas.forEach((r, i) => {
        if (r.bottom < -h || r.top > h * 2) return;
        trilhos[i].style.setProperty("--p", Math.min(1, Math.max(0, (h - r.top) / (h + r.height))).toFixed(4));
      });
    };
    const rolar = () => { quadro ||= requestAnimationFrame(medir); };
    medir();
    window.addEventListener("scroll", rolar, { passive: true });
    window.addEventListener("resize", rolar);

    return () => {
      obs.disconnect();
      adiantar.disconnect();
      esperando.forEach((el) => { el.style.opacity = ""; });
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", rolar);
      window.removeEventListener("resize", rolar);
    };
  }, []);
  return null;
};

export default Movimento;
