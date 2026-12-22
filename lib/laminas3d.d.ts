export type Peca = {desenhar(t: number, mx?: number, my?: number): void; reduzir(): void; readonly escala: number};
export function criarPeca(cv: HTMLCanvasElement, opcoes?: {maxDpr?: number}): Peca | null;
