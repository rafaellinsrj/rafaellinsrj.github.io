import type {ComponentType, CSSProperties, ReactNode} from "react";
import {agentes, atendimento} from "@/lib/diagramas";

// Desenhos dos dois casos sem tela (opção 1 escolhida pelo Rafael em 22/12/2026). A linha acende conforme a pessoa rola, só com CSS;
// sem suporte ou com pedido de menos movimento, tudo aparece aceso. `H` acompanha o nível de título da página.
type Props = {H?: "h3" | "h4"};
type Ponto = [number, number];

// Trilho apagado e, por cima, a linha acesa. `de` e `ate`: trecho da rolagem em %; `l`: comprimento aproximado em px, sempre maior que o real.
const Linha = ({d, de, ate, l = 620, tom = "luz"}: {d: string; de: number; ate: number; l?: number; tom?: "luz" | "gente"}) => <>
  <path className="trilho" d={d}/><path className={"acesa " + tom} d={d} style={{"--l": l + "px", "--de": de + "%", "--ate": ate + "%"} as CSSProperties}/></>;
const No = ({n, de}: {n: number; de: number}) => <i className={"no n" + n} style={{"--de": de + "%", "--ate": de + 4 + "%"} as CSSProperties}/>;

function Moldura({tipo, titulo, apoio, children, fecho}: {tipo: string; titulo: string; apoio: string; children: ReactNode; fecho: ReactNode}) {
  return <figure className={"dg " + tipo}><figcaption><b>{titulo}</b><span>{apoio}</span></figcaption>{children}{fecho}</figure>;
}

function Atendimento({H = "h4"}: Props) {
  const [entrada, privacidade, busca, controle] = atendimento.etapas;
  const etapa = (e: {nome: string; texto: string}, classe?: string) => <div className={classe}><H>{e.nome}</H><p>{e.texto}</p></div>;
  return <Moldura tipo="dg-atendimento" titulo={atendimento.titulo} apoio={atendimento.apoio} fecho={
    <ul className="fecho num">{atendimento.fecho.map(f => <li key={f.numero}><strong>{f.numero}</strong> <span>{f.texto}{f.antes && <b>{f.antes}</b>}</span></li>)}</ul>}>
    <div className="passos1">{etapa(entrada)}{etapa(privacidade)}{etapa(busca, "busca-l")}</div>
    <div className="via">
      <svg className="largo" viewBox="0 0 1000 196" preserveAspectRatio="none" aria-hidden="true">
        <Linha d="M10 8H694" de={22} ate={32}/>
        <Linha d="M694 8C704 8 704 4 716 4H950C985 4 994 18 994 48S985 99 950 99H515" de={31} ate={39} l={800}/>
        <Linha d="M694 8C704 8 704 13 716 13H942C966 13 975 26 975 48S966 85 942 85H515" de={31} ate={39} l={800}/>
        <Linha d="M500 118C500 164 750 142 750 196" de={39} ate={46} l={320} tom="gente"/>
        <Linha d="M500 118C500 164 250 142 250 196" de={39} ate={46} l={320}/>
      </svg>
      <svg className="estreito" viewBox="0 0 1000 262" preserveAspectRatio="none" aria-hidden="true">
        <Linha d="M22 8H920C962 8 975 18 975 38V62" de={24} ate={34} l={600}/>
        <Linha d="M975 62C975 70 988 72 988 82V130C988 156 968 165 930 165H540" de={33} ate={42} l={360}/>
        <Linha d="M975 62C975 70 960 72 960 82V128C960 144 948 151 920 151H540" de={33} ate={42} l={360}/>
        <Linha d="M500 186C500 232 755 208 755 262" de={43} ate={50} l={200} tom="gente"/>
        <Linha d="M500 186C500 232 245 208 245 262" de={43} ate={50} l={200}/>
      </svg>
      <No n={1} de={22}/><No n={2} de={27}/><No n={3} de={32}/>
      {etapa(busca, "busca-e")}{etapa(controle, "controle")}
      <div className="medidor" aria-hidden="true"><svg viewBox="0 0 52 52">
        <circle className="md-fundo" cx="26" cy="26" r="20" strokeDasharray="94 126" transform="rotate(135 26 26)"/><circle className="md-nota" cx="26" cy="26" r="20" strokeDasharray="70 126" transform="rotate(135 26 26)"/>
        <path className="md-ponteiro" d="M26 26L36.5 16"/></svg></div>
    </div>
    <ul className="saidas">{atendimento.saidas.map(s => <li key={s.quando} className={s.tom}><small>{s.quando}</small> <strong>{s.texto}</strong></li>)}</ul>
  </Moldura>;
}

