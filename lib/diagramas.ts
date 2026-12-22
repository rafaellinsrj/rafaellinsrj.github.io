// Textos dos dois desenhos do Início e dos casos (Rafael, 22/12/2026: "Opção 1 para todos"). Tudo vem dos casos em lib/cases/.
export const atendimento = {
  titulo: "IA que atende no WhatsApp com base em documentos",
  apoio: "Plataforma do escritório de advocacia M.A., em que fui CTO de 2021 a 2024.",
  etapas: [
    {nome: "Entrada", texto: "O cliente escreve no WhatsApp e entra na fila do setor."},
    {nome: "Privacidade", texto: "Dados sensíveis são mascarados antes de chegar ao modelo."},
    {nome: "Busca", texto: "OpenSearch acha o termo exato; pgvector, o sentido."},
    {nome: "Controle", texto: "Cada trecho encontrado recebe uma nota de relevância."},
  ],
  saidas: [
    {quando: "Atinge a nota mínima", texto: "A IA responde com base nos documentos.", tom: "ia"},
    {quando: "Não atinge", texto: "A conversa passa para uma pessoa da equipe.", tom: "pessoa"},
  ],
  fecho: [
    {numero: "500 a 700", texto: "conversas por dia atendidas pela IA", antes: ""},
    {numero: "Cerca de 20 minutos", texto: "para a resposta; antes, ", antes: "cerca de 6 horas"},
  ],
};

export const agentes = {
  titulo: "27 agentes de IA, com aprovação humana nas ações de risco",
  apoio: "Um coordenador distribui as tarefas, e cada agente trabalha dentro do seu papel.",
  coordenador: "Coordenador",
  areas: ["Gabinete", "Tecnologia", "Agência", "Corporativo"],
  base: {cima: "Aprovação", baixo: "Contexto"},
  niveis: [
    {nome: "Aprovação", texto: "Publicar, apagar ou gastar exige aprovação de uma pessoa."},
    {nome: "Pedido", texto: "O coordenador recebe a tarefa e escolhe o agente."},
    {nome: "Execução", texto: "No Claude Code, cada agente usa só as ferramentas do seu papel."},
    {nome: "Revisão", texto: "O código passa por um agente revisor e por outro de testes."},
    {nome: "Contexto", texto: "O agente consulta por MCP o grafo com as decisões."},
  ],
  fecho: ["Em uso na Lins Partners, em quatro áreas de trabalho", "Um script confere cada definição antes da instalação"],
};
