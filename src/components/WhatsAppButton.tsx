"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

/** Aparece depois da primeira tela e some perto do rodapé, onde o contato já está visível. */
const WhatsAppButton = () => {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const medir = () => {
      const rodape = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
      setVisivel(window.scrollY > window.innerHeight * 0.8 && rodape > window.innerHeight * 1.5);
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, []);

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar a BauerLab no WhatsApp"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      className={`fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#0f7a43] text-white shadow-[0_14px_28px_-10px_rgba(10,50,30,0.6)] transition-[transform,opacity] duration-300 hover:bg-[#0b6336] ${visivel ? "" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <MessageCircle size={24} aria-hidden />
    </a>
  );
};

export default WhatsAppButton;
