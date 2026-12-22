"use client";
import {useEffect, useRef, useState} from "react";
import BotaoPausa from "@/components/BotaoPausa";
import {ouvirPausa, pausada} from "@/lib/pausa";
import {asset} from "@/lib/paths";
import {criarPeca} from "@/lib/laminas3d";

// Peça 3D da primeira tela: cinco lâminas que entram uma a uma, flutuam, juntam e separam. Segue o ponteiro com mola, tem botão de pausar,
// para fora da tela e fica imóvel para quem pede menos movimento. Sem WebGL ou sem JavaScript, entra a imagem parada.
const PARADA = 9.4; // instante mostrado a quem pede menos movimento: lâminas abertas e a luz na borda
const descricao = "Peça em 3D: cinco lâminas de metal, uma sobre a outra, com a luz que percorre as bordas e sobe de uma camada para a seguinte.";

export default function Peca3D() {
  const ref = useRef<HTMLCanvasElement>(null), [falhou, setFalhou] = useState(false);
  useEffect(() => {
    const cv = ref.current!, parado = matchMedia("(prefers-reduced-motion: reduce)");
    let peca: ReturnType<typeof criarPeca> = null;
    try { peca = criarPeca(cv, {maxDpr: matchMedia("(max-width: 820px)").matches ? 2 : 1.75}); } catch (e) { console.warn("Peça 3D trocada pela imagem parada:", e); }
    if (!peca) { setFalhou(true); return; }
    const p = peca;
    let t = 0, mx = 0, my = 0, vx = 0, vy = 0, ax = 0, ay = 0, visivel = true, quadro = 0, antes = 0, lentos = 0, contados = 0;
    const passo = (dt: number) => {
      for (let r = dt; r > 0; r -= 1 / 120) { const h = Math.min(r, 1 / 120); vx += ((ax - mx) * 26 - vx * 6.2) * h; vy += ((ay - my) * 26 - vy * 6.2) * h; mx += vx * h; my += vy * h; }
      t += dt;
    };
    const fixa = () => p.desenhar(PARADA, 0, 0);
    const laco = (agora: number) => {
      if (antes && t > 2.5 && p.escala > .6) { // aparelho lento: menos pixels, mesma animação
        contados++; if (agora - antes > 24) lentos++;
        if (contados === 60) { if (lentos > 24) p.reduzir(); contados = lentos = 0; }
      }
      passo(Math.min(.05, antes ? (agora - antes) / 1000 : 1 / 60)); antes = agora; p.desenhar(t, mx, my); quadro = requestAnimationFrame(laco);
    };
    const seguir = () => {
      cancelAnimationFrame(quadro); quadro = 0; antes = 0;
      if (parado.matches) fixa(); else if (visivel && !pausada() && document.visibilityState === "visible") quadro = requestAnimationFrame(laco);
    };
    const olho = new IntersectionObserver(e => { visivel = e[0].isIntersecting; seguir(); }); olho.observe(cv.parentElement!);
    const mover = (e: PointerEvent) => { if (parado.matches || !visivel) return; if (e.pointerType === "mouse" || cv.contains(e.target as Node)) { ax = e.clientX / innerWidth * 2 - 1; ay = e.clientY / innerHeight * 2 - 1; } };
    const sair = () => { ax = ay = 0; };
    const medir = () => { if (!quadro) { if (parado.matches) fixa(); else p.desenhar(t, mx, my); } };
    addEventListener("pointermove", mover, {passive: true}); document.documentElement.addEventListener("pointerleave", sair); addEventListener("resize", medir); document.addEventListener("visibilitychange", seguir); parado.addEventListener("change", seguir); const solta = ouvirPausa(seguir);
    return () => { cancelAnimationFrame(quadro); olho.disconnect(); solta(); removeEventListener("pointermove", mover); document.documentElement.removeEventListener("pointerleave", sair); removeEventListener("resize", medir); document.removeEventListener("visibilitychange", seguir); parado.removeEventListener("change", seguir); };
  }, []);
  return <figure className="peca">
    {falhou ? <img src={asset("/images/laminas.webp")} width="1000" height="1000" alt={descricao}/> : <canvas ref={ref} role="img" aria-label={descricao}/>}
    <noscript><img src={asset("/images/laminas.webp")} width="1000" height="1000" alt=""/></noscript>
    <figcaption><span><b>27</b> agentes de IA na estrutura que montei</span>{!falhou && <BotaoPausa/>}</figcaption>
  </figure>;
}
