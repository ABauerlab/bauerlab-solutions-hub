import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("sistemas");

export default function Page() {
  return <Servico chave="sistemas" />;
}
