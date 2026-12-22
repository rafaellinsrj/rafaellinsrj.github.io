import BotaoPausa from "@/components/BotaoPausa";
import Icon from "@/components/Icon";
import Planeta from "@/components/Planeta";
import ResumeButton from "@/components/ResumeButton";
import {email, externalLink, fraseContato, mailtoHref, redeUrl, redesExibidas} from "@/lib/social";

export default function Contato({page = false}: {page?: boolean}) {
  const H = page ? "h1" : "h2";
  return <section id="contato" className={"contato" + (page ? " contato-pagina" : "")} aria-labelledby="contato-titulo">
    <Planeta/>
    <H id="contato-titulo">Vamos conversar?</H>
    <p>{fraseContato}</p>
    <a className="bt pri g" href={mailtoHref}><Icon name="mail"/>{email}</a>
    <div className="redes">{redesExibidas.map(r => <a key={r.id} className="bt g" href={redeUrl(r)} {...externalLink}>{r.icon && <Icon name={r.icon}/>}{r.label}<span className="so-leitor"> (abre em nova aba)</span></a>)}<ResumeButton/></div>
    <div className="ct-pausa"><BotaoPausa/></div>
  </section>;
}
