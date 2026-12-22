import Icon from "@/components/Icon";
import {externalLink, redeUrl, redesRodape} from "@/lib/social";

export default function Footer() {
  return <footer className="rodape"><span>Rafael Lins</span>
    <ul aria-label="Redes sociais">{redesRodape.map(r => <li key={r.id}><a href={redeUrl(r)} title={r.label} {...externalLink}><Icon name={r.icon!} size={21}/><span className="so-leitor">{r.label} (abre em nova aba)</span></a></li>)}</ul></footer>;
}
