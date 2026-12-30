"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { getWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Projetos", path: "/projetos" },
  { label: "Serviços", path: "/servicos" },
  { label: "Tráfego pago", path: "/trafego-pago" },
  { label: "Sobre", path: "/sobre" },
  { label: "Blog", path: "/blog" },
  { label: "Contato", path: "/contato" },
];

const Header = () => {
  const caminho = usePathname().replace(/\/$/, "") || "/";
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const sobreVioleta = caminho === "/" && !rolou && !aberto;

  useEffect(() => {
    const medir = () => setRolou(window.scrollY > 24);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, []);

  useEffect(() => setAberto(false), [caminho]);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [aberto]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        sobreVioleta ? "text-white" : "text-foreground",
        (rolou || aberto) && "bg-background shadow-[0_1px_0_hsl(var(--border))]",
      )}
    >
      <div className="container flex h-[4.5rem] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="BauerLab, página inicial">
          <Logo variante={sobreVioleta ? "mono" : "cor"} />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const ativo = caminho.startsWith(item.path);
            return (
              <Link key={item.path} href={item.path} aria-current={ativo ? "page" : undefined}
                className={cn("text-[0.95rem] font-medium underline-offset-8 hover:underline", ativo && "underline decoration-2")}>
                {item.label}
              </Link>
            );
          })}
          <a href={getWhatsAppUrl("Olá! Quero pedir um orçamento.")} target="_blank" rel="noopener noreferrer"
            className={cn("botao ml-2 px-5 py-2.5 text-[0.95rem]", sobreVioleta ? "bg-white text-[hsl(256_87%_46%)] hover:bg-white/90" : "bg-foreground text-background hover:bg-foreground/85")}>
            Pedir orçamento
          </a>
        </nav>

        <button type="button" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-controls="menu-celular" className="-mr-2 grid h-11 w-11 place-items-center lg:hidden">
          {aberto ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          <span className="sr-only">{aberto ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>

      {aberto && (
        <nav id="menu-celular" aria-label="Principal" className="flex h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto bg-background px-5 pb-8 lg:hidden">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path} onClick={() => setAberto(false)} aria-current={caminho.startsWith(item.path) ? "page" : undefined}
              className="titulo border-b border-border py-4 text-3xl aria-[current=page]:text-primary">
              {item.label}
            </Link>
          ))}
          <a href={getWhatsAppUrl("Olá! Quero pedir um orçamento.")} target="_blank" rel="noopener noreferrer" className="botao-cheio mt-auto py-4 text-lg">
            Pedir orçamento no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
