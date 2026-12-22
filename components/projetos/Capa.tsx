import type {Capa as Dados} from "@/lib/portfolio";
import {asset} from "@/lib/paths";

// Imagem de capa em vários tamanhos; no celular troca para a composição com texto maior, quando existe.
const conjunto = (src: string, larguras: number[]) => larguras.map(w => `${asset(src + w + ".webp")} ${w}w`).join(", ");

export default function Capa({capa: c, sizes}: {capa: Dados; sizes: string}) {
  return <picture>
    {c.celular && <source media="(max-width: 820px)" srcSet={conjunto(c.src + "celular-", c.celular.larguras)} sizes="calc(100vw - 60px)" width={c.celular.width} height={c.celular.height}/>}
    <img src={asset(c.src + c.larguras.at(-1) + ".webp")} srcSet={conjunto(c.src, c.larguras)} sizes={sizes} alt={c.alt} width={c.width} height={c.height} loading="lazy" decoding="async"/>
  </picture>;
}
