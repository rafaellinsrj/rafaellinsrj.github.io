import Link from "next/link";
import {caseBySlug} from "@/lib/cases";
import {roles} from "@/lib/experience";

// Uma linha do tempo só. Os cargos atuais ficam juntos sob a Lins Capital Group.
const juntos = ["Hyre", "Escolhi Brasil"];

export default function Trajetoria() {
  const principal = roles.find(r => r.main)!, dentro = roles.filter(r => juntos.includes(r.company)), resto = roles.filter(r => !r.main && !juntos.includes(r.company));
  const href = (slug?: string) => slug && caseBySlug(slug) ? "/projetos/" + slug + "/" : undefined;
  return <section id="experiencia" aria-labelledby="tj-titulo">
    <div className="pg-topo"><h1 id="tj-titulo">Trajetória</h1><p>Desde 2012 entre fundação de empresas, direção técnica e operação. Cargos e períodos conforme o LinkedIn.</p></div>
    <ol className="linha tj">
      <li className="agora"><p className="periodo">{principal.period}</p><div>
        <h2>{principal.company}</h2><p className="tj-selo">Empresa principal</p><p className="tj-cargo">{principal.role}</p>
        <p>Consultoria de tecnologia: auditoria de software e segurança, due diligence técnica, agentes de IA e automação, arquitetura sob demanda, nuvem e DevOps e equipes dedicadas.</p>
        <ul className="tj-dentro">{dentro.map(r => { const h = href(r.link); return <li key={r.company} className="vidro"><h3>{h ? <Link href={h}>{r.company}</Link> : r.company}</h3><p className="tj-cargo">{r.role} · <span className="junto">{r.period}</span></p><p>{r.summary}</p></li>; })}</ul>
      </div></li>
      {resto.map(r => { const h = href(r.link); return <li key={r.company} className={r.current ? "agora" : undefined}><p className="periodo">{r.period}</p><div>
        <h2>{h ? <Link href={h}>{r.company}</Link> : r.company}</h2><p className="tj-cargo">{r.role}</p><p>{r.summary}</p>
        {r.metrics && <dl className="tj-numeros">{r.metrics.map(m => <div key={m.label}><dt>{m.label}</dt> <dd>{m.value}</dd></div>)}</dl>}
        {r.cases && r.cases.length > 0 && <p className="tj-casos"><span>Projetos</span>{r.cases.map(s => { const c = caseBySlug(s); return c ? <Link key={s} href={"/projetos/" + s + "/"}>{c.name}</Link> : null; })}</p>}
      </div></li>; })}
    </ol>
  </section>;
}
