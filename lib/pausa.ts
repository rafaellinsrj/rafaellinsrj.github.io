// Um só estado de pausa para o site: o botão da primeira tela e o do contato param a peça 3D, o planeta e a rede do fundo.
let parada = false;
const ouvintes = new Set<() => void>();
export const pausada = () => parada;
export const alternarPausa = () => { parada = !parada; ouvintes.forEach(f => f()); };
export const ouvirPausa = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f); }; };
