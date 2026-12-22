import Link from "next/link";
import Capa from "@/components/projetos/Capa";
import Situacao from "@/components/Situacao";
import type {CaseStudy} from "@/lib/case-types";
import {capas, info, singular} from "@/lib/portfolio";
import {asset} from "@/lib/paths";

// Cartão de projeto. O link é o nome do caso e a área de clique cobre o cartão inteiro. Sem tela para mostrar, entram as camadas do diagrama do próprio caso, no mesmo formato da imagem.
export default function Cartao({item}: {item: CaseStudy}) {
  const capa = item.cover ? undefined : capas[item.slug];
  const i = info[item.slug], tech = item.category.split(" · ").slice(1).join(" · ");
  return <article className={"vidro cartao" + (capa?.foto ? " com-foto" : "")}>
    <div className="ct-visual">{item.cover
      ? <img src={asset(item.cover.src)} alt={item.cover.alt} width={item.cover.width} height={item.cover.height} style={i.recorte ? {objectPosition: i.recorte} : undefined} loading="lazy" decoding="async"/>
      : capa ? <Capa capa={capa} sizes="(max-width: 820px) calc(100vw - 60px), 600px"/>
      : <ol className="camadas" aria-hidden="true">{item.architecture.diagram.tiers.slice(0, 5).map(t => <li key={t.label}>{t.label}</li>)}</ol>}</div>
    <div className="ct-texto"><Situacao slug={item.slug}/><h3><Link href={"/projetos/" + item.slug + "/"}>{item.name}</Link></h3><p>{i.short}</p>
      <p className="ct-meta">{[singular[i.kind], i.org, i.year].filter(Boolean).join(" · ")}{tech ? " · " + tech : ""}</p>
      <span className="ct-ler">Ler estudo de caso</span></div>
  </article>;
}
