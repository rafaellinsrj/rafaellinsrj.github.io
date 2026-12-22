import Link from "next/link";
import Icon, {type IconName} from "@/components/Icon";
import Ilha from "@/components/Ilha";
import {caseBySlug} from "@/lib/cases";
import {featured, info} from "@/lib/portfolio";
import {asset} from "@/lib/paths";

// Topo (item 2), com barra flutuante no celular e "Fale comigo" na ação central (item 16).
type Section = "inicio" | "experiencia" | "projetos" | "certificacoes" | "sobre" | "contato";
const itens = [
  {id: "projetos", label: "Projetos", href: "/projetos/"},
  {id: "experiencia", label: "Trajetória", href: "/experiencia/"},
  {id: "certificacoes", label: "Certificações", href: "/certificacoes/"},
];
const destaques = featured.map(s => ({href: "/projetos/" + s + "/", nome: caseBySlug(s)!.name, texto: info[s].short}));

export default function Header({current}: {current?: Section}) {
  const cur = current === "sobre" ? "experiencia" : current;
  const no = (id: string) => cur === id ? "page" as const : undefined;
  const barra = (id: string, label: string, href: string, icone: IconName) => <Link className="bm-it" href={href} aria-label={label} aria-current={no(id)}><Icon name={icone}/></Link>;
  return <>
    <header className="topo">
      <Link className="marca" href="/">
        <img src={asset("/images/rafael-lins-160.jpg")} width="36" height="36" alt=""/>
        <span>Rafael Lins<small>Engenheiro de IA · Liderança de TI</small></span><span className="so-leitor">, início</span>
      </Link>
      <Ilha itens={itens} destaques={destaques} atual={cur}/>
      <Link className="bt topo-fale" href="/contato/" aria-current={no("contato")}><Icon name="mail"/>Fale comigo</Link>
    </header>
    <nav className="barra-m" aria-label="Navegação no celular">
      {barra("inicio", "Início", "/", "inicio")}
      {barra("projetos", "Projetos", "/projetos/", "projetos")}
      <Link className="bm-mais" href="/contato/" aria-label="Fale comigo" aria-current={no("contato")}><Icon name="mail"/></Link>
      {barra("experiencia", "Trajetória", "/experiencia/", "trajetoria")}
      {barra("certificacoes", "Certificações", "/certificacoes/", "certificados")}
    </nav>
  </>;
}
