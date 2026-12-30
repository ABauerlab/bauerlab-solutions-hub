import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/contact";

interface CTASectionProps {
  title?: string;
  description?: string;
}

const CTASection = ({
  title = "Conte o que a sua empresa precisa.",
  description = "Você fala direto com quem faz. A primeira conversa é um diagnóstico gratuito.",
}: CTASectionProps) => (
  <section className="violeta">
    <div className="container grid gap-8 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.6fr_1fr] lg:items-end">
      <div>
        <h2 className="titulo-1 max-w-[10.8em]">{title}</h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">{description}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
        <a href={getWhatsAppUrl("Olá! Vim pelo site e quero conversar sobre um projeto.")} target="_blank" rel="noopener noreferrer" className="botao-cheio !text-[hsl(256_87%_46%)]">
          Chamar no WhatsApp <ArrowUpRight size={18} aria-hidden />
        </a>
        <Link href="/contato" className="botao border border-white/50 hover:border-white hover:bg-white/10">Enviar briefing</Link>
      </div>
    </div>
  </section>
);

export default CTASection;
