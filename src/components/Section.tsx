import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className, id }: SectionProps) => (
  <section id={id} className={cn("py-14 md:py-24", className)}>
    <div className="container px-5 md:px-8">{children}</div>
  </section>
);

export default Section;
