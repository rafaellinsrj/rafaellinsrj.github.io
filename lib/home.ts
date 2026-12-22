// Textos e números da página inicial. O layout fica em app/page.tsx e app/estilo.css.
export const hero = {
  title: "Engenheiro de IA. Arquitetura de agentes, busca híbrida e orquestração de\u00a0modelos.",
  lead: "Liderança de tecnologia desde 2014, como CTO e fundador. Autor do llm-router, roteador de modelos de código aberto.",
};

// Números e linha escolhidos pelo Rafael em 22/12/2026. A contagem de projetos vem da lista de casos; a de tecnologias, da linha abaixo.
export const iaNuvem = ["RAG", "LLM", "MCP", "embeddings", "fine-tuning", "bancos vetoriais", "busca semântica", "prompts", "multiagentes", "AWS"];
export const stats = (projetos: number): {value: string; label: string}[] => [
  {value: "12+\u00a0anos", label: "liderando tecnologia"},
  {value: String(projetos), label: "projetos no portfólio"},
  {value: String(iaNuvem.length), label: "tecnologias de IA e nuvem dominadas"},
  {value: "27", label: "agentes de IA em uso na Lins Partners"},
];

export const now = [
  {tag: "Empresa principal", name: "Lins Partners", href: "/experiencia/", text: "Fundador. Arquitetura de IA e software sob medida. Montei uma estrutura de 27 agentes, com aprovação humana nas ações de risco."},
  {tag: "Produto próprio", name: "Hyre", href: "/projetos/hyre/", text: "SaaS de página na bio, DMs automáticas e planejador de posts. Dados isolados por cliente no PostgreSQL e envio protegido contra duplicação."},
  {tag: "Cliente", name: "Escolhi Brasil", href: "/projetos/escolhi-brasil/", text: "CTO pela Lins Partners. PostgreSQL com acesso isolado por estado e por cidade, três servidores e publicação só por esteira."},
];

// Especialidade técnica: 6 cartões e a linha de termos. O primeiro não tem caso porque o Jev não está em nenhum caso do site.
export const especialidades: {title: string; text: string; caso?: {name: string; href: string}}[] = [
  {title: "Orquestração de modelos", text: "OpenAI, Anthropic, Google e Jev, da TypeSafe AI. O modelo de decisão classifica e pontua, e os modelos generativos escrevem e verificam."},
  {title: "Roteamento e custo", text: "Reserva do pior caso antes de cada chamada, troca de modelo quando há falha e escolha por qualidade medida e preço.", caso: {name: "llm-router", href: "/projetos/llm-router/"}},
  {title: "Busca híbrida e RAG", text: "Embeddings no pgvector e busca textual no OpenSearch. Abaixo da nota mínima de relevância, a conversa vai para uma pessoa.", caso: {name: "Escritório de advocacia M.A.", href: "/projetos/atendimento-juridico-ia/"}},
  {title: "Sistemas multiagente", text: "27 agentes com papel, lista fechada de ferramentas e limite de passos. O grafo de conhecimento chega a eles por MCP.", caso: {name: "Lins Partners", href: "/projetos/equipe-27-agentes/"}},
  {title: "Avaliação de modelos", text: "Torneio com as mesmas entradas e a mesma rubrica. Recusa e fontes em conflito reprovam a resposta antes da nota.", caso: {name: "llm-router", href: "/projetos/llm-router/"}},
  {title: "Proteção de dados", text: "Dados sensíveis mascarados antes do modelo, acesso restrito e consentimento em contrato, conforme a LGPD.", caso: {name: "Escritório de advocacia M.A.", href: "/projetos/atendimento-juridico-ia/"}},
];
export const termos = ["Fine-tuning", "Embeddings", "Evals", "MCP", "Grafo de conhecimento", "Guardrails", "Human-in-the-loop"];

export const timeline: {name: string; period: string; text: string; current?: boolean}[] = [
  {name: "Lins Capital Group · Lins Partners", period: "jun 2026 – hoje", text: "Fundador e Engenheiro de IA. Montei uma estrutura de 27 agentes, escrevi o llm-router e respondo pela arquitetura da Hyre e do Escolhi Brasil.", current: true},
  {name: "Swiss Private", period: "dez 2024 – dez 2025", text: "CTO em São Paulo. Arquitetura em Go, eventos em Kafka, ledger de partidas dobradas em PostgreSQL, Kubernetes e OpenTelemetry."},
  {name: "Escritório de advocacia M.A.", period: "jan 2021 – nov 2024", text: "CTO. Plataforma de atendimento com IA, busca híbrida e integração própria com os tribunais, enquanto a base passou de cerca de 400 para 15 mil clientes."},
  {name: "Rio Tech", period: "jan 2014 – dez 2017", text: "CTO. Plataforma de segurança pública com geolocalização em tempo real, PostGIS, WebSocket e visão computacional com OpenCV."},
];

// Liderança: texto do Rafael, 22/12/2026.
export const lideranca = {
  abre: "Dirijo tecnologia desde 2014. No escritório de advocacia M.A., montei e liderei o time de desenvolvimento enquanto a base crescia de cerca de 400 para 15\u00a0mil clientes.",
  itens: [
    ["Pessoas", "Contratei, avaliei e formei desenvolvedores juniores até a autonomia de entrega."],
    ["Ritmo", "Alinhamento com o time às segundas e fechamento às sextas."],
    ["Sócios", "Prioridades e resultados em reuniões quinzenais e mensais."],
    ["Orçamento", "Responsável por um valor mensal de seis dígitos em tecnologia."],
    ["Decisão", "Troquei um fornecedor de acompanhamento processual por integração própria com os tribunais."],
  ],
};
