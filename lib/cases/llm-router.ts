import type {CaseStudy} from "@/lib/case-types";

export const llmRouter: CaseStudy = {
  slug: "llm-router",
  name: "llm-router",
  group: "ferramentas",
  category: "Código aberto · Python, OpenAI, Anthropic, Google e SQLite",
  summary:
    "Um teto de gasto conferido depois da chamada só avisa que o dinheiro já saiu. O llm-router orquestra modelos da OpenAI, da Anthropic e do Google: reserva o custo do pior caso antes de chamar, passa ao próximo modelo quando há falha e entrega a verificação a outro provedor. Um seletor escolhe o modelo de cada tarefa por qualidade medida e preço. Código aberto em Python, com licença MIT e 58 testes aprovados na integração contínua.",
  seo: {
    title: "llm-router: roteador de LLMs em Python",
    description: "Roteador de LLMs de código aberto em Python: reserva o orçamento antes da chamada, verifica com outro provedor e escolhe o modelo por qualidade e custo.",
  },
  role: "Autor · arquitetura e código",
  period: "out/2026",
  stage: "Código aberto",
  stageNote: "Código público no GitHub, com licença MIT.",
  platforms: ["Biblioteca Python 3.11 ou mais recente"],
  gallery: [],

  history: {
    audience:
      "Equipes de engenharia com sistemas que fazem muitas chamadas a modelos de linguagem, de mais de um provedor.",
    problem:
      "Com milhares de chamadas a modelos por dia, um provedor fora do ar interrompe o sistema, e um teto de custo conferido depois da chamada só avisa que o dinheiro já foi gasto. Quando o mesmo provedor escreve e julga um texto, os vieses passam pelos dois lados. O código foi extraído da camada de roteamento de um pipeline de notícias em produção que construí.",
    constraints:
      "Só as partes reutilizáveis foram publicadas, sem prompts, fontes nem regras editoriais do sistema de origem.",
    milestones: [
      {when: "14/10/2026", what: "Primeira versão pública no GitHub, com licença MIT."},
    ],
  },

  responsibility: {
    leadership: [],
    direct: [
      "Construí o pipeline de origem e generalizei a camada de roteamento em uma biblioteca independente.",
      "Escrevi o roteador, o controle de orçamento, o seletor de modelos, o torneio, a auditoria e os adaptadores de OpenAI, Anthropic e Google.",
      "Criei os testes, que rodam sem rede, e a integração contínua.",
    ],
    team: [],
    ai: [],
  },

  architecture: {
    intro:
      "A aplicação faz uma chamada informando a etapa, como extrair, escrever ou verificar. O roteador segue a cadeia de modelos daquela etapa, reserva o custo do pior caso, chama o provedor e registra o custo real. Se há falha, tenta de novo e depois passa ao próximo modelo.",
    diagram: {
      title: "Arquitetura do llm-router",
      tiers: [
        {label: "Entrada", nodes: ["Aplicação"]},
        {label: "Decisão", nodes: ["Router", "Selector", "Gates"]},
        {label: "Controle", nodes: ["BudgetLedger", "PriceTable", "CallAudit"]},
        {label: "Provedores", nodes: ["OpenAI", "Anthropic", "Google", "FakeProvider"]},
        {label: "Armazenamento", nodes: ["SQLite", "Memória"]},
      ],
      links: [
        "O Router recebe a etapa e o conteúdo, e o Selector pode reordenar a cadeia de modelos.",
        "O BudgetLedger reserva o custo do pior caso, calculado com a PriceTable, antes de o provedor ser chamado.",
        "Depois da resposta, o custo real substitui a reserva.",
        "O CallAudit grava os metadados de cada tentativa, sem prompts nem respostas.",
        "Os Gates avaliam o veredito do verificador antes de olhar a nota.",
      ],
    },
    layers: [
      {
        name: "Roteamento",
        content:
          "Cada etapa tem uma cadeia de modelos. Erro do provedor ou JSON inválido leva a nova tentativa, com espera crescente, e depois ao próximo modelo da cadeia.",
      },
      {
        name: "Orçamento",
        content:
          "Teto diário global e por etapa, reservado em transação. Valores em Decimal, arredondados para cima. Cobrança incerta fica reservada até alguém conciliar com a fatura.",
      },
      {
        name: "Verificação",
        content:
          "A etapa de verificação exclui o provedor que escreveu o texto. Se não sobra outro, a chamada falha. Usar o mesmo provedor é opcional, e o resultado sai marcado.",
      },
      {
        name: "Seleção de modelos",
        content:
          "O seletor ordena os modelos por qualidade e engajamento medidos e fica com o mais barato quando a diferença para o melhor é de até 5 pontos. Em 15% das chamadas, testa outro candidato; são 30% enquanto algum tiver menos de 15 amostras.",
      },
      {
        name: "Torneio",
        content:
          "Compara os modelos com as mesmas entradas e a mesma rubrica, fora da produção. Só os aprovados entram na disputa.",
      },
      {
        name: "Qualidade",
        content:
          "58 testes com pytest, sem rede, além de análise com ruff e de uma demonstração que roda sem chaves de API. O núcleo não tem dependências externas.",
      },
    ],
  },

  decisions: [
    {
      title: "Reservar antes de pagar",
      problem:
        "Um teto conferido depois da chamada avisa tarde, e dois processos ao mesmo tempo podem gastar a mesma folga do orçamento.",
      decision:
        "Calcular o pior caso da próxima chamada e reservar esse valor em uma transação antes de chamar o provedor.",
      reason:
        "A chamada que passaria do teto é barrada antes de gerar custo.",
      tradeoff:
        "O pior caso é maior que o custo real, então a reserva segura uma folga até a resposta chegar.",
    },
    {
      title: "Quem escreve não se verifica",
      problem:
        "O provedor que gera o texto tende a deixar passar os próprios erros quando também o julga.",
      decision:
        "Exigir outro provedor na verificação e falhar quando não houver um disponível.",
      reason:
        "A falha aparece na hora, em vez de sair uma verificação sem independência.",
      tradeoff:
        "É preciso manter mais de um provedor configurado.",
      learning:
        "No sistema de origem, a verificação chegou a rodar sem independência sem ninguém perceber, porque a chave de um provedor estava vazia.",
    },
    {
      title: "Regras acima da nota",
      problem:
        "Um verificador pode dar nota alta a um texto que é uma recusa do modelo ou que tem um problema grave apontado por ele mesmo.",
      decision:
        "Rodar checagens em código antes de olhar a nota: veredito inválido, recusa, tema sensível sem fonte primária, fontes em conflito e problema grave.",
      reason:
        "As regras dão o mesmo resultado em toda execução e podem ser testadas sem rede.",
      tradeoff:
        "Regra fixa só pega o que foi previsto, e cada caso novo pede código.",
    },
    {
      title: "Não repetir às cegas uma chamada paga",
      problem:
        "Um erro do provedor não prova que a chamada deixou de ser cobrada.",
      decision:
        "Manter a reserva aberta quando a cobrança é incerta. Se a resposta veio inválida e sem o uso de tokens, parar em vez de tentar de novo.",
      reason:
        "O custo desconhecido fica visível e conta no teto do dia.",
      tradeoff:
        "Alguém precisa conciliar essas reservas com a fatura.",
    },
  ],

  journey: {
    title: "Uma chamada com verificação (exemplo)",
    steps: [
      "A aplicação pede um texto na etapa de escrita.",
      "O roteador escolhe o modelo e reserva o custo do pior caso.",
      "O provedor responde, e o custo real substitui a reserva.",
      "A verificação vai para outro provedor, com nova reserva.",
      "As regras em código avaliam o veredito, e só depois a nota decide se o texto passa.",
    ],
  },

  results: [
    "Código aberto com licença MIT: qualquer pessoa pode ler, rodar e testar.",
    "58 testes aprovados na integração contínua, em Python 3.11, 3.12 e 3.13 (out/2026).",
    "Demonstração de ponta a ponta que roda sem chaves de API.",
  ],
  limits: [
    "Os preços do exemplo são ilustrativos. Para uso real, é preciso montar uma tabela com os preços atuais de cada provedor.",
    "O armazenamento incluído atende processos no mesmo servidor. Para PostgreSQL ou Redis, é preciso implementar a interface.",
    "A detecção de recusas usa padrões de texto em português, inglês e espanhol.",
  ],

  links: [{label: "Ver o código no GitHub", url: "https://github.com/rafaellinsrj/llm-router", kind: "codigo"}],
};
