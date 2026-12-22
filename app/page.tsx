import {Fragment} from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Contato from "@/components/Contato";
import ResumeButton from "@/components/ResumeButton";
import Situacao from "@/components/Situacao";
import Texto from "@/components/Texto";
import Peca3D from "@/components/inicio/Peca3D";
import Fluxo from "@/components/inicio/Fluxo";
import {desenhos} from "@/components/projetos/Desenhos";
import {caseBySlug, cases} from "@/lib/cases";
import {certificationGroups, issuers} from "@/lib/certifications";
import {featured, info, singular} from "@/lib/portfolio";
import {especialidades, hero, iaNuvem, lideranca, now, stats, termos, timeline} from "@/lib/home";
import {asset} from "@/lib/paths";
import {pageMeta} from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  description: "Engenheiro de IA. Agentes, RAG com busca híbrida, orquestração de modelos e fine-tuning. Liderança de tecnologia desde 2014, com estudos de caso.",
  social: "Arquitetura de agentes, busca híbrida e orquestração de modelos.",
});

// Início sobre a base escolhida pelo Rafael em 21/12/2026. Os textos vêm de lib/ e não mudam aqui.
const destaques = featured.map(s => caseBySlug(s)!);
const [linha1, linha2] = hero.title.split(/(?<=^[^.]*\.) /);
// Número e resumo das certificações (Marina, 09/12/2026): contam só as que têm exame, ou seja, `kind` que começa com
// "Certificação" ou é "Credencial Applied Skills". Os números vêm do arquivo; nada fixo no texto.
const allCerts = certificationGroups.flatMap(g => g.items);
const exams = allCerts.filter(c => c.kind.startsWith("Certificação") || c.kind === "Credencial Applied Skills");
const byIssuer = (k: keyof typeof issuers) => exams.filter(c => c.issuer === k).length;
const claudeCourses = allCerts.filter(c => c.issuer === "anthropic").length;
// Emissores em texto, sem logo (Manolo, 09/12/2026, opção A: logos de Oracle e Fortinet pedem autorização e não podem ser alteradas).
const emissores = ["Oracle", "Microsoft", "Fortinet", "Anthropic"];

export default function Home() {
  return <><Header current="inicio"/><main id="conteudo">
    <section className="abertura" aria-labelledby="titulo">
      <div className="texto">
        <h1 id="titulo"><span className={"l1" + (linha1.length > 19 ? " longa" : "")}>{linha1.replace(" IA", "\u00a0IA")}</span> <span className="l2">{linha2}</span></h1>
        <p className="sub">{hero.lead}</p>
        <div className="acoes">
          <Link className="bt pri g" href="/projetos/">Ver projetos</Link>
          <ResumeButton/>
          <Link className="bt g so-mesa" href="/contato/"><Icon name="mail"/>Fale comigo</Link>
        </div>
      </div>
      <Peca3D/>
    </section>

    <section className="numeros cx" aria-label="Números">
      <dl>{stats(cases.length).map(x => <div key={x.label} className="rv"><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl>
      <p className="nota"><b>IA e nuvem:</b> {iaNuvem.map((x, i) => <Fragment key={x}><span className="junto">{x + (i < iaNuvem.length - 2 ? "," : i < iaNuvem.length - 1 ? " e" : ".")}</span> </Fragment>)}</p>
    </section>

    <section className="bloco cx" aria-labelledby="hoje">
      <h2 id="hoje" className="t2 rv">O que faço hoje</h2>
      <ul className="hoje">{now.map(n => <li key={n.name} className="rv"><Link href={n.href} className="vidro">
        <small>{n.tag}</small><h3>{n.name}</h3><p>{n.text}</p></Link></li>)}</ul>
    </section>

    <section className="bloco cx" aria-labelledby="especialidade">
      <h2 id="especialidade" className="t2 rv">Especialidade técnica</h2>
      <ul className="esp">{especialidades.map(e => <li key={e.title} className="vidro rv"><h3>{e.title}</h3><p>{e.text}</p>
        {e.caso && <Link href={e.caso.href}><span className="so-leitor">Ver o caso: </span>{e.caso.name}</Link>}</li>)}</ul>
      <ul className="termos" aria-label="Termos técnicos">{termos.map(x => <li key={x}>{x}</li>)}</ul>
    </section>

    <section className="bloco cx destaques" aria-labelledby="destaques">
      <div className="centro rv"><h2 id="destaques" className="t2">Projetos em destaque</h2>
        <Link className="bt g" href="/projetos/">Ver os {cases.length} estudos de caso</Link></div>
      {destaques.map(c => {
        const Desenho = desenhos[c.slug], i = info[c.slug], tech = c.category.split(" · ").slice(1).join(" · ");
        return <article key={c.slug} className={"destaque" + (c.cover ? " com-tela" : "")}>
          <div className="dq-texto rv">
            <Situacao slug={c.slug}/>
            <h3>{c.name}</h3>
            <p>{i.short}</p>
            <p className="dq-meta">{[singular[i.kind], i.org, i.year].filter(Boolean).join(" · ")}{tech ? " · " + tech : ""}</p>
            <Link className="bt g" href={"/projetos/" + c.slug + "/"}>Ler estudo de caso<span className="so-leitor">: {c.name}</span></Link>
          </div>
          <div className="dq-demo vidro">{c.cover
            ? <div className="tela"><img src={asset(c.cover.src)} alt={c.cover.alt} width={c.cover.width} height={c.cover.height} loading="lazy" decoding="async"/></div>
            : Desenho ? <Desenho/> : <Fluxo diagram={c.architecture.diagram}/>}</div>
        </article>;
      })}
    </section>

    <section className="bloco cx traj" aria-labelledby="trajetoria">
      <div className="traj-titulo"><h2 id="trajetoria" className="t2">Trajetória</h2>
        <Link className="bt g" href="/experiencia/">Completa<span className="so-leitor">: ver a trajetória</span></Link></div>
      <ol className="linha">{timeline.map(t => <li key={t.name} className={t.current ? "agora" : undefined}>
        <h3>{t.name}</h3> <p className="periodo">{t.period}</p> <p><Texto>{t.text}</Texto></p></li>)}</ol>
    </section>

    <section className="bloco cx lid" aria-labelledby="lideranca">
      <div className="rv"><h2 id="lideranca" className="t2">Liderança</h2><p>{lideranca.abre}</p></div>
      <dl>{lideranca.itens.map(([t, x]) => <div key={t} className="rv"><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
    </section>

    <section className="bloco cx certs" aria-labelledby="certificacoes">
      <h2 id="certificacoes" className="t2 rv">Certificações</h2>
      <ul className="emissores rv" aria-label="Emissores">{emissores.map(n => <li key={n}>{n}</li>)}</ul>
      <p className="certs-texto">{byIssuer("microsoft")} Microsoft Applied Skills, em agentes e em MCP, {byIssuer("oracle")} certificações Oracle, entre elas Agentic AI, e Fortinet NSE 3, todas com link de verificação. Mais {claudeCourses} cursos concluídos na Claude Academy.</p>
      <Link className="bt g" href="/certificacoes/">Todas<span className="so-leitor"> as certificações</span></Link>
    </section>

    <Contato/>
  </main><Footer/></>;
}
