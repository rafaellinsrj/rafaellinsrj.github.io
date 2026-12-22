import type {Diagram} from "@/lib/case-types";
import Fluxo from "@/components/inicio/Fluxo";
import {desenhos} from "@/components/projetos/Desenhos";

// Diagrama completo do caso: etapas, saídas, integrações e, em texto, as conexões. Caso com desenho próprio mostra o desenho
// e lista os componentes de cada etapa logo abaixo, para nada se perder.
export default function Diagrama({diagram, id, slug}: {diagram: Diagram; id: string; slug?: string}) {
  const Desenho = slug ? desenhos[slug] : undefined;
  const partes = [...diagram.tiers.map(t => ({nome: t.label, nota: t.nodes.join(" · ")})), ...(diagram.outcomes ? [{nome: "Saídas", nota: diagram.outcomes.map(o => o.node).join(" · ")}] : [])];
  return <div className="diagrama vidro">
    {Desenho ? <><Desenho H="h3"/>
      <div className="dg-lado" data-n={partes.length}><p className="dg-rotulo">Componentes</p><ul>{partes.map(p => <li key={p.nome}>{p.nome}<small>{p.nota}</small></li>)}</ul></div></> : <Fluxo diagram={diagram} descritoPor={id + "-conexoes"}/>}
    {diagram.side && <div className="dg-lado"><p className="dg-rotulo">{diagram.side.label}</p><ul>{diagram.side.nodes.map(n => <li key={n.name}>{n.name}{n.note && <small>{n.note}</small>}</li>)}</ul></div>}
    <div id={id + "-conexoes"} className="dg-conexoes"><p className="dg-rotulo">Conexões</p><ul>{diagram.links.map(l => <li key={l}>{l}</li>)}</ul></div>
  </div>;
}
