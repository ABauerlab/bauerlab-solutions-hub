import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("design");

export default function Page() {
  return <Servico chave="design" />;
}
