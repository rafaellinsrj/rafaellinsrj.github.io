// Único lugar dos links de redes e contato do portfólio (Rafael, 29/11/2026: "Rafaellinsai então em todas";
// tabela 3.0.1 de lins-agentes/docs/posicionamento/POSICIONAMENTO-RAFAEL-2026-11-29.md).
// Regra: o link fica na URL `atual` até a Marina confirmar que aquela rede foi trocada e conferida em aba anônima
// (link para perfil inexistente quebra). Confirmado: mude só `trocado` para true na rede.
// `exibir`: botões do contato (LinkedIn, GitHub e WhatsApp). `rodape`: ícones do rodapé (Rafael, 22/12/2026). Perfis abertos sem login
// em 22/12/2026; o LinkedIn mostra a tela de cadastro a visitante, o que é normal nele, e entra em primeiro lugar.

// Mensagem pré-preenchida que diz a origem do contato (pedido da Elaine, LINS-003 e LINS-004; o site é só em português).
export const fraseContato = "Vagas, projetos ou uma conversa sobre\u00a0IA.";
export const mensagemContato = "Olá, Rafael! Vi seu portfólio e quero conversar sobre uma vaga ou um projeto.";
export const assuntoEmail = "Vaga ou projeto: contato pelo portfólio";
// Links externos: sempre em nova aba e com rel seguro (LINS-002). mailto não usa: abre o aplicativo de e-mail, não uma aba.
export const externalLink = {target: "_blank", rel: "noopener noreferrer"} as const;

export type Rede = {id: string; label: string; icon: "linkedin" | "github" | "message" | "instagram" | "youtube" | "tiktok" | "threads" | "x" | "facebook"; atual: string; novo?: string; trocado: boolean; exibir: boolean; rodape: boolean};

export const redes: Rede[] = [
  {id: "youtube", label: "YouTube", icon: "youtube", atual: "https://www.youtube.com/@rafaellinscto", novo: "https://www.youtube.com/@rafaellinsai", trocado: true, exibir: false, rodape: true},
  {id: "x", label: "X", icon: "x", atual: "https://x.com/rafaellinscto", novo: "https://x.com/rafaellinsai", trocado: true, exibir: false, rodape: true},
  {id: "instagram", label: "Instagram", icon: "instagram", atual: "https://www.instagram.com/rafaellinscto/", novo: "https://www.instagram.com/rafaellinsai/", trocado: true, exibir: false, rodape: true},
  {id: "threads", label: "Threads", icon: "threads", atual: "https://www.threads.com/@rafaellinscto", novo: "https://www.threads.com/@rafaellinsai", trocado: true, exibir: false, rodape: true},
  // LinkedIn: trocado de /in/rlins para /in/rafaellinsai (confirmado na conferência da Marina, 09/12/2026).
  {id: "linkedin", label: "LinkedIn", icon: "linkedin", atual: "https://www.linkedin.com/in/rlins/", novo: "https://www.linkedin.com/in/rafaellinsai/", trocado: true, exibir: true, rodape: true},
  {id: "github", label: "GitHub", icon: "github", atual: "https://github.com/rafaellinsrj", trocado: false, exibir: true, rodape: true},
  {id: "whatsapp", label: "WhatsApp", icon: "message", atual: "https://wa.me/5521976688686?text=" + encodeURIComponent(mensagemContato), trocado: false, exibir: true, rodape: false},
  {id: "tiktok", label: "TikTok", icon: "tiktok", atual: "https://www.tiktok.com/@rafaellinsai", trocado: false, exibir: false, rodape: true},
  {id: "facebook", label: "Facebook", icon: "facebook", atual: "https://www.facebook.com/rafaellinsai", trocado: false, exibir: false, rodape: true},
];

export const redeUrl = (r: Rede) => (r.trocado && r.novo ? r.novo : r.atual);
export const redesExibidas = redes.filter(r => r.exibir);
export const redesRodape = ["linkedin", "github", "instagram", "youtube", "tiktok", "threads", "x", "facebook"].map(id => redes.find(r => r.id === id)!).filter(r => r.rodape);
export const email = "rafael.lins@linspartners.com";
// encodeURIComponent codifica o espaço como %20, que é o certo em mailto (o "+" apareceria literal no assunto).
export const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(assuntoEmail)}&body=${encodeURIComponent(mensagemContato)}`;
