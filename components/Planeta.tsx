"use client";
import {useEffect, useRef, useState} from "react";
import {ouvirPausa, pausada} from "@/lib/pausa";
import {criarPlaneta} from "@/lib/planeta";

// Terra atrás do contato, com imagem de satélite: os mapas só são baixados quando a seção chega perto da tela, o planeta
// sobe quando ela aparece e gira devagar. Só anima na tela, para com o botão de pausar e fica imóvel para quem pede menos
// movimento. Sem WebGL, sem JavaScript ou sem os mapas, fica o arco em CSS.
export default function Planeta() {
  const ref = useRef<HTMLCanvasElement>(null), arco = useRef<HTMLElement>(null), [ok, setOk] = useState(false);
  useEffect(() => {
    const cv = ref.current!, secao = cv.parentElement!, parado = matchMedia("(prefers-reduced-motion: reduce)"), celular = matchMedia("(max-width: 820px)").matches;
    let planeta: ReturnType<typeof criarPlaneta> = null;
    try { planeta = criarPlaneta(cv, {maxDpr: celular ? 2 : 1.5, leve: celular, base: process.env.NEXT_PUBLIC_BASE_PATH || ""}); } catch (e) { console.warn("Planeta trocado pelo arco parado:", e); }
    if (!planeta) return;
    const p = planeta; let vivo = true, pronto = false;
    let t = 0, quadro = 0, antes = 0, visivel = false, topo = 0, raio = 750, lentos = 0, contados = 0, caixa: [number, number, number, number] = [0, 0, 1, 1];
    const desenha = () => { if (pronto) p.desenhar(parado.matches ? 3 : t, topo, raio, caixa, parado.matches); };
    const medir = () => {
      const s = secao.getBoundingClientRect(), a = secao.querySelector("h1, h2")!.getBoundingClientRect(), b = secao.querySelector(".redes")!.getBoundingClientRect();
      caixa = [s.width / 2, (a.top + b.bottom) / 2 - s.top, Math.max(a.width, b.width) * .62, (b.bottom - a.top) * .66];
      topo = arco.current!.offsetTop; raio = arco.current!.offsetWidth / 2; if (!quadro) desenha();
    };
    const laco = (agora: number) => {
      if (antes && t > 2.5 && p.escala > .6) { contados++; if (agora - antes > 24) lentos++; if (contados === 60) { if (lentos > 24) p.reduzir(); contados = lentos = 0; } }
      t += Math.min(.05, antes ? (agora - antes) / 1000 : 1 / 60); antes = agora; desenha(); quadro = requestAnimationFrame(laco);
    };
    const seguir = () => {
      cancelAnimationFrame(quadro); quadro = 0; antes = 0; if (!pronto) return;
      if (parado.matches) desenha(); else if (visivel && !pausada() && document.visibilityState === "visible") quadro = requestAnimationFrame(laco);
      else if (visivel && t === 0) { t = 3; desenha(); } // chegou aqui já pausado: mostra o planeta inteiro, sem girar
    };
    const perto = new IntersectionObserver(e => {
      if (!e[0].isIntersecting) return; perto.disconnect();
      p.carregar().then(() => { if (vivo) { pronto = true; setOk(true); medir(); seguir(); } }).catch(e => console.warn("Planeta trocado pelo arco parado:", e));
    }, {rootMargin: "900px 0px"}); perto.observe(cv);
    const olho = new IntersectionObserver(e => { visivel = e[0].isIntersecting; seguir(); }, {rootMargin: "0px 0px -12% 0px"}); olho.observe(cv);
    const tamanho = new ResizeObserver(medir); tamanho.observe(cv); medir();
    const solta = ouvirPausa(seguir); document.addEventListener("visibilitychange", seguir); parado.addEventListener("change", seguir);
    return () => { vivo = false; cancelAnimationFrame(quadro); perto.disconnect(); olho.disconnect(); tamanho.disconnect(); solta(); document.removeEventListener("visibilitychange", seguir); parado.removeEventListener("change", seguir); };
  }, []);
  return <><i ref={arco} className="arco" data-planeta={ok || undefined} aria-hidden="true"/><canvas ref={ref} className="planeta" aria-hidden="true"/></>;
}
