import { ArrowUpRight } from "lucide-react";

interface ServiceDetailProps {
  items: { title: string; description: string; link?: string }[];
}

const ServiceDetailList = ({ items }: ServiceDetailProps) => (
  <dl className="border-t border-border">
    {items.map((item) => (
      <div key={item.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-[1fr_1.6fr] md:gap-12 md:py-8">
        <dt className="titulo-3">{item.title}</dt>
        <dd className="texto max-w-[65ch]">
          {item.description}
          {item.link && (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="link mt-3 text-foreground">
              Visitar o site <ArrowUpRight size={16} aria-hidden />
            </a>
          )}
        </dd>
      </div>
    ))}
  </dl>
);

export default ServiceDetailList;
