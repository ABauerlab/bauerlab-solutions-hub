import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("ativacao");

export default function Page() {
  return <Servico chave="ativacao" />;
}
