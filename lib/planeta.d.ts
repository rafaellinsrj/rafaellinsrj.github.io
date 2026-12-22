export type Planeta = {carregar(): Promise<void>; desenhar(t: number, topo: number, raio: number, caixa: [number, number, number, number], parado?: boolean): void; reduzir(): void; readonly escala: number};
export function criarPlaneta(cv: HTMLCanvasElement, opcoes?: {maxDpr?: number; leve?: boolean; base?: string}): Planeta | null;
