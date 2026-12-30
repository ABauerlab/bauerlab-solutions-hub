import IndexPage from "@/views/Index";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "BauerLab: criação de sites, sistemas e tráfego pago em BH",
  description: "Agência digital de Belo Horizonte. Sites, lojas virtuais, sistemas, tráfego pago, marca e audiovisual com a mesma equipe. Veja os projetos no ar.",
  path: "/",
  tituloExato: true,
});

export default function Page() {
  return <IndexPage />;
}