// Placas em perspectiva: ponto (x, y) do plano, na altura z, levado para o desenho de 320 px de largura.
const CX = 160, CY = 286, U = 38.5, V = 17.5, Z = {areas: 54, coordenador: 150, aprovacao: 226};
const pt = (x: number, y: number, z: number): Ponto => [Math.round((CX + (x - y) * U) * 10) / 10, Math.round((CY + (x + y) * V - z) * 10) / 10];
const forma = (ps: Ponto[]) => "M" + ps.map(p => p.join(" ")).join("L") + "Z";
function Placa({x = 0, y = 0, s, z, esp, tom}: {x?: number; y?: number; s: number; z: number; esp: number; tom: "p" | "a"}) {
  const [a, b, c, d] = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Ponto[]).map(([i, j]) => pt(x + i * s, y + j * s, z)), baixo = ([u, v]: Ponto): Ponto => [u, v + esp];
  return <><path className={"lado-" + tom} d={forma([d, c, b, baixo(b), baixo(c), baixo(d)])}/><path className={"topo-" + tom} d={forma([a, b, c, d])}/></>;
}
const Nome = ({p, dy = 4.5, children}: {p: Ponto; dy?: number; children: ReactNode}) => <text x={p[0]} y={p[1] + dy}>{children}</text>;

function Agentes({H = "h4"}: Props) {
  const [gabinete, tecnologia, agencia, corporativo] = agentes.areas, areas = [[-1, -1, gabinete], [1, -1, tecnologia], [-1, 1, agencia], [1, 1, corporativo]] as [number, number, string][];
  const aprovacao = pt(0, 0, Z.aprovacao), coordenador = pt(0, 0, Z.coordenador), doGabinete = pt(-.1, -.1, Z.areas)[1] + 8, atras = pt(-1.9, -1.9, Z.areas)[1];
  return <Moldura tipo="dg-agentes" titulo={agentes.titulo} apoio={agentes.apoio} fecho={<ul className="fecho">{agentes.fecho.map(f => <li key={f}>{f}</li>)}</ul>}>
    <div className="cena">
      <svg className="placas" viewBox="0 18 320 356" aria-hidden="true">
        <Placa s={2} z={0} esp={13} tom="a"/>
        {areas.map(([x, y]) => <path key={x + "," + y} className="trilho" d={`M${pt(x, y, 0).join(" ")}L${pt(x, y, Z.areas).join(" ")}`}/>)}
        {areas.map(([x, y]) => <Placa key={x + "," + y} x={x} y={y} s={.9} z={Z.areas} esp={8} tom="p"/>)}
        {/* A linha passa por trás da placa do Gabinete e reaparece no vão, para não cruzar o nome. */}
        <Linha d={`M${CX} ${coordenador[1]}L${CX} ${atras + 21}`} de={34} ate={38} l={60}/>
        <Linha d={`M${CX} ${doGabinete}L${CX} ${pt(1, 1, Z.areas)[1] - 6}`} de={38} ate={43} l={60}/>
        {([[1, -1], [-1, 1]] as Ponto[]).map(([x, y]) => <Linha key={x} d={`M${pt(x * .45, y * .45, Z.coordenador).join(" ")}L${pt(x, y, Z.areas)[0]} ${pt(x, y, Z.areas)[1] - 16}`} de={34} ate={43} l={120}/>)}
        {areas.map(([x, y, nome]) => <Nome key={nome} p={pt(x, y, Z.areas)} dy={x + y === 2 ? 9 : x + y === -2 ? 7 : 4.5}>{nome}</Nome>)}
        <Placa s={.85} z={Z.coordenador} esp={8} tom="p"/><Nome p={coordenador}>{agentes.coordenador}</Nome>
        <Linha d={`M${CX} ${aprovacao[1] + 38}L${CX} ${coordenador[1] - 17}`} de={26} ate={33} l={50}/>
        <Placa s={.85} z={Z.aprovacao} esp={8} tom="a"/>
        <g className="pessoa" transform={`translate(${CX - 9.6} ${aprovacao[1] - 23}) scale(.8)`}><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></g>
        <Nome p={aprovacao} dy={12}>{agentes.base.cima}</Nome><Nome p={pt(1.28, 1.28, 0)} dy={4}>{agentes.base.baixo}</Nome>
      </svg>
      <ul className="niveis">{agentes.niveis.map((n, i) => <li key={n.nome} className={i ? undefined : "forte"}><H>{n.nome}</H><p>{n.texto}</p></li>)}</ul>
    </div>
  </Moldura>;
}

export const desenhos: Record<string, ComponentType<Props>> = {"atendimento-juridico-ia": Atendimento, "equipe-27-agentes": Agentes};
