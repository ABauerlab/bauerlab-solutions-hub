import { ArrowUpRight, Check } from "lucide-react";
import Captura, { LinkDoSite } from "@/components/Captura";
import Section from "@/components/Section";
import VideoYoutube from "@/components/VideoYoutube";
import { getWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

const pacotes = [
  { nome: "Presença Essencial", preco: "950", ritmo: "Para 2 publicações por semana.", itens: ["Até 2 horas de captação", "5 fotos profissionais", "4 vídeos curtos de até 45 segundos", "4 artes para Instagram", "Edição objetiva, pronta para feed e reels"] },
  { nome: "Conteúdo que Vende", preco: "1.690", ritmo: "Para 3 publicações por semana.", destaque: true, itens: ["Até 4 horas de captação", "10 fotos profissionais", "6 vídeos curtos de até 60 segundos", "6 artes para Instagram", "Roteiro dos vídeos", "Legenda dos conteúdos", "Edição dinâmica"] },
  { nome: "Presença Premium", preco: "2.790", ritmo: "Para 4 publicações por semana.", itens: ["Até 8 horas de captação", "20 fotos profissionais", "10 vídeos curtos de até 1min30", "6 artes para Instagram", "Roteiro dos vídeos", "Edição avançada com motion", "Postagem pela nossa equipe", "Calendário do mês e prioridade na entrega"] },
];

const equipamento = [
  { titulo: "Câmera e lentes", itens: "Sony A6700, Viltrox 85mm, Tamron 11 a 20mm, captação em S-Log3" },
  { titulo: "Áudio", itens: "Hollyland Lark M2, dois canais independentes com redução de ruído" },
  { titulo: "Luz", itens: "Sokani X100 RGB, softbox, bastão LED e flash Godox V850 III" },
  { titulo: "Edição", itens: "Premiere, DaVinci Resolve, After Effects, Photoshop e Lightroom" },
];

export const AudiovisualAbertura = () => (
  <div className="container px-5 md:px-8">
    <VideoYoutube id="ktxhpmlbPvo" titulo="Produção audiovisual BauerLab" />
  </div>
);

export const AudiovisualDetalhes = () => (
  <>
    <Section className="tinta" id="pacotes">
      <h2 className="titulo-2">Pacotes mensais</h2>
      <p className="texto mt-5 max-w-[60ch]">Preço fechado, com captação, edição e artes. Entrega em até 7 dias úteis depois da gravação.</p>
      <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-3">
        {pacotes.map((p) => (
          <article key={p.nome} className={cn("flex flex-col rounded-xl p-6 md:p-8", p.destaque ? "violeta" : "bg-card")}>
            <h3 className="titulo-3">{p.nome}</h3>
            <p className="mt-1 text-muted-foreground">{p.ritmo}</p>
            <p className="mt-6"><span className="titulo text-5xl tabular-nums">R$ {p.preco}</span> <span className="text-muted-foreground">por mês</span></p>
            <ul className="mb-8 mt-6 space-y-3">
              {p.itens.map((i) => <li key={i} className="flex gap-3 leading-snug"><Check size={18} aria-hidden className="mt-0.5 shrink-0 text-primary" />{i}</li>)}
            </ul>
            <a href={getWhatsAppUrl(`Olá, tenho interesse no pacote ${p.nome} de audiovisual.`)} target="_blank" rel="noopener noreferrer" className={cn("mt-auto", p.destaque ? "botao bg-white text-[hsl(256_87%_46%)] hover:bg-white/90" : "botao-linha")}>
              Quero este pacote
            </a>
          </article>
        ))}
      </div>
    </Section>

    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="captura aspect-[16/10]"><Captura slug="mambaia" alt="Site do estúdio Mambaia" className="h-full object-cover object-top" /></div>
        <div>
          <h2 className="titulo-2">Gravado na Mambaia, na Praça Sete.</h2>
          <p className="texto mt-5 max-w-[52ch]">O estúdio e coworking criativo do grupo BauerLab fica no Centro de Belo Horizonte. É lá que a maior parte das produções acontece, e você também pode alugar o espaço.</p>
          <LinkDoSite slug="mambaia" dominio="mambaiabh.com.br" className="link mt-6">Conhecer a Mambaia <ArrowUpRight size={18} aria-hidden /></LinkDoSite>
        </div>
      </div>
      <h2 className="titulo-3 mt-16 md:mt-24">Com o que gravamos</h2>
      <dl className="mt-6 grid gap-x-8 gap-y-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {equipamento.map((e) => <div key={e.titulo}><dt className="font-semibold">{e.titulo}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{e.itens}</dd></div>)}
      </dl>
    </Section>
  </>
);
