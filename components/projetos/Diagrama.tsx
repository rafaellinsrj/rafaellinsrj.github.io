import type {Diagram} from "@/lib/case-types";
import Fluxo from "@/components/inicio/Fluxo";

// Diagrama completo do caso: etapas, saídas, integrações e, em texto, as conexões.
export default function Diagrama({diagram, id}: {diagram: Diagram; id: string}) {
  return <div className="diagrama vidro">
    <Fluxo diagram={diagram} descritoPor={id + "-conexoes"}/>
    {diagram.side && <div className="dg-lado"><p className="dg-rotulo">{diagram.side.label}</p><ul>{diagram.side.nodes.map(n => <li key={n.name}>{n.name}{n.note && <small>{n.note}</small>}</li>)}</ul></div>}
    <div id={id + "-conexoes"} className="dg-conexoes"><p className="dg-rotulo">Conexões</p><ul>{diagram.links.map(l => <li key={l}>{l}</li>)}</ul></div>
  </div>;
}
