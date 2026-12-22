"use client";
import {useRef, useState} from "react";
import type {GalleryImage} from "@/lib/case-types";
import Icon from "@/components/Icon";
import {asset} from "@/lib/paths";

// Miniaturas que abrem a imagem ampliada em um <dialog>, no vidro aprovado (item 14). Navega por botões e pelo teclado.
export default function Galeria({images, name}: {images: GalleryImage[]; name: string}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [n, setN] = useState(0);
  const mover = (d: number) => setN(i => (i + d + images.length) % images.length);
  const atual = images[n];
  if (!atual) return null;
  return <>
    <ul className="galeria">{images.map((img, i) => <li key={img.src + i}>
      <button type="button" className={img.inteira ? "vidro inteira" : "vidro"} onClick={() => { setN(i); ref.current?.showModal(); }} aria-label={"Ampliar imagem: " + img.alt}>
        <img src={asset(img.src)} width={img.width} height={img.height} alt="" loading="lazy" decoding="async"/></button>
      <p>{img.caption}</p></li>)}</ul>
    <dialog ref={ref} className="janela" aria-label={"Galeria de " + name} onClick={e => { if (e.target === ref.current) ref.current?.close(); }}
      onKeyDown={e => { if (e.key === "ArrowRight") mover(1); if (e.key === "ArrowLeft") mover(-1); }}>
      <div className="jn-dentro">
        <div className="jn-topo"><span>{n + 1} de {images.length}</span>
          <button type="button" className="ib" onClick={() => ref.current?.close()} aria-label="Fechar galeria"><Icon name="plus" size={20} className="ic ic-fechar"/></button></div>
        <figure><img src={asset(atual.src)} width={atual.width} height={atual.height} alt={atual.alt}/><figcaption>{atual.caption}</figcaption></figure>
        {images.length > 1 && <div className="jn-nav">
          <button type="button" className="bt g" onClick={() => mover(-1)} aria-label="Imagem anterior">Anterior</button>
          <button type="button" className="bt g" onClick={() => mover(1)} aria-label="Próxima imagem">Próxima</button></div>}
      </div>
    </dialog>
  </>;
}
