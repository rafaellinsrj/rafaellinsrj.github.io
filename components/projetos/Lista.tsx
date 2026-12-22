"use client";
import {useState, type ReactNode} from "react";

type Item = {tags: string[]; node: ReactNode};
type Grupo = {id: string; title: string; cards: (Item & {key: string})[]; extra?: Item};

// Filtros da página Projetos: mostram só os cartões do tipo escolhido e escondem a parte que ficar vazia
// (todos ficam no HTML, para busca e leitores de tela).
export default function Lista({tabs, groups}: {tabs: {id: string; label: string; count: number}[]; groups: Grupo[]}) {
  const [on, setOn] = useState("todos");
  const mostra = (x?: {tags: string[]}) => !!x && (on === "todos" || x.tags.includes(on));
  const total = groups.reduce((n, g) => n + g.cards.length, 0);
  return <>
    <div className="filtros" role="group" aria-label="Filtrar projetos">
      {[{id: "todos", label: "Todos", count: total}, ...tabs].map(t => <button key={t.id} type="button" aria-pressed={on === t.id} onClick={() => setOn(t.id)}>{t.label} <span>{t.count}</span></button>)}</div>
    {groups.map(g => <section id={"grupo-" + g.id} key={g.id} className={"grupo g-" + g.id} aria-labelledby={"titulo-" + g.id} hidden={!g.cards.some(mostra) && !mostra(g.extra)}>
      <h2 id={"titulo-" + g.id}>{g.title}</h2>
      <div className="grade">{g.cards.map(c => <div key={c.key} hidden={!mostra(c)}>{c.node}</div>)}</div>
      {g.extra && <div hidden={!mostra(g.extra)}>{g.extra.node}</div>}
    </section>)}
  </>;
}
