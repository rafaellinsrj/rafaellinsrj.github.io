"use client";
import Link from "next/link";
import {useEffect, useRef, useState} from "react";
import Icon from "@/components/Icon";

export type Destaque = {href: string; nome: string; texto: string};

// Ilha que se transforma (item 2, opção 3): abre com o mouse em Projetos, pelo botão ou pelo teclado.
export default function Ilha({itens, destaques, atual}: {itens: {id: string; label: string; href: string}[]; destaques: Destaque[]; atual?: string}) {
  const [aberta, setAberta] = useState(false);
  const nav = useRef<HTMLElement>(null), botao = useRef<HTMLButtonElement>(null), espera = useRef(0);
  const depois = (v: boolean, ms: number) => { clearTimeout(espera.current); espera.current = window.setTimeout(() => setAberta(v), ms); };
  const ja = (v: boolean) => { clearTimeout(espera.current); setAberta(v); };
  useEffect(() => {
    if (!aberta) return;
    const tecla = (e: KeyboardEvent) => { if (e.key !== "Escape") return; const dentro = nav.current?.contains(document.activeElement); ja(false); if (dentro) botao.current?.focus(); };
    const fora = (e: PointerEvent) => { if (!nav.current?.contains(e.target as Node)) ja(false); };
    addEventListener("keydown", tecla); addEventListener("pointerdown", fora);
    return () => { removeEventListener("keydown", tecla); removeEventListener("pointerdown", fora); };
  }, [aberta]);
  useEffect(() => () => clearTimeout(espera.current), []);
  return <nav ref={nav} className="ilha" data-e={aberta ? "aberta" : "base"} aria-label="Navegação principal"
    onPointerEnter={() => clearTimeout(espera.current)} onPointerLeave={e => { if (e.pointerType === "mouse") depois(false, 220); }}
    onBlur={e => { if (!nav.current?.contains(e.relatedTarget)) ja(false); }}>
    <div className="c-base">{itens.map(i => <span key={i.id} className="c-item">
      <Link href={i.href} aria-current={atual === i.id ? "page" : undefined} onClick={() => ja(false)}
        onPointerEnter={e => { if (i.id === "projetos" && e.pointerType === "mouse") depois(true, 120); }}>{i.label}</Link>
      {i.id === "projetos" && <button ref={botao} type="button" className="abre" aria-expanded={aberta} aria-controls="ilha-destaques" aria-label="Mostrar projetos em destaque" onClick={() => ja(!aberta)}><Icon name="abrir" size={15}/></button>}
    </span>)}</div>
    <ul className="c-lista" id="ilha-destaques">{destaques.map(d => <li key={d.href}><Link href={d.href} onClick={() => ja(false)}><b>{d.nome}</b><span>{d.texto}</span></Link></li>)}</ul>
  </nav>;
}
