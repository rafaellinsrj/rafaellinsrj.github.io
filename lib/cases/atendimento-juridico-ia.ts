import type {CaseStudy} from "@/lib/case-types";

export const atendimentoJuridicoIa: CaseStudy = {
  slug: "atendimento-juridico-ia",
  name: "IA no atendimento de um escritório de advocacia",
  group: "plataformas",
  category: "Atendimento com IA · RAG, PostgreSQL, pgvector, OpenSearch, n8n, ZapSign e Asaas",
  summary:
    "O cliente do escritório esperava cerca de 6 horas por uma resposta. Defini a arquitetura de um agente de IA no WhatsApp com busca híbrida: OpenSearch para o termo exato e embeddings no pgvector para o sentido. Cada trecho recebe uma nota de relevância e, abaixo do mínimo, a conversa vai para uma pessoa. A IA atendia de 500 a 700 conversas por dia, e o tempo de resposta caiu para cerca de 20 minutos.",
  seo: {
    title: "IA com RAG em escritório de advocacia",
    description: "IA com RAG no WhatsApp de um escritório de advocacia: 500 a 700 conversas por dia e resposta de cerca de 6 horas para 20 minutos.",
  },
  role: "CTO · desenvolvimento e liderança técnica da plataforma, do agente de IA com RAG e das integrações",
  organization: "Escritório de advocacia M.A.",
  period: "jan/2021 a nov/2024",
  stage: "Em produção",
  stageNote: "Em produção durante o período em que fui CTO.",
  platforms: ["WhatsApp", "Painel"],
  gallery: [],

  history: {
    audience:
      "Clientes do escritório, que falavam com ele pelo WhatsApp, e as equipes que respondiam a eles, entre elas os advogados.",
    problem:
      "Os clientes esperavam cerca de 6 horas por uma resposta, e os advogados levavam cerca de 20 minutos para consultar os tribunais. O acompanhamento dos processos dependia de um fornecedor externo. No mesmo período, a base cresceu de cerca de 400 para 15 mil clientes.",
    constraints:
      "Dados sensíveis tratados conforme a LGPD, com acesso restrito e consentimento em contrato.",
    milestones: [
      {when: "Primeira versão", what: "Busca nos documentos com PostgreSQL e pgvector."},
      {when: "Evolução", what: "Busca textual no OpenSearch, com o pgvector mantido na busca por similaridade."},
    ],
  },

  responsibility: {
    leadership: [
      "Respondi pela tecnologia do escritório como CTO, de janeiro de 2021 a novembro de 2024.",
      "Defini a arquitetura, os padrões e as prioridades técnicas da plataforma.",
      "Substituí o fornecedor de acompanhamento processual por integração própria com os tribunais.",
      "Estabeleci as regras da IA: responder só com base nos documentos, passar para um atendente quando falta base e proteger dados sensíveis.",
    ],
    direct: [
      "Desenvolvi a plataforma de atendimento, com filas por setor, triagem com IA e respostas apoiadas em documentos.",
      "Trabalhei na integração com os tribunais, nos contratos com assinatura eletrônica, na cobrança com conciliação, na agenda dos advogados e no resumo de andamentos em linguagem simples.",
    ],
    team: [],
    ai: [],
  },

  architecture: {
    intro:
      "As conversas chegam pelo WhatsApp a uma plataforma com vários atendentes e filas por setor. O agente de IA mascara os dados sensíveis, busca nos documentos e só responde quando o que encontrou atinge a nota mínima de relevância. Sem essa base, a conversa vai para uma pessoa. As consultas aos tribunais são assíncronas, passam por adaptadores próprios e chegam ao painel.",
    diagram: {
      title: "Arquitetura do atendimento com IA",
      tiers: [
        {label: "Canal", nodes: ["Cliente no WhatsApp"]},
        {label: "Atendimento", nodes: ["Vários atendentes", "Filas por setor"]},
        {label: "Privacidade", nodes: ["Máscara de dados sensíveis (LGPD)"]},
        {label: "Agente de IA com RAG", nodes: ["Busca textual: OpenSearch", "Busca por similaridade: PostgreSQL com pgvector"]},
        {label: "Controle", nodes: ["Nota mínima de relevância"]},
      ],
      outcomes: [
        {when: "Atinge a nota", node: "Resposta com base nos documentos", tone: "ok"},
        {when: "Não atinge", node: "Transferência para uma pessoa", tone: "person"},
      ],
      side: {
        label: "Integrações",
        nodes: [
          {name: "Tribunais", note: "Filas, novas tentativas e descarte de duplicados"},
          {name: "ZapSign"},
          {name: "Asaas"},
          {name: "n8n"},
        ],
      },
      links: [
        "O cliente escreve no WhatsApp e a conversa entra na plataforma de atendimento.",
        "Os dados sensíveis são mascarados antes de qualquer envio ao modelo de linguagem.",
        "A busca híbrida combina o OpenSearch, por palavra-chave, com o pgvector, por embeddings.",
        "Quando nenhum documento atinge a nota mínima, a conversa passa para uma pessoa.",
        "Os adaptadores falam com os tribunais. As consultas entram em fila, a sincronização é assíncrona e o resultado aparece no painel.",
      ],
    },
    layers: [
      {
        name: "Atendimento",
        content:
          "Plataforma de WhatsApp em que vários atendentes trabalham ao mesmo tempo, com triagem por IA e conversas separadas em filas por setor.",
      },
      {
        name: "Agente de IA com RAG",
        content:
          "Antes de responder, o agente procura nos documentos. A busca é híbrida: a palavra-chave encontra o termo exato, e os embeddings encontram trechos de mesmo sentido escritos com outras palavras. Começou no PostgreSQL com pgvector. Depois, a busca textual passou para o OpenSearch, e o pgvector continuou na busca por similaridade. O PostgreSQL é a fonte única dos dados.",
      },
      {
        name: "Controle da resposta",
        content:
          "A resposta usa só os documentos encontrados. Cada trecho recebe uma nota de relevância e, abaixo do mínimo, a conversa é transferida para uma pessoa.",
      },
      {
        name: "Privacidade",
        content:
          "Dados sensíveis são mascarados antes de ir para o modelo de linguagem. O acesso é restrito, e o consentimento do cliente consta em contrato (LGPD).",
      },
      {
        name: "Integração com os tribunais",
        content:
          "Adaptadores com o mesmo contrato interno e um modelo de dados comum. Sincronização assíncrona com filas, novas tentativas, idempotência, descarte de duplicados, limite de chamadas e circuit breaker.",
      },
      {
        name: "Contratos, cobrança e rotina",
        content:
          "Contratos com assinatura eletrônica, cobrança com conciliação automática, agenda dos advogados e resumo dos andamentos em linguagem simples. A plataforma se integra à ZapSign, ao Asaas e ao n8n.",
      },
    ],
  },

  decisions: [
    {
      title: "Sem documento, a IA não responde",
      problem:
        "Um modelo de linguagem pode escrever uma resposta convincente e errada. Em assunto jurídico, isso prejudica o cliente.",
      decision:
        "Responder só com base nos documentos encontrados, exigir uma nota mínima de relevância e transferir a conversa para uma pessoa quando falta base.",
      reason:
        "O cliente recebe uma resposta apoiada em documento ou fala com alguém da equipe.",
      tradeoff:
        "Parte das conversas continua com pessoas. A nota mínima também exige ajuste: se for alta demais, transfere o que a IA saberia responder; se for baixa demais, aceita base fraca.",
    },
    {
      title: "Busca por palavra-chave e por sentido",
      problem:
        "O cliente raramente usa as mesmas palavras do documento, e a busca só por sentido pode perder um termo exato, como o nome de um procedimento.",
      decision:
        "Combinar busca por palavra-chave e por embeddings. A primeira versão usou PostgreSQL com pgvector. Na evolução, a busca textual foi para o OpenSearch, e a busca por similaridade continuou no pgvector.",
      reason:
        "Uma busca cobre a falha da outra. Começar pelo banco já em uso deixou a primeira versão simples, e o OpenSearch é um motor feito para busca textual, com mais recursos de relevância e de análise do texto.",
      tradeoff:
        "Com o OpenSearch, há mais um serviço para operar e um índice para manter em dia com o PostgreSQL, além de dois resultados para combinar.",
    },
    {
      title: "Dados sensíveis mascarados antes do modelo",
      problem:
        "Conversas com um escritório de advocacia trazem dados pessoais e informações sensíveis.",
      decision:
        "Mascarar esses dados antes de enviar o texto ao modelo de linguagem.",
      reason:
        "O modelo recebe o necessário para entender a pergunta, e a exposição de dados pessoais diminui, como pede a LGPD.",
      tradeoff:
        "O atendimento ganha uma etapa que precisa funcionar em toda mensagem, e o modelo responde sem ver o que foi mascarado.",
    },
    {
      title: "Integração própria no lugar do fornecedor",
      problem:
        "O acompanhamento processual dependia de um fornecedor externo, e o advogado levava cerca de 20 minutos para consultar os tribunais.",
      decision:
        "Substituir o fornecedor por integração própria com os tribunais e mostrar o resultado no painel da plataforma.",
      reason:
        "A consulta passa a fazer parte do sistema que a equipe já usa, e o escritório controla como ela funciona.",
      tradeoff:
        "A manutenção fica com a equipe de tecnologia: quando um tribunal muda, o adaptador precisa mudar.",
    },
    {
      title: "Um contrato interno para todos os tribunais",
      problem:
        "Cada tribunal expõe os dados de um jeito, e qualquer um deles pode demorar, falhar ou devolver a mesma informação duas vezes.",
      decision:
        "Criar adaptadores com contrato interno único e modelo de dados comum. A sincronização é assíncrona, em filas, com novas tentativas, idempotência, limite de chamadas e circuit breaker.",
      reason:
        "O resto da plataforma lê sempre o mesmo formato, e a falha de um tribunal não derruba a consulta aos outros.",
      tradeoff:
        "São mais componentes para operar, e o dado do painel é o da última sincronização.",
    },
  ],

  journey: {
    title: "Uma pergunta no WhatsApp (exemplo com dados sintéticos)",
    steps: [
      "Uma cliente pergunta no WhatsApp quais documentos precisa enviar.",
      "Os dados sensíveis da mensagem são mascarados.",
      "O agente busca nos documentos por palavra-chave e por sentido.",
      "Se um trecho atinge a nota mínima, a IA responde com base nele.",
      "Se nenhum atinge, a conversa vai para uma pessoa da equipe.",
    ],
  },

  results: [
    "A IA atendia de 500 a 700 conversas por dia, e o tempo de resposta caiu de cerca de 6 horas para 20 minutos.",
    "A consulta aos tribunais passou de cerca de 20 minutos para cerca de 30 segundos no painel.",
    "A base cresceu de cerca de 400 para 15 mil clientes entre jan/2021 e nov/2024.",
  ],
  limits: [
    "Os tempos e o tamanho da base são aproximados.",
    "Por confidencialidade, o caso não traz telas nem documentos.",
  ],

  links: [],
};
