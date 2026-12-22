// Layout v2 (aprovado em 11/11/2026): tipo, situação, ano e frase curta de cada projeto,
// a ordem de apresentação e os números da página inicial.

export type Kind = "cto" | "proprio" | "cliente" | "site" | "ferramenta" | "historico";
export type Tone = "ok" | "warn" | "dim" | "blue";

export const kinds: {id: Kind; label: string}[] = [
  {id: "cto", label: "Como CTO"},
  {id: "proprio", label: "Produtos próprios"},
  {id: "cliente", label: "Clientes"},
  {id: "site", label: "Sites"},
  {id: "ferramenta", label: "Ferramentas e pesquisa"},
  {id: "historico", label: "Histórico"},
];

// `ai`: o próprio caso descreve IA construída ou usada no projeto (filtro "IA e agentes"). `org`: organização, quando o nome do caso não diz.
type Info = {kind: Kind; ai?: true; org?: string; status: string; tone: Tone; year: string; short: string; recorte?: string}; // recorte: posição da tela no cartão, quando o texto dela começa à esquerda

export const info: Record<string, Info> = {
  "atendimento-juridico-ia": {kind: "cto", ai: true, org: "Escritório de advocacia M.A.", status: "Usado em produção", tone: "dim", year: "2021 a 2024", short: "Busca híbrida com embeddings no WhatsApp. Sem documento relevante, a conversa ia para uma pessoa."},
  "equipe-27-agentes": {kind: "ferramenta", ai: true, status: "Em uso", tone: "ok", year: "2026", short: "Estrutura multiagente com permissões por papel, grafo de conhecimento por MCP e aprovação humana."},
  "llm-router": {kind: "ferramenta", ai: true, status: "Código aberto", tone: "blue", year: "2026", short: "Orquestra OpenAI, Anthropic e Google: reserva o custo antes da chamada e verifica com outro provedor."},
  "hyre": {kind: "proprio", status: "No ar", tone: "ok", year: "2026", short: "SaaS de DMs automáticas e posts agendados, com filas, idempotência e dados isolados por cliente."},
  "escolhi-brasil": {kind: "cliente", status: "No ar", tone: "ok", year: "2026", short: "Guia de cidades com PostgreSQL isolado por estado e município, e esteira com backup e volta automática."},
  "certame": {kind: "cto", status: "Encerrado", tone: "dim", year: "2026", short: "Campanhas com prêmios ligadas a causas, com regra e sorteio conferíveis por qualquer pessoa."},
  "vero-markets": {kind: "cto", status: "Pausado", tone: "warn", year: "2026", short: "Mercados de previsão com livro de ofertas próprio, casamento em fila e motor paralelo em Go."},
  "lmm": {kind: "cto", status: "Encerrado", tone: "dim", year: "2026", short: "Robô formador de mercado multi-conta para a Vero Markets, com controle de risco."},
  "lins-up-now": {kind: "proprio", status: "Simulação", tone: "blue", year: "2026", short: "Sistema quantitativo que detecta sinais e executa ordens simuladas sobre o bitcoin."},
  "lins-payments": {kind: "proprio", status: "Site no ar", tone: "ok", year: "2026", short: "Site de apresentação de um gateway de pagamentos para empresas."},
  "zappop": {kind: "cliente", status: "Versão local", tone: "blue", year: "2026", short: "Implantação de uma plataforma de atendimento multiusuário pelo WhatsApp."},
  "presto-pdf": {kind: "ferramenta", status: "Versão local", tone: "blue", year: "2026", short: "Dez ferramentas de PDF que processam os arquivos no próprio navegador."},
  "devkit": {kind: "ferramenta", status: "Versão local", tone: "blue", year: "2026", short: "Sete utilitários para desenvolvedores, como JSON, CSV e JWT, sem envio de dados."},
  "fivex": {kind: "ferramenta", ai: true, status: "Acadêmico", tone: "dim", year: "2026", short: "Estudo de caso em equipe sobre arquiteturas de agentes inteligentes (Unifeso)."},
  "arlene": {kind: "site", status: "Fora do ar", tone: "dim", year: "2026", short: "Site de uma psicanalista com serviços, etapas do atendimento e agendamento."},
  "autistasocial": {kind: "site", status: "No ar", tone: "ok", year: "2026", short: "Landing page de uma comunidade que avalia profissionais e clínicas do autismo.", recorte: "25% 0"},
  "cgm": {kind: "site", status: "No ar", tone: "ok", year: "2026", short: "Site de uma marcenaria de shopping centers, com portfólio de obras."},
  "sitefacil": {kind: "site", status: "No ar", tone: "ok", year: "2026", short: "Oferta de criação de sites com portfólio, modelos e formulário de briefing."},
  "caio": {kind: "site", status: "Versão local", tone: "blue", year: "2026", short: "Site de advocacia criminal e cível com páginas por área de atuação.", recorte: "30% 0"},
  "viamanzoni": {kind: "site", status: "Versão local", tone: "blue", year: "2026", short: "Site de aluguel de roupas de luxo com coleções feminina e masculina."},
  "190-seguranca-publica": {kind: "historico", status: "Histórico", tone: "dim", year: "2014", short: "Plataforma de segurança pública ligando cidadão, centro de comando e equipes em campo."},
  "easyspa": {kind: "historico", status: "Histórico", tone: "dim", year: "2015", short: "App que ligava clientes a profissionais de beleza por localização e agenda."},
};

