// Certificações e cursos. Fonte: PDFs e imagens em Pessoal/Certificados, o Registro de Concluídas de 15/10/2026 e os 21 PDFs da Claude Academy: 15 de 21 a 26/11/2026, 3 de 01/12/2026 (Bedrock, Google Cloud e AI Fluency for builders) e 3 de 04/12/2026 (AI Fluency for creative work, educators e pK-12 educators).
// Links de verificação só quando constam nesses arquivos (nada inventado).

export type Issuer = {name: string; logo: string; logoWidth: number};

export const issuers = {
  anthropic: {name: "Anthropic · Claude Academy", logo: "/images/certificacoes/logos/anthropic-claude-academy.png", logoWidth: 419},
  oracle: {name: "Oracle", logo: "/images/certificacoes/logos/oracle.png", logoWidth: 758},
  microsoft: {name: "Microsoft", logo: "/images/certificacoes/logos/microsoft.png", logoWidth: 451},
  databricks: {name: "Databricks Academy", logo: "/images/certificacoes/logos/databricks.png", logoWidth: 585},
  aws: {name: "AWS Educate", logo: "/images/certificacoes/logos/aws.png", logoWidth: 161},
  fortinet: {name: "Fortinet Training Institute", logo: "/images/certificacoes/logos/fortinet.png", logoWidth: 667},
  dio: {name: "DIO", logo: "/images/certificacoes/logos/dio.png", logoWidth: 249},
  eleva: {name: "Academia Eleva", logo: "/images/certificacoes/logos/academia-eleva.png", logoWidth: 192},
} satisfies Record<string, Issuer>;

export type Certification = {
  id: string;
  name: string;
  issuer: keyof typeof issuers;
  kind: string;
  date: string;
  dateIso: string;
  detail?: string;
  image: {full: string; thumb: string; width: number; height: number; badge?: boolean};
  verifyUrl?: string;
};

// `chip`: rótulo curto do filtro da página /certificacoes/ (o título completo continua no cabeçalho do grupo).
export type CertificationGroup = {id: string; title: string; chip: string; description: string; items: Certification[]};

const img = (name: string, width: number, height: number) => ({full: `/images/certificacoes/${name}.webp`, thumb: `/images/certificacoes/${name}-mini.webp`, width, height});
const badge = (name: string, width: number, height: number) => ({full: `/images/certificacoes/${name}.webp`, thumb: `/images/certificacoes/${name}.webp`, width, height, badge: true});

