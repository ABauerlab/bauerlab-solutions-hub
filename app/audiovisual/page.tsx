import { AudiovisualAbertura, AudiovisualDetalhes } from "@/views/Audiovisual";
import Servico, { metadataServico } from "@/views/Servico";

export const metadata = metadataServico("audiovisual");

export default function Page() {
  return (
    <Servico chave="audiovisual" abertura={<AudiovisualAbertura />}>
      <AudiovisualDetalhes />
    </Servico>
  );
}
