import type {Diagram} from "@/lib/case-types";

// Demonstração dos casos sem tela: o próprio diagrama do estudo de caso. A luz desce pelas etapas conforme a pessoa rola.
export default function Fluxo({diagram, descritoPor}: {diagram: Diagram; descritoPor?: string}) {
  return <figure className="fluxo" aria-label={diagram.title} aria-describedby={descritoPor}>
    <figcaption>{diagram.title}</figcaption>
    <ol>{diagram.tiers.map((t, i) => <li key={t.label} style={{"--i": i} as React.CSSProperties}>
      <span className="fx-nome">{t.label}</span><i className="fx-no" aria-hidden="true"/><ul>{t.nodes.map(n => <li key={n}>{n}</li>)}</ul></li>)}
      {diagram.outcomes && <li className="fx-fim" style={{"--i": diagram.tiers.length} as React.CSSProperties}><i className="fx-no" aria-hidden="true"/><ul>{diagram.outcomes.map(o => <li key={o.node} className={"fx-" + o.tone}><small>{o.when}</small>{o.node}</li>)}</ul></li>}
    </ol>
  </figure>;
}
