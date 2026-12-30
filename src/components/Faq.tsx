import { Plus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Section from "@/components/Section";
import { faqJsonLd } from "@/lib/schema";

interface FaqProps {
  items: { question: string; answer: string }[];
  titulo?: string;
}

/** Perguntas visíveis na página, com o mesmo texto nos dados estruturados. */
const Faq = ({ items, titulo = "Perguntas frequentes" }: FaqProps) => (
  <Section className="border-t border-border">
    <JsonLd data={faqJsonLd(items)} />
    <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
      <h2 className="titulo-2">{titulo}</h2>
      <div className="border-t border-border">
        {items.map((item) => (
          <details key={item.question} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 md:py-6">
              <h3 className="titulo-3">{item.question}</h3>
              <Plus size={22} aria-hidden className="mt-0.5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="texto max-w-[65ch] pb-6">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </Section>
);

export default Faq;
