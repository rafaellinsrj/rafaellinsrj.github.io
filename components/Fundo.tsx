"use client";
import {useEffect, useRef} from "react";
import {ouvirPausa, pausada} from "@/lib/pausa";
import {criarRede, type Rede} from "@/lib/rede";
import {desenharRede} from "@/lib/desenhar-rede";

// Fundo de todas as páginas: rede neural sutil. Para com a aba escondida, com o botão de pausar e fica imóvel para quem pede menos movimento.
// Também leva a posição do ponteiro aos botões e cartões, para o brilho acompanhar.
export default function Fundo() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, cx = cv.getContext("2d")!, parado = matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0, H = 0, rede: Rede | null = null, quadro = 0, antes = 0;
    const medir = () => {
      W = innerWidth; H = innerHeight;
      const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.2e6 / Math.max(1, W * H)));
      cv.width = Math.round(W * d); cv.height = Math.round(H * d); cx.setTransform(d, 0, 0, d, 0, 0);
      if (rede) rede.medir(W, H); else rede = criarRede(W, H, 1712);
      if (!quadro) desenharRede(cx, rede, W, H, parado.matches);
    };
    const laco = (agora: number) => { rede!.passo(Math.min(.05, antes ? (agora - antes) / 1000 : 1 / 60)); antes = agora; desenharRede(cx, rede!, W, H, false); quadro = requestAnimationFrame(laco); };
    const seguir = () => { cancelAnimationFrame(quadro); quadro = 0; antes = 0; if (parado.matches) desenharRede(cx, rede!, W, H, true); else if (!pausada() && document.visibilityState === "visible") quadro = requestAnimationFrame(laco); };
    const brilho = (e: PointerEvent) => { const b = (e.target as Element).closest?.<HTMLElement>(".bt,.vidro"); if (!b) return; const r = b.getBoundingClientRect(); b.style.setProperty("--bx", e.clientX - r.left + "px"); b.style.setProperty("--by", e.clientY - r.top + "px"); };
    medir(); seguir(); const solta = ouvirPausa(seguir);
    addEventListener("resize", medir); document.addEventListener("visibilitychange", seguir); parado.addEventListener("change", seguir); document.addEventListener("pointermove", brilho, {passive: true});
    return () => { cancelAnimationFrame(quadro); solta(); removeEventListener("resize", medir); document.removeEventListener("visibilitychange", seguir); parado.removeEventListener("change", seguir); document.removeEventListener("pointermove", brilho); };
  }, []);
  return <canvas ref={ref} className="rede-fundo" aria-hidden="true"/>;
}