// Capas de casos sem tela de produto: usadas no cartão de Projetos e no topo do caso (o Início mostra o diagrama).
// `celular` é outra composição, com texto maior, para telas de até 820 px.
export type Capa = {src: string; larguras: number[]; width: number; height: number; celular?: {larguras: number[]; width: number; height: number}; foto?: true; alt: string; caption: string};
const pasta = "/images/cases/";
const sistema = {larguras: [1000, 1600, 2400], width: 2400, height: 1500, celular: {larguras: [780, 1320], width: 1320, height: 916}};
export const capas: Record<string, Capa> = {
  // Foto de Vlada Karpovich, licença do Pexels: https://www.pexels.com/photo/gray-haired-man-signing-the-papers-7433919/
  // Ilustrativa: não apresentar as pessoas como a equipe do escritório.
  "atendimento-juridico-ia": {src: pasta + "atendimento-juridico-ia/reuniao-", larguras: [640, 1000, 1600], width: 1600, height: 1000, foto: true,
    alt: "Equipe em reunião com documentos em um escritório.", caption: "Foto ilustrativa de Vlada Karpovich, do Pexels. O caso é confidencial e não mostra telas."},
  "equipe-27-agentes": {src: pasta + "equipe-27-agentes/capa-", ...sistema,
    alt: "Rede de agentes de IA: o coordenador ligado aos demais papéis, entre eles Backend, Segurança, QA e Release.", caption: "Desenho feito a partir dos papéis e das ligações reais da estrutura."},
  "llm-router": {src: pasta + "llm-router/capa-", ...sistema,
    alt: "Demonstração do llm-router no terminal, com provedor simulado: a síntese e a verificação usam provedores diferentes, e o registro mostra o custo gasto e o reservado.", caption: "Saída do exemplo do projeto, com provedor simulado e preços ilustrativos."},
};

// Página Projetos, na ordem de apresentação: os principais, os demais e, no fim, sites pequenos e o que só tem versão local.
export type Section = {id: string; title: string; slugs: string[]};
export const sections: Section[] = [
  {id: "principais", title: "Projetos principais", slugs: ["atendimento-juridico-ia", "equipe-27-agentes", "hyre", "escolhi-brasil", "certame", "llm-router"]},
  {id: "mais", title: "Mais projetos", slugs: ["vero-markets", "lmm", "lins-up-now", "fivex", "190-seguranca-publica", "easyspa"]},
  {id: "outros", title: "Outros trabalhos", slugs: ["zappop", "lins-payments", "presto-pdf", "devkit", "arlene", "autistasocial", "cgm", "sitefacil", "caio", "viamanzoni"]},
];
export const order = sections.flatMap(s => s.slugs);
export const featured = ["atendimento-juridico-ia", "equipe-27-agentes", "hyre", "escolhi-brasil"];

export const kindLabel = (k: Kind) => kinds.find(x => x.id === k)!.label;
export const singular: Record<Kind, string> = {cto: "CTO", proprio: "Produto próprio", cliente: "Cliente", site: "Site", ferramenta: "Ferramenta", historico: "Histórico"};
