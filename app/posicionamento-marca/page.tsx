import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("marca");

export default function Page() {
  return <Servico chave="marca" />;
}
