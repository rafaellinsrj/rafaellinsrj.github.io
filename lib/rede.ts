// Rede neural do fundo (intensidade sutil, aprovada em 18/12; protótipo painel-admin-prototipo/assets/rede.js).
// Só a simulação, sem DOM: pontos que andam devagar, se encontram, ligam e se multiplicam, com semente fixa.
// O desenho no <canvas> fica em componentes/RedeFundo.tsx.

export type Ponto = {
  x: number; y: number; a: number; s: number; w: number; ph: number; vx: number; vy: number; r: number;
  nasc: number; vida: number; morre: number; flash: number; encontro: boolean;
};
export type Pulso = { a: Ponto; b: Ponto; t0: number; dur: number };
export type Anel = { x: number; y: number; t0: number };

// Gerador com semente (mulberry32): o mesmo desenho a cada abertura.
export function sorteio(semente: number): () => number {
  let s = semente | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const alvoDePontos = (largura: number, altura: number) => Math.max(24, Math.round((largura * altura) / 26000));

export function ligacoes(pontos: Ponto[], distancia: number): { a: Ponto; b: Ponto; d: number; forca: number }[] {
  const saida = [];
  for (let i = 0; i < pontos.length; i++) {
    for (let j = i + 1; j < pontos.length; j++) {
      const a = pontos[i]!, b = pontos[j]!;
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d > distancia) continue;
      saida.push({ a, b, d, forca: Math.pow(1 - d / distancia, 1.4) * 0.2 });
    }
  }
  return saida;
}

export function criarRede(largura: number, altura: number, semente: number) {
  const rnd = sorteio(semente);
  let W = largura, H = altura, t = 0, ultimoNascimento = -9;
  let pontos: Ponto[] = [], pulsos: Pulso[] = [], aneis: Anel[] = [];
  const D = 150;

  const novo = (x: number, y: number, encontro: boolean): Ponto => ({
    x, y, a: rnd() * 6.283, s: 0.6 + rnd() * 0.8, w: 0.25 + rnd() * 0.5, ph: rnd() * 6.283, vx: 0, vy: 0, r: 1.1 + rnd() * 1.1,
    nasc: encontro ? t : -rnd() * 40, vida: 25 + rnd() * 40, morre: 0, flash: 0, encontro
  });
  const alvo = () => alvoDePontos(W, H);

  function passo(dt: number) {
    t += dt;
    for (const n of pontos) {
      n.a += Math.sin(t * n.w + n.ph) * 0.55 * dt;
      const tx = Math.cos(n.a) * n.s * 8, ty = Math.sin(n.a) * n.s * 8, k = 1 - Math.exp(-dt * 2.5);
      n.vx += (tx - n.vx) * k; n.vy += (ty - n.vy) * k; n.x += n.vx * dt; n.y += n.vy * dt;
      if (n.x < -30) n.x = W + 30; else if (n.x > W + 30) n.x = -30;
      if (n.y < -30) n.y = H + 30; else if (n.y > H + 30) n.y = -30;
      n.flash *= Math.exp(-dt * 2.6);
      if (!n.morre && t - n.nasc > n.vida && pontos.length > alvo() * 0.95) n.morre = t;
    }
    pontos = pontos.filter(n => !(n.morre && t - n.morre > 2.4));
    if (pontos.length < alvo()) { const n = novo(rnd() * W, rnd() * H, false); n.nasc = t; pontos.push(n); }
    for (let i = 0; i < pontos.length; i++) {
      for (let j = i + 1; j < pontos.length; j++) {
        const a = pontos[i]!, b = pontos[j]!, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d < 20 && t - ultimoNascimento > 1.6 && pontos.length < alvo() * 1.12 && t - a.nasc > 4 && t - b.nasc > 4) {
          ultimoNascimento = t; a.flash = b.flash = 1;
          const f = novo((a.x + b.x) / 2, (a.y + b.y) / 2, true);
          f.a = Math.atan2(dy, dx) + 1.57; f.vx = Math.cos(f.a) * 22; f.vy = Math.sin(f.a) * 22;
          pontos.push(f); aneis.push({ x: f.x, y: f.y, t0: t });
        }
        if (d < D * 0.8 && pulsos.length < 5 && rnd() < 0.004) pulsos.push({ a, b, t0: t, dur: Math.max(0.5, d / 140) });
      }
    }
    pulsos = pulsos.filter(p => t - p.t0 < p.dur && pontos.includes(p.a) && pontos.includes(p.b));
    aneis = aneis.filter(a => t - a.t0 < 1.1);
  }

  // Quanto o ponto já "acendeu" (nasce e some devagar).
  const vida = (n: Ponto) => {
    let v = n.encontro ? 1 : Math.min(1, (t - n.nasc) / 2.2);
    if (n.morre) v *= Math.max(0, 1 - (t - n.morre) / 2.4);
    return Math.max(0, v);
  };

  for (let i = 0; i < alvo(); i++) pontos.push(novo(rnd() * W, rnd() * H, false));
  for (let k = 0; k < 180; k++) passo(1 / 30); // começa já "vivo", sem a cena se montar na frente da pessoa

  return {
    passo,
    vida,
    pontos: () => pontos,
    pulsos: () => pulsos,
    aneis: () => aneis,
    tempo: () => t,
    medir(largura: number, altura: number) { W = largura; H = altura; },
    DISTANCIA: D
  };
}
export type Rede = ReturnType<typeof criarRede>;
