"use client";
import {useEffect, useRef, useState} from "react";
import Icon from "@/components/Icon";
import {asset} from "@/lib/paths";
import {externalLink} from "@/lib/social";
import {abertas, certificationGroups, certifications as all, issuers, type Certification} from "@/lib/certifications";

// Grade de certificações, da mais importante para a menos; a imagem abre um <dialog> ampliado com navegação pelo teclado.
export default function Certificacoes() {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  // Filtro por categoria (mesmo padrão dos chips de /projetos/). O HTML gerado traz todas; sem JavaScript aparece tudo.
  const [on, setOn] = useState<string>("todas");
  const list = on === "todas" ? all : certificationGroups.find(g => g.id === on)!.items;
  const open = (c: Certification) => { setIndex(list.indexOf(c)); ref.current?.showModal(); };
  const move = (d: number) => setIndex(i => (i + d + list.length) % list.length);
  useEffect(() => {
    const dlg = ref.current; if (!dlg) return;
    const onKey = (e: KeyboardEvent) => { if (!dlg.open) return; if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const current = list[index] ?? list[0];
  const total = all.length, links = all.filter(c => c.verifyUrl).length;

  const grupo = certificationGroups.find(g => g.id === on);
  const grade = (itens: Certification[]) => <ul className="grade cert-grade">{itens.map(c => {
        const issuer = issuers[c.issuer];
        return <li key={c.id} className="vidro cert">
          <button type="button" className={"cert-mini" + (c.image.badge ? " selo" : "")} onClick={() => open(c)} aria-label={"Ampliar certificado: " + c.name}>
            <img src={asset(c.image.thumb)} width={c.image.width} height={c.image.height} alt="" loading="lazy" decoding="async"/></button>
          <div className="cert-corpo">
            <p className="cert-emissor"><span className="cert-logo"><img src={asset(issuer.logo)} width={issuer.logoWidth} height={96} alt=""/></span><span className="so-leitor">Emissor: </span>{issuer.name}</p>
            <h3>{c.name}</h3>
            <p className="cert-meta">{c.kind} · <time dateTime={c.dateIso}>{c.date}</time></p>
            {c.detail && <p className="cert-detalhe">{c.detail}</p>}
            {c.verifyUrl ? <a className="bt" href={c.verifyUrl} {...externalLink}>Verificar<span className="so-leitor"> (abre em nova aba)</span></a> : <p className="cert-arquivo">Certificado em arquivo</p>}
          </div></li>;
      })}</ul>;

  return <>
    <div className="pg-topo"><h1>Certificações</h1>
      <p>{total} certificados e credenciais, dos mais importantes aos introdutórios, com as provas de inteligência artificial e de nuvem primeiro. Clique na imagem para ampliar; quando houver, o botão Verificar abre a página oficial do emissor.</p></div>
    <div className="filtros" role="group" aria-label="Filtrar certificações">
      <button type="button" aria-pressed={on === "todas"} onClick={() => setOn("todas")}>Todas <span>{total}</span></button>
      {certificationGroups.map(g => <button key={g.id} type="button" aria-pressed={on === g.id} onClick={() => setOn(g.id)}>{g.chip} <span>{g.items.length}</span></button>)}
    </div>
    {grupo
      ? <section className="grupo" aria-labelledby="t-grupo"><h2 id="t-grupo">{grupo.title}</h2><p className="gr-desc">{grupo.description}</p>{grade(grupo.items)}</section>
      : <><section className="grupo" aria-labelledby="t-grupo"><h2 id="t-grupo">Principais</h2><p className="gr-desc">Provas de inteligência artificial, nuvem e segurança e os cursos mais técnicos.</p>{grade(all.slice(0, abertas))}</section>
        <details className="mais vidro"><summary><span>Mais cursos e treinamentos ({total - abertas})<small>Dos mais técnicos aos introdutórios, com os treinamentos que ministrei</small></span><Icon name="plus" size={24}/></summary><div>{grade(all.slice(abertas))}</div></details></>}
    <dialog ref={ref} className="janela" aria-label="Certificado ampliado" onClick={e => { if (e.target === ref.current) ref.current?.close(); }}>
      {current && <div className="jn-dentro">
        <div className="jn-topo"><span>{list.indexOf(current) + 1} de {list.length}</span><button type="button" className="ib" onClick={() => ref.current?.close()} aria-label="Fechar"><Icon name="plus" size={22} className="ic ic-fechar"/></button></div>
        <figure><img className={current.image.badge ? "selo" : undefined} src={asset(current.image.full)} width={current.image.width} height={current.image.height} alt={"Certificado: " + current.name + ", " + issuers[current.issuer].name}/>
          <figcaption>{current.name} · {issuers[current.issuer].name} · {current.date}</figcaption></figure>
        <div className="jn-nav">
          <button type="button" className="bt g" onClick={() => move(-1)} aria-label="Certificado anterior">Anterior</button>
          {current.verifyUrl && <a className="bt g" href={current.verifyUrl} {...externalLink}>Verificar<span className="so-leitor"> (abre em nova aba)</span></a>}
          <button type="button" className="bt g" onClick={() => move(1)} aria-label="Próximo certificado">Próximo</button>
        </div></div>}
    </dialog>
    {links < total && <p className="nota">Certificados sem botão Verificar ainda não têm página pública de verificação do emissor; a imagem é a do documento original.</p>}
  </>;
}
