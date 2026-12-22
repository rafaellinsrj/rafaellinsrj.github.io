import {ligacoes, type Rede} from "@/lib/rede";

// Desenho da rede neural sutil aprovada para a Lins (item 7, opção 4). Mesmos valores do painel do cliente.
const COR = '64,150,255', COR2 = '170,210,255';
const facilita = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const saida = (x: number) => 1 - Math.pow(1 - x, 3);
const limita = (x: number) => Math.max(0, Math.min(1, x));

export function desenharRede(cx: CanvasRenderingContext2D, rede: Rede, W: number, H: number, parado: boolean) {
  cx.clearRect(0, 0, W, H);
  cx.lineWidth = 1;
  for (const l of ligacoes(rede.pontos(), rede.DISTANCIA)) {
    const alfa = l.forca * Math.min(rede.vida(l.a), rede.vida(l.b));
    if (alfa < 0.006) continue;
    cx.strokeStyle = `rgba(${COR},${alfa.toFixed(3)})`;
    cx.beginPath(); cx.moveTo(l.a.x, l.a.y); cx.lineTo(l.b.x, l.b.y); cx.stroke();
  }
  cx.globalCompositeOperation = 'lighter';
  if (!parado) {
    const t = rede.tempo();
    for (const p of rede.pulsos()) {
      const q = limita((t - p.t0) / p.dur), e = facilita(q);
      const x = p.a.x + (p.b.x - p.a.x) * e, y = p.a.y + (p.b.y - p.a.y) * e, al = 0.7 * Math.min(1, q * 6, (1 - q) * 6);
      cx.fillStyle = `rgba(${COR},${(0.16 * al).toFixed(3)})`; cx.beginPath(); cx.arc(x, y, 5, 0, 6.283); cx.fill();
      cx.fillStyle = `rgba(${COR2},${(0.95 * al).toFixed(3)})`; cx.beginPath(); cx.arc(x, y, 1.5, 0, 6.283); cx.fill();
    }
    for (const a of rede.aneis()) {
      const q = (t - a.t0) / 1.1;
      cx.strokeStyle = `rgba(${COR2},${(0.35 * (1 - q)).toFixed(3)})`;
      cx.beginPath(); cx.arc(a.x, a.y, 3 + 20 * saida(q), 0, 6.283); cx.stroke();
    }
  }
  for (const n of rede.pontos()) {
    const v = rede.vida(n);
    if (v <= 0) continue;
    cx.fillStyle = `rgba(${COR2},${Math.min(1, 0.5 * v * (1 + n.flash * 1.6)).toFixed(3)})`;
    cx.beginPath(); cx.arc(n.x, n.y, n.r, 0, 6.283); cx.fill();
  }
  cx.globalCompositeOperation = 'source-over';
}
