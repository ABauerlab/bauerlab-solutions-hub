import NumeroVivo from "@/components/NumeroVivo";
import { campanhas } from "@/lib/campanhas";

const TabelaCampanhas = () => (
  <table className="w-full border-collapse text-left tabular-nums">
    <caption className="sr-only">Resultados de campanhas de anúncio operadas pela BauerLab</caption>
    <thead className="hidden text-sm text-muted-foreground md:table-header-group">
      <tr className="border-b border-border">
        <th scope="col" className="py-3 pr-6 font-medium">Conta</th>
        <th scope="col" className="py-3 pr-6 font-medium">CTR</th>
        <th scope="col" className="py-3 pr-6 font-medium">Custo</th>
        <th scope="col" className="py-3 font-medium">Resultado</th>
      </tr>
    </thead>
    <tbody>
      {campanhas.map((c) => (
        <tr key={c.id} className="grid grid-cols-2 gap-x-4 gap-y-3 border-b border-border py-6 md:table-row md:py-0">
          <th scope="row" className="col-span-2 font-normal md:py-7 md:pr-6">
            <span className="titulo-3 block">{c.conta}</span>
            <span className="text-muted-foreground">{c.objetivo}</span>
          </th>
          <td className="col-span-2 md:py-7 md:pr-6">
            <NumeroVivo valor={c.ctr} className="titulo text-5xl text-primary md:text-6xl" />
            <span className="ml-2 text-muted-foreground md:hidden">de CTR</span>
          </td>
          <td className="md:py-7 md:pr-6 md:text-lg">{c.custo}</td>
          <td className="md:py-7 md:text-lg">{c.volume}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default TabelaCampanhas;
