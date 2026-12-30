import Link from "next/link";
import Logo from "@/components/Logo";
import { servicos } from "@/lib/servicos";
import { getWhatsAppUrl } from "@/lib/contact";
import { BUSINESS } from "@/lib/site";

const empresa = [
  { nome: "Projetos", caminho: "/projetos" },
  { nome: "Empresas do grupo", caminho: "/empresas-do-grupo" },
  { nome: "Metodologia", caminho: "/metodologia" },
  { nome: "Design gráfico", caminho: "/design-grafico" },
  { nome: "Sobre", caminho: "/sobre" },
  { nome: "Blog", caminho: "/blog" },
  { nome: "Carreiras", caminho: "/carreiras" },
  { nome: "Kit de imprensa", caminho: "/kit-imprensa" },
];

const item = "text-muted-foreground transition-colors hover:text-foreground";

const Footer = () => (
  <footer className="tinta">
    <div className="container px-5 py-14 md:px-8 md:py-20">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[34ch] leading-relaxed text-muted-foreground">
            Agência digital de Belo Horizonte. Sites, sistemas, tráfego pago, marca e audiovisual feitos pela mesma equipe.
          </p>
        </div>
        <nav aria-label="Serviços">
          <h2 className="mb-4 font-semibold">Serviços</h2>
          <ul className="space-y-2.5">
            {servicos.map((s) => <li key={s.caminho}><Link href={s.caminho} className={item}>{s.nome}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Empresa">
          <h2 className="mb-4 font-semibold">BauerLab</h2>
          <ul className="space-y-2.5">
            {empresa.map((s) => <li key={s.caminho}><Link href={s.caminho} className={item}>{s.nome}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-semibold">Contato</h2>
          <ul className="space-y-2.5">
            <li><a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={item}>WhatsApp (31) 99802-1169</a></li>
            <li><a href={`mailto:${BUSINESS.email}`} className={`${item} break-all`}>{BUSINESS.email}</a></li>
            <li><a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className={item}>Instagram @abauerlab</a></li>
          </ul>
          <address className="mt-5 not-italic leading-relaxed text-muted-foreground">
            R. Rio de Janeiro, 462, sala 2217<br />Centro, Belo Horizonte, MG<br />30160-041
          </address>
        </div>
      </div>
      <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} BauerLab. Todos os direitos reservados.</p>
        <p>CNPJ {BUSINESS.cnpj}</p>
      </div>
    </div>
  </footer>
);

export default Footer;
