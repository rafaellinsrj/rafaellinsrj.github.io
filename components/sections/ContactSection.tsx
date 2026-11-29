import Icon from "@/components/Icon";
import {email, redeUrl, redesExibidas} from "@/lib/social";

export default function ContactSection({page = false}: {page?: boolean}) {
  return <>
    <section id="contato" className="section contact-section">
      <div className="container contact-inner"><div>{page ? <h1 className="section-h1">Vamos conversar?</h1> : <h2>Vamos conversar?</h2>}</div><div className="contact-links"><p>Projetos, parcerias ou uma conversa sobre IA.</p><a className="contact-email" href={"mailto:" + email}><Icon name="mail" size={20}/> {email}</a><div className="social-links">{redesExibidas.map(r => <a key={r.id} href={redeUrl(r)} target="_blank" rel="noreferrer">{r.icon && <Icon name={r.icon}/>} {r.label}</a>)}</div></div></div>
    </section>
  </>;
}
