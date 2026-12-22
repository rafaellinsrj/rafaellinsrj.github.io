import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Capa from "@/components/projetos/Capa";
import Diagrama from "@/components/projetos/Diagrama";
import Galeria from "@/components/projetos/Galeria";
import Situacao from "@/components/Situacao";
import Texto from "@/components/Texto";
import type {CaseStudy, Decision, Layer} from "@/lib/case-types";
import {cases, caseBySlug} from "@/lib/cases";
import {capas, order} from "@/lib/portfolio";
import {pageMeta} from "@/lib/seo";
import {asset} from "@/lib/paths";
import {externalLink} from "@/lib/social";

type Props = {params: Promise<{slug: string}>};
export const dynamicParams = false;
export function generateStaticParams() { return cases.map(c => ({slug: c.slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const item = caseBySlug(slug);
  return item ? pageMeta({path: `/projetos/${slug}/`, title: item.seo?.title ?? item.name, description: item.seo?.description ?? item.summary}) : {};
}

// "Próximos passos" só quando o caso traz algum; senão a lista é de limites.
const hasNextSteps = (item: CaseStudy) => item.limits.some(l => /próximo passo/i.test(l));

// Primeira frase de um texto, para o resumo do topo.
const firstSentence = (t: string) => { const m = t.match(/^.*?[.!?](?=\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ]|$)/); return m ? m[0] : t; };

function Layers({layers}: {layers: Layer[]}) {
  return <dl className="lista-dl">{layers.map(l => <div key={l.name}><dt>{l.name}</dt><dd>{l.content}</dd></div>)}</dl>;
}

function Decisions({items}: {items: Decision[]}) {
  return <div className="decisoes">{items.map((d, i) =>
    <article key={d.title} className="decisao">
      <span className="dc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
      <div>
        <h3>{d.title}</h3>
        <dl>
          <div><dt>Problema</dt><dd>{d.problem}</dd></div>
          <div><dt>Decisão</dt><dd>{d.decision}</dd></div>
          <div><dt>Motivo</dt><dd>{d.reason}</dd></div>
          <div><dt>Compromisso</dt><dd>{d.tradeoff}</dd></div>
          {d.learning && <div><dt>Aprendizado</dt><dd>{d.learning}</dd></div>}
        </dl>
      </div>
    </article>
  )}</div>;
}

export default async function CasePage({params}: Props) {
  const {slug} = await params;
  const item = caseBySlug(slug);
  if (!item) notFound();
  const capa = item.cover ? undefined : capas[item.slug];
  const next = caseBySlug(order[(order.indexOf(slug) + 1) % order.length])!;
  const limits = hasNextSteps(item) ? "Próximos passos" : "Limites";
  const resultsTitle = "Resultados e " + limits.toLowerCase();
  const r = item.responsibility;
  const roles = ([
    ["Liderança e direção", r.leadership],
    ["Execução técnica direta", r.direct],
    ["Trabalho da equipe", r.team],
  ] as const).filter(([, list]) => list.length > 0);
  const toc: [string, string][] = [
    ["historia", "História e problema"],
    ["responsabilidade", "Minha responsabilidade"],
    ["arquitetura", "Arquitetura"],
    ["decisoes", "Decisões técnicas"],
    ...(item.journey || item.dataModel ? [["fluxo", "Fluxo e modelo"] as [string, string]] : []),
    ["resultados", resultsTitle],
    ...(item.proposal ? [["proposta", item.proposal.title] as [string, string]] : []),
    ...(item.gallery.length ? [["galeria", "Galeria"] as [string, string]] : []),
  ];
  const n = (id: string) => String(toc.findIndex(t => t[0] === id) + 1).padStart(2, "0");

  return <><Header current="projetos"/><main id="conteudo" className="caso">
    <section className="cx caso-topo">
      <nav className="trilha" aria-label="Você está em">
        <ol><li><Link href="/">Início</Link></li><li><Link href="/projetos/">Projetos</Link></li><li aria-current="page">{item.name}</li></ol>
      </nav>
      <Situacao slug={item.slug}/>
      <h1>{item.name}</h1>
      <p className="caso-cat">{item.category}</p>
      <p className="caso-intro"><Texto>{item.summary}</Texto></p>
      {item.links.length > 0 && <div className="acoes">{item.links.map(l => <a key={l.url} className="bt g" href={l.url} {...externalLink}>{l.label}<span className="so-leitor"> (abre em nova aba)</span></a>)}</div>}
      <section className="resumo vidro" aria-labelledby="resumo">
        <h2 id="resumo">Resumo em 30 segundos</h2>
        <dl>
          <div><dt>Problema</dt><dd>{firstSentence(item.history.problem)}</dd></div>
          <div><dt>O que eu fiz</dt><dd>{item.role}</dd></div>
          {item.results[0] && <div><dt>Resultado</dt><dd>{item.results[0]}</dd></div>}
          {item.category.includes(" · ") && <div><dt>Tecnologias</dt><dd>{item.category.split(" · ").slice(1).join(" · ")}</dd></div>}
        </dl>
      </section>
      <dl className="ficha">
        <div><dt>Papel</dt><dd>{item.role}</dd></div>
        {(item.organization || item.period) && <div><dt>Organização e período</dt><dd>{[item.organization, item.period].filter(Boolean).join(" · ")}</dd></div>}
        <div><dt>Plataformas</dt><dd><ul className="pls">{item.platforms.map(x => <li key={x}>{x}</li>)}</ul></dd></div>
      </dl>
    </section>

    {(item.cover || capa) && <figure className="cx capa"><div className="vidro tela">{item.cover
      ? <img src={asset(item.cover.src)} alt={item.cover.alt} width={item.cover.width} height={item.cover.height} loading="lazy" decoding="async"/>
      : capa && <div className={capa.foto && "foto"}><Capa capa={capa} sizes="(max-width: 1300px) calc(100vw - 88px), 1200px"/></div>}</div><figcaption>{(item.cover ?? capa)!.caption}</figcaption></figure>}

    <div className="cx caso-corpo">
      <nav className="sumario" aria-label="Sumário do estudo de caso"><p>Sumário</p><ol>{toc.map(([id, label]) => <li key={id}><a href={"#" + id}>{label}</a></li>)}</ol></nav>
      <div className="caso-texto">
        <section id="historia"><p className="passo">{n("historia")} / Contexto</p><h2>História e problema</h2>
          <dl className="lista-dl">
            <div><dt>Para quem</dt><dd>{item.history.audience}</dd></div>
            <div><dt>Problema</dt><dd>{item.history.problem}</dd></div>
            {item.history.constraints && <div><dt>Restrições</dt><dd>{item.history.constraints}</dd></div>}
          </dl>
          {item.history.milestones.length > 0 && <ol className="linha marcos">{item.history.milestones.map(m => <li key={m.when + m.what}><p className="periodo">{m.when}</p><p>{m.what}</p></li>)}</ol>}
        </section>

        <section id="responsabilidade"><p className="passo">{n("responsabilidade")} / Papel</p><h2>Minha responsabilidade</h2>
          <div className="papeis">{roles.map(([title, list]) => <div key={title}><h3>{title}</h3><ul className="pontos">{list.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
        </section>

        <section id="arquitetura"><p className="passo">{n("arquitetura")} / Arquitetura</p><h2>Arquitetura documentada</h2>
          <p className="abre-secao">{item.architecture.intro}</p>
          <Diagrama diagram={item.architecture.diagram} id="diagrama" slug={item.slug}/>
          <h3 className="sub-t">Camadas e tecnologias</h3>
          <Layers layers={item.architecture.layers}/>
        </section>

        <section id="decisoes"><p className="passo">{n("decisoes")} / Decisões</p><h2>Decisões técnicas e compromissos</h2>
          <Decisions items={item.decisions}/>
        </section>

        {(item.journey || item.dataModel) && <section id="fluxo"><p className="passo">{n("fluxo")} / Funcionamento</p><h2>Fluxo e modelo</h2>
          {item.journey && <><h3 className="sub-t">{item.journey.title}</h3><ol className="passos">{item.journey.steps.map(s => <li key={s}>{s}</li>)}</ol></>}
          {item.dataModel && <><h3 className="sub-t">Modelo lógico simplificado</h3><dl className="lista-dl">{item.dataModel.map(d => <div key={d.entity}><dt>{d.entity}</dt><dd>{d.fields}</dd></div>)}</dl></>}
        </section>}

        <section id="resultados"><p className="passo">{n("resultados")} / Evidências</p><h2>{resultsTitle}</h2>
          <div className="resultados">
            <div className="vidro"><h3>Resultados e evidências</h3><ul className="pontos">{item.results.map(x => <li key={x}>{x}</li>)}</ul></div>
            <div className="vidro"><h3>{limits}</h3><ul className="pontos">{item.limits.map(x => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>

        {item.proposal && <section id="proposta"><p className="passo">{n("proposta")} / Proposta</p><h2>{item.proposal.title}</h2>
          <p className="aviso-proposta">Proposta de arquitetura atual. Não foi implementada.</p>
          <p className="abre-secao">{item.proposal.intro}</p>
          <Diagrama diagram={item.proposal.diagram} id="diagrama-proposta"/>
          <h3 className="sub-t">Camadas propostas</h3>
          <Layers layers={item.proposal.layers}/>
          <h3 className="sub-t">Decisões que eu tomaria</h3>
          <Decisions items={item.proposal.decisions}/>
        </section>}

        {item.gallery.length > 0 && <section id="galeria"><p className="passo">{n("galeria")} / Telas</p><h2>Galeria</h2>
          <Galeria images={item.gallery} name={item.name}/>
        </section>}
      </div>
    </div>

    <section className="cx seguinte"><p>Próximo estudo de caso</p><Link className="sg-nome" href={"/projetos/" + next.slug + "/"}>{next.name}</Link><Link className="bt g" href="/projetos/">Todos os projetos</Link></section>
  </main><Footer/></>;
}
