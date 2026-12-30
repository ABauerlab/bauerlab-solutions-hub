import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("consultoria");

export default function Page() {
  return <Servico chave="consultoria" />;
}
