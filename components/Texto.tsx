// Texto corrido em que "llm-router" não quebra no hífen.
export default function Texto({children}: {children: string}) {
  return children.split("llm-router").flatMap((x, i) => i ? [<span key={i} className="junto">llm-router</span>, x] : [x]);
}
