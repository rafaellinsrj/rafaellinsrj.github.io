import Icon from "@/components/Icon";
import {email, externalLink, mailtoHref, redeUrl, redesExibidas} from "@/lib/social";

export default function ContactSection({page = false}: {page?: boolean}) {
  return <>
    <section id="contato" className="section contact-section">
      <div className="container contact-inner"><div>{page ? <h1 className="section-h1">Vamos conversar?</h1> : <h2>Vamos conversar?</h2>}</div><div className="contact-links"><p>Projetos, parcerias ou uma conversa sobre IA.</p><a className="contact-email" href={mailtoHref}><Icon name="mail" size={20}/> {email}</a><div className="social-links">{redesExibidas.map(r => <a key={r.id} href={redeUrl(r)} {...externalLink}>{r.icon && <Icon name={r.icon}/>} {r.label}<span className="sr-only"> (abre em nova aba)</span></a>)}</div></div></div>
    </section>
  </>;
}
