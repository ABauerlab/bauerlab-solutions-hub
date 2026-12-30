import { Download } from "lucide-react";
import { Simbolo } from "@/components/Logo";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { BUSINESS } from "@/lib/site";

const KitImprensa = () => (
  <Layout>
    <PageHero tag="Kit de imprensa" title="Tudo para citar ou apresentar a BauerLab." description="Logo em vetor, texto institucional e dados da empresa, prontos para usar." />
    <Section className="!pt-4">
      <h2 className="titulo-2">Logo</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="grid aspect-[4/3] place-items-center rounded-xl border border-border bg-card"><Simbolo className="h-28 w-auto" /></div>
        <div className="violeta grid aspect-[4/3] place-items-center rounded-xl"><Simbolo className="h-28 w-auto" variante="mono" /></div>
        <div className="tinta grid aspect-[4/3] place-items-center rounded-xl"><Simbolo className="h-28 w-auto" /></div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="/marca/bauerlab-simbolo.svg" download className="botao-cheio"><Download size={18} aria-hidden /> Baixar em SVG</a>
        <a href="/marca/bauerlab-simbolo.png" download className="botao-linha"><Download size={18} aria-hidden /> Baixar em PNG</a>
      </div>
    </Section>
    <Section className="bg-secondary">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div>
          <h2 className="titulo-2">Texto institucional</h2>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed">
            A BauerLab é uma agência digital de Belo Horizonte fundada por João Victor Bauer. Cria sites, lojas virtuais e sistemas, gerencia tráfego pago, desenvolve identidade visual e produz foto, vídeo e material impresso. O grupo também opera marcas próprias, como Vista Kodara, Asari e Mambaia, e produtos digitais como Teggly e SualojaLab.
          </p>
        </div>
        <div>
          <h2 className="titulo-3">Dados da empresa</h2>
          <address className="mt-4 space-y-1.5 not-italic leading-relaxed text-muted-foreground">
            <p>CNPJ {BUSINESS.cnpj}</p>
            <p>{BUSINESS.address.street}</p>
            <p>{BUSINESS.address.city}, {BUSINESS.address.state}, {BUSINESS.address.zip}</p>
          </address>
          <a href={`mailto:${BUSINESS.email}`} className="link mt-5 break-all">{BUSINESS.email}</a>
        </div>
      </div>
    </Section>
  </Layout>
);

export default KitImprensa;
