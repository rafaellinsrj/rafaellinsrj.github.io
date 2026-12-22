import Icon from "@/components/Icon";
import {asset} from "@/lib/paths";

// Sobre mim, base técnica e formação: fecham a página Trajetória.
const base = [
  ["IA e agentes", "Sistemas com modelos de linguagem", "Orquestração de modelos (OpenAI, Anthropic, Google e Jev, da TypeSafe AI), agentes, Model Context Protocol (MCP), RAG com pgvector e OpenSearch, embeddings, fine-tuning e avaliação (evals)."],
  ["Backend e dados", "A estrutura do produto", "Python, FastAPI, Pydantic, SQLAlchemy, Node.js, PHP/Laravel, PostgreSQL, MySQL, Redis e Celery."],
  ["Frontend e integrações", "A experiência em uso", "React, Next.js, TypeScript, TanStack Query, Tailwind CSS, APIs REST, OAuth2, webhooks e APIs de IA."],
  ["Qualidade e operação", "Da mudança à entrega", "pytest, Playwright, Vitest, Git, GitHub Actions, Docker, Linux e AWS."],
];

export default function Sobre() {
  return <>
    <section id="sobre" className="sobre" aria-labelledby="sb-titulo">
      <figure className="vidro"><img src={asset("/images/rafael-lins.jpg")} width="1144" height="1280" alt="Rafael Lins" loading="lazy"/>
        <figcaption><b>Rafael Lins</b><span className="sb-frase">Engenheiro de IA. CTO e fundador desde 2014.</span>Liderança de TI, automação de processos e IA aplicada.<span className="sb-lugar"><Icon name="map-pin" size={16}/> Teresópolis, RJ, Brasil</span></figcaption></figure>
      <div><p className="passo">Sobre mim</p><h2 id="sb-titulo" className="t2">Engenharia de IA com experiência de gestão.</h2>
        <p className="sb-abre">Projeto a arquitetura em volta dos modelos de linguagem: busca, permissões, verificação entre provedores e controle de custo.</p>
        <p>Fundei e dirigi empresas de tecnologia desde 2014 e fui CTO no setor jurídico e em gestão de patrimônio. Na Lins Partners, montei uma estrutura de 27 agentes de IA. Curso Inteligência Artificial na Unifeso.</p></div>
    </section>
    <section className="base" aria-labelledby="bs-titulo">
      <div className="centro"><p className="passo">Base técnica</p><h2 id="bs-titulo" className="t2">Construir. Integrar. Evoluir.</h2></div>
      <ul>{base.map(([n, t, x]) => <li key={n} className="vidro"><span className="passo">{n}</span><h3>{t}</h3><p>{x}</p></li>)}</ul>
    </section>
    <section className="formacao" aria-label="Formação">
      <div><p className="passo">Formação acadêmica</p><h3>Inteligência Artificial</h3><p>Unifeso · 3º período · On-line<br/>Em andamento</p></div>
      <div><h3>Gestão Estratégica de Negócios</h3><p>Pós-graduação · Fundação Getulio Vargas</p><h3>Engenharia de Produção</h3><p>Universidade Veiga de Almeida</p></div>
      <div><h3>Formação complementar</h3><p>Gestão de Processos e Melhoria Contínua · FGV</p><p>Português nativo · Inglês intermediário</p></div>
    </section>
  </>;
}