const grupos: CertificationGroup[] = [
  {
    id: "ia",
    title: "Inteligência artificial: agentes, LLMs e MCP",
    chip: "IA",
    description: "Microsoft Applied Skills, Oracle, Databricks e Claude Academy (Anthropic), as que têm prova primeiro e, depois, dos cursos mais técnicos aos introdutórios.",
    items: [
      {id: "microsoft-mcp-foundry", name: "Microsoft Applied Skills: Integrar ferramentas de protocolo de contexto do modelo (MCP) com agentes no Microsoft Foundry", issuer: "microsoft", kind: "Credencial Applied Skills", date: "19/10/2026", dateIso: "2026-10-19", detail: "ID da credencial 86D00605094ED435", image: img("microsoft-applied-skills-mcp-foundry", 1537, 1278), verifyUrl: "https://learn.microsoft.com/api/credentials/share/pt-br/rafaellinsgaspar-2909/86D00605094ED435?sharingId=478785CDF4636728"},
      {id: "microsoft-foundry", name: "Microsoft Applied Skills: Introdução ao desenvolvimento de agentes no Microsoft Foundry", issuer: "microsoft", kind: "Credencial Applied Skills", date: "14/10/2026", dateIso: "2026-10-14", detail: "ID da credencial 8ED97732C45A8030", image: img("microsoft-applied-skills-foundry", 1537, 1278), verifyUrl: "https://learn.microsoft.com/api/credentials/share/pt-br/rafaellinsgaspar-2909/8ED97732C45A8030?sharingId=478785CDF4636728"},
      {id: "oracle-agentic-ai-foundations", name: "Agentic AI Certified Foundations Associate", issuer: "oracle", kind: "Certificação Foundations", date: "19/10/2026", dateIso: "2026-10-19", detail: "ID 332437107AAI26OFA · válida até 19/10/2028", image: img("oracle-agentic-ai-foundations", 1600, 1097), verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=e4de5d4ed9e2cd635b3b05344bcd48aa34d7b3d0f952c511f54ec00c5cf4058f"},
      {id: "claude-building-with-api", name: "Claude Academy: Building with the Claude API", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "26/11/2026", dateIso: "2026-11-26", image: img("claude-academy-building-with-the-claude-api", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/8e63b93bf2b8aff7325584194c07a489"},
      {id: "claude-tool-use", name: "Claude Academy: Tool use with the Messages API", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "26/11/2026", dateIso: "2026-11-26", image: img("claude-academy-tool-use-with-the-messages-api", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/c43956367f095b8b087b119dbd78d3d8"},
      {id: "claude-mcp-advanced", name: "Claude Academy: Model Context Protocol: Advanced topics", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "25/11/2026", dateIso: "2026-11-25", image: img("claude-academy-model-context-protocol-advanced-topics", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/140cec3cfe4ef478f195f65df086085a"},
      {id: "claude-evals", name: "Claude Academy: Introduction to evals", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "26/11/2026", dateIso: "2026-11-26", image: img("claude-academy-introduction-to-evals", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/15311bdb631608669d469e2084476207"},
      {id: "claude-human-agent-teams", name: "Claude Academy: Building effective human-agent teams (beta)", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "23/11/2026", dateIso: "2026-11-23", image: img("claude-academy-building-effective-human-agent-teams", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/9ac70332e696ef1815383fd01d26bc60"},
      {id: "claude-bedrock", name: "Claude Academy: Claude with Amazon Bedrock", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "01/12/2026", dateIso: "2026-12-01", image: img("claude-academy-claude-with-amazon-bedrock", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/210b31ca6c9f7a173681811c24a07f80"},
      {id: "claude-google-cloud", name: "Claude Academy: Claude on Google Cloud", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "01/12/2026", dateIso: "2026-12-01", image: img("claude-academy-claude-on-google-cloud", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/d25340428f7234d13d19d99235f809ac"},
      {id: "claude-code-in-action", name: "Claude Academy: Claude Code in action", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "24/11/2026", dateIso: "2026-11-24", image: img("claude-academy-claude-code-in-action", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/e816cb7ccfbf938338a5be132250ee84"},
      {id: "claude-intro-mcp", name: "Claude Academy: Introduction to Model Context Protocol", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "24/11/2026", dateIso: "2026-11-24", image: img("claude-academy-introduction-to-model-context-protocol", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/3171fc2fc53d53f4ab2a66c723c15a83"},
      {id: "oracle-oci-ai-foundations", name: "Oracle Cloud Infrastructure Certified AI Foundations Associate", issuer: "oracle", kind: "Certificação Foundations", date: "19/10/2026", dateIso: "2026-10-19", detail: "ID 332437107OCI26AICFA · válida até 19/10/2028", image: img("oracle-oci-ai-foundations", 1600, 1097), verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=a1d09bdd3c96064f86b05036ee3cca34ab8a2e78dd97a86ccdd1c7a1c5431470"},
      {id: "claude-fluency-builders", name: "Claude Academy: AI Fluency for builders", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "01/12/2026", dateIso: "2026-12-01", image: img("claude-academy-ai-fluency-for-builders", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/32b6128d27ee9059c517de78d28d1b22"},
      {id: "databricks-genai", name: "Generative AI Fundamentals", issuer: "databricks", kind: "Curso", date: "14/10/2026", dateIso: "2026-10-14", image: img("databricks-generative-ai-fundamentals", 1600, 1132)},
      {id: "databricks-agents", name: "AI Agent Fundamentals", issuer: "databricks", kind: "Curso", date: "14/10/2026", dateIso: "2026-10-14", image: img("databricks-ai-agent-fundamentals", 1600, 1132)},
      {id: "microsoft-rag", name: "Introdução aos conceitos de geração aumentada de recuperação (RAG)", issuer: "microsoft", kind: "Módulo Microsoft Learn", date: "20/08/2026", dateIso: "2026-08-20", image: img("microsoft-learn-rag", 1600, 1102), verifyUrl: "https://learn.microsoft.com/pt-br/users/rafaellinsgaspar-2909/achievements/print/u7kz2973"},
      {id: "claude-platform-101", name: "Claude Academy: Claude Platform 101", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "24/11/2026", dateIso: "2026-11-24", image: img("claude-academy-claude-platform-101", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/9b98b2d7108351fc22430d6946d2cd02"},
      {id: "claude-code-101", name: "Claude Academy: Claude Code 101", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "21/11/2026", dateIso: "2026-11-21", image: img("claude-academy-claude-code-101", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/8129c0c4cb0e31de71478acaaedda469"},
      {id: "claude-ai-capabilities", name: "Claude Academy: AI capabilities and limitations", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "25/11/2026", dateIso: "2026-11-25", image: img("claude-academy-ai-capabilities-and-limitations", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/a5925b148a1925d95673a22af1f66a8e"},
      {id: "claude-ai-fluency", name: "Claude Academy: AI Fluency: Framework and foundations", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "25/11/2026", dateIso: "2026-11-25", image: img("claude-academy-ai-fluency-framework-foundations", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/5f023d480ef92e1d7754d83202df2e8d"},
      {id: "claude-enterprise", name: "Claude Academy: Deploying Claude Enterprise with confidence", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "23/11/2026", dateIso: "2026-11-23", image: img("claude-academy-deploying-claude-enterprise-with-confidence", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/08fd74b92573ea9481309628cee6c646"},
      {id: "claude-cowork", name: "Claude Academy: Introduction to Claude Cowork", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "22/11/2026", dateIso: "2026-11-22", image: img("claude-academy-introduction-to-claude-cowork", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/dead0706fc34246514d964f73c1f3332"},
      {id: "claude-tag", name: "Claude Academy: Introduction to Claude Tag", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "23/11/2026", dateIso: "2026-11-23", image: img("claude-academy-introduction-to-claude-tag", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/f0de88eb9c1f7716cdbd08404d0972d6"},
      {id: "claude-101", name: "Claude Academy: Claude 101", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "21/11/2026", dateIso: "2026-11-21", image: img("claude-academy-claude-101", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/df0202dd2fcdfaa08d09df2299d198b3"},
    ],
  },
  {
    id: "nuvem-dados-seguranca",
    title: "Nuvem, dados e segurança",
    chip: "Nuvem e segurança",
    description: "Certificações e credenciais de Oracle, Databricks, Fortinet e AWS.",
    items: [
      {id: "oracle-oci-architect", name: "Oracle Cloud Infrastructure Certified Architect Associate", issuer: "oracle", kind: "Certificação profissional", date: "14/10/2026", dateIso: "2026-10-14", detail: "Exame 1Z0-1072-26 · ID 332437107OCI26CAA · válida até 14/10/2028", image: img("oracle-oci-architect-associate-certificado", 1600, 1097), verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=3e4d2d18f32dea7a17cb3cbdc49237c3b9505f0c03d68af8d1acd37c640295ee"},
      {id: "databricks-fundamentals", name: "Databricks Fundamentals Accreditation", issuer: "databricks", kind: "Acreditação", date: "14/10/2026", dateIso: "2026-10-14", image: img("databricks-fundamentals-accreditation", 1600, 1132)},
      {id: "oracle-oci-foundations", name: "Oracle Cloud Infrastructure Certified Foundations Associate", issuer: "oracle", kind: "Certificação Foundations", date: "19/10/2026", dateIso: "2026-10-19", detail: "ID 332437107OCI26FNDCFA · válida até 19/10/2028", image: img("oracle-oci-foundations", 1600, 1097), verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=d4e74331061a663a657d7c75c495e10c822045c9d2062c9463cc93440a08d632"},
      {id: "oracle-multicloud-foundations", name: "Oracle Multicloud Certified Foundations Associate", issuer: "oracle", kind: "Certificação Foundations", date: "19/10/2026", dateIso: "2026-10-19", detail: "Exame 1Z0-1144-26 · ID 332437107OMC26CFA · válida até 19/10/2028", image: img("oracle-multicloud-foundations", 1600, 1097), verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=50ab57ca2126a9b087dfa7096724388aad129e8f8ca38aeb2435d0813af3bcc7"},
      {id: "oracle-ai-database-foundations", name: "Oracle AI Database Certified Foundations Associate", issuer: "oracle", kind: "Certificação Foundations", date: "19/10/2026", dateIso: "2026-10-19", detail: "ID 332437107OCI26DCFA · válida até 19/10/2028", image: img("oracle-ai-database-foundations", 1600, 1097), verifyUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=b33089aafcd482b0e3d661aae2213bdb4056e6cc353932598250fb881262e284"},
      {id: "fortinet-nse-3", name: "Fortinet NSE 3 Certified in Cybersecurity", issuer: "fortinet", kind: "Certificação", date: "19/10/2026", dateIso: "2026-10-19", image: badge("fortinet-nse-3-cybersecurity", 601, 601), verifyUrl: "https://www.credly.com/badges/38c329f4-9a14-4fc0-b6e7-1780f1dd570f/public_url"},
      {id: "fortinet-fortigate-operator", name: "FortiGate 7.6 Operator", issuer: "fortinet", kind: "Curso com exame", date: "19/10/2026", dateIso: "2026-10-19", image: img("fortinet-fortigate-operator", 1600, 1164), verifyUrl: "https://www.credly.com/badges/ad627f88-8720-4ef4-9551-00f6581e98a6/public_url"},
      {id: "aws-cloud-101", name: "Cloud Computing 101", issuer: "aws", kind: "Badge de treinamento", date: "14/10/2026", dateIso: "2026-10-14", image: badge("aws-educate-cloud-101", 601, 601)},
    ],
  },
  {
    id: "cursos",
    title: "Outros cursos",
    chip: "Cursos",
    description: "Formação complementar em tecnologia, ferramentas e comunicação.",
    items: [
      {id: "claude-fluency-creative", name: "Claude Academy: AI Fluency for creative work", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "04/12/2026", dateIso: "2026-12-04", image: img("claude-academy-ai-fluency-for-creative-work", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/f1ddd4663715542e60fde68b61a770cf"},
      {id: "claude-fluency-educators", name: "Claude Academy: AI Fluency for educators", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "04/12/2026", dateIso: "2026-12-04", image: img("claude-academy-ai-fluency-for-educators", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/7ecd6d856244daab022291760ca01105"},
      {id: "claude-fluency-pk12", name: "Claude Academy: AI Fluency for pK-12 educators", issuer: "anthropic", kind: "Badge de conclusão de curso", date: "04/12/2026", dateIso: "2026-12-04", image: img("claude-academy-ai-fluency-for-pk-12-educators", 1600, 1171), verifyUrl: "https://academy.claude.com/verify/99c0c5108a0dad651605ffcf1ad86d9c"},
      {id: "dio-web3", name: "Introdução e Visão Geral sobre Web3", issuer: "dio", kind: "Curso · 1 hora", date: "06/12/2022", dateIso: "2022-12-06", detail: "Código C3DBD143", image: img("dio-web3", 1600, 1132)},
      {id: "eleva-excel", name: "Excel Básico", issuer: "eleva", kind: "Curso on-line · 3 horas", date: "15/03/2019", dateIso: "2019-03-15", image: img("eleva-excel-basico", 1600, 1132)},
      {id: "eleva-comunicacao", name: "Eleve a sua comunicação", issuer: "eleva", kind: "Curso on-line", date: "27/09/2018", dateIso: "2018-09-27", image: img("eleva-eleve-sua-comunicacao", 1600, 1132)},
    ],
  },
  {
    id: "palestrante",
    title: "Treinamentos como palestrante",
    chip: "Palestrante",
    description: "Treinamentos internos ministrados na Eleva Educação.",
    items: [
      {id: "eleva-material-didatico", name: "Controle de Material Didático", issuer: "eleva", kind: "Palestrante · 6 horas", date: "27/09/2018", dateIso: "2018-09-27", image: img("eleva-controle-material-didatico", 1600, 1132)},
      {id: "eleva-otrs", name: "OTRS", issuer: "eleva", kind: "Palestrante · 6 horas", date: "27/09/2018", dateIso: "2018-09-27", image: img("eleva-otrs", 1600, 1132)},
      {id: "eleva-primeiros-socorros", name: "Primeiros socorros", issuer: "eleva", kind: "Palestrante · 6 horas", date: "27/09/2018", dateIso: "2018-09-27", image: img("eleva-primeiros-socorros", 1600, 1132)},
    ],
  },
];

// Ordem de importância (Rafael, 22/12/2026: "listar dos mais importantes para os menos"): provas de IA e de nuvem, cursos do mais técnico
// ao introdutório e, no fim, os gerais. "Todas" e cada filtro usam esta mesma lista; id sem lugar aqui interrompe a geração do site.
const ordem = [
  "microsoft-mcp-foundry", "microsoft-foundry", "oracle-agentic-ai-foundations", "oracle-oci-architect", "oracle-oci-ai-foundations",
  "claude-building-with-api", "claude-tool-use", "claude-mcp-advanced", "claude-evals", "claude-bedrock", "claude-google-cloud", "claude-code-in-action",
  "fortinet-nse-3", "databricks-fundamentals", "oracle-ai-database-foundations", "oracle-oci-foundations", "oracle-multicloud-foundations", "fortinet-fortigate-operator",
  "claude-human-agent-teams", "claude-intro-mcp", "databricks-agents", "databricks-genai", "microsoft-rag", "claude-fluency-builders", "claude-platform-101", "claude-code-101",
  "claude-ai-capabilities", "claude-ai-fluency", "claude-enterprise", "claude-cowork", "claude-tag", "claude-101", "claude-fluency-creative", "claude-fluency-educators", "claude-fluency-pk12",
  "aws-cloud-101", "dio-web3", "eleva-material-didatico", "eleva-otrs", "eleva-primeiros-socorros", "eleva-excel", "eleva-comunicacao",
];
const lugar = (c: Certification) => { const i = ordem.indexOf(c.id); if (i < 0) throw new Error("certificação sem lugar na ordem: " + c.id); return i; };
const ordenar = (l: Certification[]) => [...l].sort((a, b) => lugar(a) - lugar(b));
export const certificationGroups = grupos.map(g => ({...g, items: ordenar(g.items)}));
export const certifications = ordenar(grupos.flatMap(g => g.items));
export const abertas = ordem.indexOf("fortinet-fortigate-operator") + 1; // em "Todas", as principais ficam abertas e o resto, recolhido
