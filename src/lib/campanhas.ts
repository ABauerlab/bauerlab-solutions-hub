/** Números reais de contas de anúncio operadas pela BauerLab. Não arredondar nem estimar. */
export interface Campanha {
  id: string;
  conta: string;
  objetivo: string;
  ctr: string;
  custo: string;
  volume: string;
  contexto: string;
}

export const campanhas: Campanha[] = [
  { id: "mindra", conta: "Mindra Performance", objetivo: "Captação com ebook", ctr: "10,43%", custo: "R$ 0,09 por clique", volume: "188 visitas à página", contexto: "O melhor anúncio do ebook chegou a 11,18% de CTR." },
  { id: "mambaia", conta: "Mambaia", objetivo: "Tráfego para a página do estúdio", ctr: "6,01%", custo: "R$ 0,15 por clique", volume: "247 visitas à página", contexto: "Anúncio com preço e localização, direto para a página de reserva." },
  { id: "kodara", conta: "Kodara", objetivo: "Leads com quiz de private label", ctr: "4,77%", custo: "R$ 3,02 por lead", volume: "31 leads", contexto: "As campanhas alcançaram 275.563 pessoas. A frente de WhatsApp somou mais 17 conversas, com CTR de 3,79%." },
  { id: "retargeting", conta: "Campanha de retargeting", objetivo: "Conversas no WhatsApp", ctr: "2,61%", custo: "R$ 5,58 por conversa", volume: "23 conversas", contexto: "Anúncio para quem já tinha visitado e não chamou." },
];
