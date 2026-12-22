import type {CaseStudy} from "@/lib/case-types";

export const equipe27Agentes: CaseStudy = {
  slug: "equipe-27-agentes",
  name: "Equipe de 27 agentes de IA",
  group: "ferramentas",
  category: "Engenharia de agentes · Claude Code, MCP e grafo de conhecimento",
  summary:
    "Um agente generalista escreve o código, revisa o próprio trabalho e trabalha com todas as ferramentas abertas. Montei uma estrutura de 27 agentes no Claude Code, cada um com papel, lista fechada de ferramentas e limite de passos. Um coordenador distribui as tarefas, e o grafo de conhecimento chega aos agentes por MCP. Publicar, apagar ou gastar depende da aprovação de uma pessoa, e um script confere cada definição antes da instalação.",
  seo: {
    title: "Equipe de 27 agentes de IA",
    description: "Como montei uma estrutura de 27 agentes de IA no Claude Code, com papéis, ferramentas e limites, aprovação humana e servidor MCP com grafo.",
  },
  role: "Fundador e Engenheiro de IA · desenho da estrutura, regras, ferramentas e limites dos agentes",
  organization: "Lins Partners",
  stage: "Em produção",
  stageNote: "Uso interno na Lins Partners, sem acesso público.",
  platforms: ["Claude Code", "Servidor MCP"],
  gallery: [],

  history: {
    audience:
      "A própria Lins Partners, nas áreas de coordenação, tecnologia, agência e corporativo.",
    problem:
      "Um único agente generalista acumula funções que uma empresa separa: quem escreve o código também o revisa, e todas as ferramentas ficam abertas o tempo todo. Também se perde contexto entre uma conversa e outra, e decisões já tomadas voltam a ser discutidas.",
    constraints:
      "Nenhuma publicação, exclusão ou gasto sem aprovação humana, e nenhuma senha ou chave nos arquivos dos agentes.",
    milestones: [],
  },

  responsibility: {
    leadership: [
      "Defini a divisão em 27 papéis, com um coordenador que distribui o trabalho e confere as entregas.",
      "Decidi quais ações param e esperam a aprovação de uma pessoa.",
      "Estabeleci as regras comuns: consultar o que já se sabe antes de agir, declarar suposições e entregar com evidência.",
    ],
    direct: [
      "Montei a estrutura no Claude Code, com papel, regras, ferramentas e limites para cada agente.",
      "Coloquei em uso um servidor MCP, que dá aos agentes acesso ao grafo de conhecimento dos projetos.",
    ],
    team: [],
    ai: [],
  },

  architecture: {
    intro:
      "Um coordenador recebe o pedido e escolhe o agente. Cada agente é um arquivo versionado que define o papel, as ferramentas permitidas, o modelo e o limite de passos. Para saber o que já foi decidido, os agentes consultam o grafo de conhecimento por um servidor MCP.",
    diagram: {
      title: "Estrutura dos 27 agentes",
      tiers: [
        {label: "Decisão", nodes: ["Aprovação humana"]},
        {label: "Coordenação", nodes: ["Coordenador"]},
        {label: "Agentes", nodes: ["Gabinete", "Tecnologia", "Agência", "Corporativo"]},
        {label: "Cada agente", nodes: ["Papel", "Regras", "Ferramentas", "Limites"]},
        {label: "Conhecimento", nodes: ["Servidor MCP", "Grafo dos projetos", "Memória por agente"]},
      ],
      links: [
        "O pedido chega ao coordenador, que escolhe o agente pelo papel.",
        "Os agentes devolvem o trabalho ao coordenador e não acionam uns aos outros.",
        "O servidor MCP responde às consultas dos agentes com o que está no grafo.",
        "Ações de risco param até a aprovação de uma pessoa.",
      ],
    },
    layers: [
      {
        name: "Definição dos agentes",
        content:
          "Um arquivo por agente, com papel, entradas obrigatórias, o que ele não faz, lista fechada de ferramentas, modelo e limite de passos. Os arquivos partem de um molde comum e ficam em controle de versão.",
      },
      {
        name: "Coordenação",
        content:
          "Só o coordenador distribui tarefas. Quando falta informação ou acesso, o agente para aquela parte e devolve a dúvida.",
      },
      {
        name: "Conhecimento",
        content:
          "Servidor MCP, que roda localmente sobre o Graphify, de código aberto. O grafo liga projetos, regras e decisões, e cada resposta indica o arquivo de origem para conferência.",
      },
      {
        name: "Aprovação humana",
        content:
          "Publicação, exclusão, gasto e mudança de permissão dependem da aprovação de uma pessoa.",
      },
      {
        name: "Revisão",
        content:
          "Código passa por um agente revisor e por um agente de testes, separados de quem escreveu.",
      },
      {
        name: "Instalação",
        content:
          "Um script confere a definição de todos os agentes antes de instalar. Se faltar um campo obrigatório ou houver um campo desconhecido, nada é instalado.",
      },
    ],
  },

  decisions: [
    {
      title: "Ferramentas em lista fechada",
      problem:
        "No Claude Code, um agente sem lista de ferramentas herda todas, inclusive terminal e edição de arquivos.",
      decision:
        "Declarar em cada agente as ferramentas que o papel exige.",
      reason:
        "O limite fica na configuração do agente. Um papel que só escreve textos, por exemplo, não recebe acesso ao terminal.",
      tradeoff:
        "Quando a tarefa pede algo fora da lista, o agente para e a permissão precisa ser revista.",
    },
    {
      title: "Um coordenador distribui o trabalho",
      problem:
        "Se cada agente pudesse acionar outros, ficaria difícil saber quem pediu o quê e onde uma tarefa parou.",
      decision:
        "Retirar dos agentes a permissão de acionar outros. O coordenador distribui, recebe e confere.",
      reason:
        "Cada tarefa tem um responsável e um caminho único de volta.",
      tradeoff:
        "O coordenador concentra o fluxo e pode virar gargalo.",
    },
    {
      title: "Grafo antes dos arquivos",
      problem:
        "Abrir arquivo por arquivo a cada tarefa consome contexto do modelo e pode deixar de fora uma decisão registrada em outro lugar.",
      decision:
        "Consultar primeiro o grafo de conhecimento, pelo servidor MCP, e abrir o arquivo só para confirmar a origem.",
      reason:
        "A consulta traz as ligações entre projetos, regras e decisões com menos texto para o modelo ler.",
      tradeoff:
        "O grafo precisa ser atualizado a cada mudança. Desatualizado, ele leva o agente a uma informação antiga.",
    },
    {
      title: "Uma pessoa aprova o que tem risco",
      problem:
        "Um agente pode errar, e publicar, apagar ou gastar nem sempre tem volta.",
      decision:
        "O agente prepara a ação, mostra o que vai fazer e espera a aprovação de uma pessoa.",
      reason:
        "A decisão fica com quem responde por ela.",
      tradeoff:
        "O trabalho espera quando a pessoa não está disponível.",
    },
  ],

  journey: {
    title: "O caminho de um pedido (exemplo)",
    steps: [
      "Chega o pedido de uma correção em uma tela.",
      "O coordenador escolhe o agente de frontend e passa o critério de aceite.",
      "O agente consulta o grafo, confirma nos arquivos e faz a mudança.",
      "Outro agente revisa o código, e um terceiro testa.",
      "A publicação espera a aprovação de uma pessoa.",
      "Depois de publicada, a mudança entra no grafo.",
    ],
  },

  results: [
    "Estrutura de 27 agentes em quatro áreas, cada um com papel, regras, ferramentas e limites próprios.",
    "Definições em controle de versão, conferidas por script antes de cada instalação.",
    "Conhecimento dos projetos reunido em grafo e consultado pelos agentes por um servidor MCP.",
  ],
  limits: [
    "Os agentes erram. Revisão, testes e aprovação humana reduzem o risco, mas não o eliminam.",
    "O código da estrutura é privado.",
  ],

  links: [],
};
