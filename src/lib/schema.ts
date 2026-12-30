import { categorias, caminhoProjeto, capturas, projetos, type Projeto } from "@/lib/portfolio";
import { servicos } from "@/lib/servicos";
import { BUSINESS, SITE_NAME, SITE_URL, urlAbsoluta } from "@/lib/site";

const CTX = "https://schema.org";
export const ID_EMPRESA = `${SITE_URL}/#empresa`;
const ID_SITE = `${SITE_URL}/#site`;

/** Quem é a BauerLab: uma única entidade, referenciada por @id no resto do site. */
export const empresaJsonLd = {
  "@context": CTX,
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ID_EMPRESA,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/marca/bauerlab-simbolo.png`,
      image: `${SITE_URL}/og.jpg`,
      description: "Agência digital de Belo Horizonte que cria sites, lojas virtuais e sistemas sob medida, gerencia tráfego pago, desenvolve marcas e produz foto, vídeo e material impresso.",
      founder: { "@type": "Person", name: "João Victor Bauer" },
      taxID: BUSINESS.cnpj,
      telephone: `+${BUSINESS.whatsapp}`,
      email: BUSINESS.email,
      sameAs: [BUSINESS.instagram],
      areaServed: [{ "@type": "City", name: "Belo Horizonte" }, { "@type": "Country", name: "Brasil" }],
      knowsLanguage: "pt-BR",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.city,
        addressRegion: BUSINESS.address.state,
        postalCode: BUSINESS.address.zip,
        addressCountry: BUSINESS.address.country,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da BauerLab",
        itemListElement: servicos.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.nome, description: s.resumo, url: urlAbsoluta(s.caminho) } })),
      },
    },
    { "@type": "WebSite", "@id": ID_SITE, url: `${SITE_URL}/`, name: SITE_NAME, inLanguage: "pt-BR", publisher: { "@id": ID_EMPRESA } },
  ],
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": CTX,
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: urlAbsoluta(item.path) })),
});

export const serviceJsonLd = ({ name, description, path }: { name: string; description: string; path: string }) => ({
  "@context": CTX,
  "@type": "Service",
  serviceType: name,
  name,
  description,
  url: urlAbsoluta(path),
  provider: { "@id": ID_EMPRESA },
  areaServed: { "@type": "Country", name: "Brasil" },
});

export const faqJsonLd = (items: { question: string; answer: string }[]) => ({
  "@context": CTX,
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({ "@type": "Question", name: i.question, acceptedAnswer: { "@type": "Answer", text: i.answer } })),
});

export const projetoJsonLd = (p: Projeto) => ({
  "@context": CTX,
  "@type": p.categoria === "produto" ? "WebApplication" : "WebSite",
  name: p.nome,
  description: p.resumo,
  url: `https://${p.dominio}/`,
  mainEntityOfPage: urlAbsoluta(caminhoProjeto(p)),
  image: `${SITE_URL}/vitrine/${capturas.sites[p.slug].capa.arquivo}`,
  creator: { "@id": ID_EMPRESA },
  ...(p.categoria === "produto" && { applicationCategory: "BusinessApplication", operatingSystem: "Web" }),
});

export const listaProjetosJsonLd = {
  "@context": CTX,
  "@type": "CollectionPage",
  name: "Projetos da BauerLab",
  url: urlAbsoluta("/projetos"),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: projetos.length,
    itemListElement: projetos.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.nome} (${categorias[p.categoria]})`, url: urlAbsoluta(caminhoProjeto(p)) })),
  },
};
