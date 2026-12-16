import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import CaseCard from "@/components/case/CaseCard";
import ContactSection from "@/components/sections/ContactSection";
import {caseBySlug, cases} from "@/lib/cases";
import {certificationGroups, issuers} from "@/lib/certifications";
import {featured} from "@/lib/portfolio";
import {asset} from "@/lib/paths";

// Início (layout v2, aprovado em 11/11/2026): quem eu sou, a prova em números, o que faço hoje,
// quatro projetos, trajetória resumida, certificações e contato. Nada é repetido por inteiro das páginas internas.
const picks = featured.map(s => caseBySlug(s)!).filter(Boolean);
// Número e resumo das certificações (Marina, 09/12/2026): contam só as que têm exame, ou seja, `kind` que começa com
// "Certificação" ou é "Credencial Applied Skills". Os números vêm do arquivo; nada fixo no texto.
const allCerts = certificationGroups.flatMap(g => g.items);
const exams = allCerts.filter(c => c.kind.startsWith("Certificação") || c.kind === "Credencial Applied Skills");
const byIssuer = (k: keyof typeof issuers) => exams.filter(c => c.issuer === k).length;
const claudeCourses = allCerts.filter(c => c.issuer === "anthropic").length;
// Emissores em texto, sem logo (Manolo, 09/12/2026, opção A: logos de Oracle e Fortinet pedem autorização e não podem ser alteradas).
const emissores = ["Oracle", "Microsoft", "Fortinet", "Anthropic"];

const timeline = [
  {name: "Lins Capital Group · Lins Partners", period: "jun 2026 – hoje", text: "Fundador. Engenharia de IA: equipe de 27 agentes, Hyre e clientes como o Escolhi Brasil.", current: true},
  {name: "Swiss Private", period: "dez 2024 – dez 2025", text: "CTO em São Paulo, com arquitetura, sistemas financeiros, dados, segurança e operação."},
  {name: "Escritório de advocacia", period: "jan 2021 – nov 2024", text: "CTO. Liderança técnica com equipe de desenvolvedores enquanto a base passou de cerca de 400 para 15 mil clientes."},
  {name: "Rio Tech", period: "jan 2014 – dez 2017", text: "CTO. Plataforma de segurança pública com geolocalização, tempo real e visão computacional."},
];

export default function Home() {
  return <><Header/><main id="conteudo" className="v2">
    <section className="container v2-hero">
      <div className="v2-hero-copy">
        <h1>Engenheiro de IA, liderança de TI e automação de processos.</h1>
        <p className="v2-lead">Organizo tecnologia, processos e demandas e coloco sistemas em produção: backend, frontend, dados, integrações, automação e IA aplicada. Lidero tecnologia desde 2014 e hoje comando a Lins Partners e a Hyre.</p>
        <div className="hero-actions">
          <Link className="button v2-primary" href="/projetos/">Ver projetos <Icon name="arrow-right"/></Link>
          <Link className="button secondary" href="/contato/">Fale comigo <Icon name="mail"/></Link>
        </div>
      </div>
      <Link href="/projetos/hyre/" className="v2-hero-shot" aria-label="Abrir o estudo de caso da Hyre">
        <div className="browser-strip" aria-hidden="true"><span/><span/><span/></div>
        <img src={asset("/images/cases/hyre/home.jpg")} alt="Página inicial da Hyre: quem comenta recebe o link na hora pela DM" width="1440" height="1000"/>
      </Link>
    </section>

    <section className="container" aria-label="Números">
      <dl className="v2-stats">
        <div><dt>agentes de IA na equipe</dt><dd>27</dd></div>
        <div><dt>clientes no escritório de advocacia em que liderei a tecnologia como CTO</dt><dd>400 para 15&nbsp;mil</dd></div>
        <div><dt>plataformas em produção hoje</dt><dd>2</dd></div>
        <div><dt>certificações com exame (Oracle, Microsoft, Fortinet)</dt><dd>{exams.length}</dd></div>
      </dl>
    </section>

    <section className="container v2-block" aria-labelledby="hoje">
      <div className="v2-head"><h2 id="hoje">O que faço hoje</h2></div>
      <div className="v2-now">
        <Link href="/experiencia/" className="v2-card"><small>Empresa principal</small><h3>Lins Partners</h3><p>Fundador. Agentes de IA, automação e software sob medida, com uma equipe de 27 agentes de IA.</p></Link>
        <Link href="/projetos/hyre/" className="v2-card"><small>Produto próprio</small><h3>Hyre</h3><p>SaaS de página na bio, DMs automáticas e planejador de posts para perfis e pequenos negócios.</p></Link>
        <Link href="/projetos/escolhi-brasil/" className="v2-card"><small>Cliente</small><h3>Escolhi Brasil</h3><p>CTO pela Lins Partners: arquitetura, infraestrutura, segurança e esteira de publicação.</p></Link>
      </div>
    </section>

    <section className="container v2-block" aria-labelledby="destaques">
      <div className="v2-head"><h2 id="destaques">Projetos em destaque</h2><Link href="/projetos/">Ver os {cases.length} estudos de caso <Icon name="arrow-right" size={16}/></Link></div>
      <div className="project-grid v2-featured">{picks.map(c => <CaseCard key={c.slug} item={c}/>)}</div>
    </section>

    <section className="container v2-block v2-split">
      <div>
        <div className="v2-head"><h2>Trajetória</h2><Link href="/experiencia/">Completa <Icon name="arrow-right" size={16}/></Link></div>
        <ol className="v2-tl">{timeline.map(t =>
          <li key={t.name} className={t.current ? "is-current" : undefined}><p><strong>{t.name}</strong><span>{t.period}</span></p><p>{t.text}</p></li>)}</ol>
      </div>
      <div>
        <div className="v2-head"><h2>Certificações</h2><Link href="/certificacoes/">Todas <Icon name="arrow-right" size={16}/></Link></div>
        <div className="v2-card v2-certs">
          <ul className="v2-issuers" aria-label="Emissores">{emissores.map(n => <li key={n} className="status-tag">{n}</li>)}</ul>
          <p>{byIssuer("oracle")} certificações Oracle, {byIssuer("microsoft")} Microsoft Applied Skills e Fortinet NSE 3, todas com link de verificação. E {claudeCourses} cursos concluídos na Claude Academy.</p>
        </div>
      </div>
    </section>

    <ContactSection/>
  </main><Footer/></>;
}
