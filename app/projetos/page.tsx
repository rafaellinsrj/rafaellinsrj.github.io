import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import Cartao from "@/components/projetos/Cartao";
import Galeria from "@/components/projetos/Galeria";
import Lista from "@/components/projetos/Lista";
import {experiments} from "@/lib/projects";
import {caseBySlug, cases} from "@/lib/cases";
import {info, kinds, order, sections} from "@/lib/portfolio";
import {pageMeta} from "@/lib/seo";

export const metadata = pageMeta({
  path: "/projetos/",
  title: "Projetos",
  description: "Estudos de caso com arquitetura, decisões, resultados e limites, entre eles IA no atendimento jurídico e uma estrutura de 27 agentes.",
});

// Projetos: principais, demais e outros trabalhos (lib/portfolio.ts). Os filtros valem para as três partes.
const faltam = cases.filter(c => !order.includes(c.slug));
if (faltam.length) throw new Error("Projetos sem seção em lib/portfolio.ts: " + faltam.map(c => c.slug).join(", "));
const tags = (slug: string) => [info[slug].kind, ...(info[slug].ai ? ["ia"] : [])];
const conta = (id: string) => order.filter(s => tags(s).includes(id)).length;
const abas = [{id: "ia", label: "IA e agentes"}, ...kinds].map(t => ({...t, count: conta(t.id)})).filter(t => t.count > 0);

export default function Page() {
  const mais = <details className="mais vidro">
    <summary><span>Mais {experiments.length} ferramentas e experimentos<small>Converto, My Download, Feria, Zodia, Datera, Sortea e outras, em versão local</small></span><Icon name="plus" size={24}/></summary>
    <div><p>Interfaces capturadas a partir das versões locais dos projetos. Selecione uma tela para ampliar.</p>
      <Galeria images={experiments.map(e => ({src: e.image, width: 1440, height: 1000, alt: "Interface de " + e.name, caption: e.name + ": " + e.text + " Versão local."}))} name="ferramentas e experimentos"/></div>
  </details>;
  return <><Header current="projetos"/><main id="conteudo" className="cx pagina">
    <div className="pg-topo"><h1>Projetos</h1><p>{cases.length} estudos de caso com contexto, o que eu fiz, arquitetura, decisões e resultados.</p></div>
    <Lista tabs={abas} groups={sections.map(s => ({
      id: s.id, title: s.title,
      cards: s.slugs.map(slug => ({key: slug, tags: tags(slug), node: <Cartao item={caseBySlug(slug)!}/>})),
      extra: s.id === "outros" ? {tags: ["ferramenta"], node: mais} : undefined,
    }))}/>
  </main><Footer/></>;
}
