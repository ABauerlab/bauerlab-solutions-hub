import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("impressos");

export default function Page() {
  return <Servico chave="impressos" />;
}
