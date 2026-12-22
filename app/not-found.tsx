import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Rede de nós (item 15, opção 2): a rede apagada e uma ligação que aponta para fora.
const nos: [number, number, number][] = [[50, 38, 4], [192, 32, 4.5], [42, 110, 3.5], [200, 112, 4], [122, 10, 3], [128, 138, 3]];
export default function NotFound() {
  return <><Header/><main id="conteudo" className="perdida">
    <svg viewBox="0 0 250 150" aria-hidden="true">
      {nos.map(([x, y]) => <path key={x} className="pd-linha" d={`M120 72L${x} ${y}`}/>)}{nos.map(([x, y, r]) => <circle key={x} className="pd-no" cx={x} cy={y} r={r}/>)}
      <path className="pd-fora" pathLength={1} d="M120 72L226 76"/><circle className="pd-oco" cx="233" cy="76" r="6"/><circle className="pd-centro" cx="120" cy="72" r="7"/></svg>
    <p className="passo">Página não encontrada</p><h1>Vamos voltar aos projetos?</h1><p>O endereço pode ter mudado. A seleção completa está na página inicial.</p>
    <Link className="bt pri g" href="/">Ir para o portfólio</Link>
  </main><Footer/></>;
}
