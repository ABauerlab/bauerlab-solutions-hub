import { blogPosts } from "@/lib/blog-posts";
import { campanhas } from "@/lib/campanhas";
import { faqHome } from "@/lib/faq-home";
import { caminhoProjeto, categorias, projetos } from "@/lib/portfolio";
import { servicos } from "@/lib/servicos";
import { BUSINESS, SITE_NAME, urlAbsoluta } from "@/lib/site";

export const dynamic = "force-static";

/** Resumo do site em texto simples para assistentes de IA. Gerado dos mesmos dados das páginas. */
export function GET() {
  const { address: a } = BUSINESS;
  const texto = `# ${SITE_NAME}

> Agência digital de Belo Horizonte, fundada por João Victor Bauer. Cria sites, lojas virtuais e sistemas sob medida, gerencia tráfego pago, desenvolve marcas e produz foto, vídeo e material impresso.

Contato: WhatsApp +55 31 99802-1169, ${BUSINESS.email}. Endereço: ${a.street}, ${a.city}, ${a.state}, ${a.zip}. CNPJ ${BUSINESS.cnpj}.

## Serviços

${servicos.map((s) => `- [${s.nome}](${urlAbsoluta(s.caminho)}): ${s.resumo}`).join("\n")}

## Projetos no ar

${projetos.map((p) => `- [${p.nome}](${urlAbsoluta(caminhoProjeto(p))}): ${categorias[p.categoria]}, ${p.dominio}. ${p.resumo}`).join("\n")}

## Resultados de tráfego pago

${campanhas.map((c) => `- ${c.conta}, ${c.objetivo.toLowerCase()}: CTR de ${c.ctr}, ${c.custo}, ${c.volume}. ${c.contexto}`).join("\n")}

## Perguntas frequentes

${faqHome.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}

## Artigos

${blogPosts.map((p) => `- [${p.title}](${urlAbsoluta(`/blog/${p.slug}`)}): ${p.description}`).join("\n")}
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
