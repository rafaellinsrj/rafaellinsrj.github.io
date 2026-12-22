"use client";
import {useSyncExternalStore} from "react";
import Icon from "@/components/Icon";
import {alternarPausa, ouvirPausa, pausada} from "@/lib/pausa";

const mq = () => matchMedia("(prefers-reduced-motion: reduce)");
const ouvirMq = (f: () => void) => { const m = mq(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); };

// Pausa todas as animações contínuas. Não aparece para quem já pede menos movimento, porque nada se mexe.
export default function BotaoPausa() {
  const pausa = useSyncExternalStore(ouvirPausa, pausada, () => false), parado = useSyncExternalStore(ouvirMq, () => mq().matches, () => true);
  return parado ? null : <button type="button" className="ib" onClick={alternarPausa} aria-label={pausa ? "Continuar a animação" : "Pausar a animação"}><Icon name={pausa ? "seguir" : "pausa"} size={17}/></button>;
}
