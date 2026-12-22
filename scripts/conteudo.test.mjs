// Conteúdo conferido pela Marina em 09/12/2026, com datas e cargos confirmados pelo Rafael no mesmo dia.
// Roda sobre o site gerado em out/: `npm run build && node --test scripts/`.
import {test} from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const html = p => fs.readFileSync(path.join(root, p, "index.html"), "utf8");
const texto = h => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, "\"").replace(/\s+/g, " ");
const inicio = html("/"), inicioTxt = texto(inicio);
const desvio = "190-policia-militar"; // página que só leva ao endereço novo
const todas = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { if (f !== desvio) walk(p); } else if (f === "index.html") todas.push(fs.readFileSync(p, "utf8")); } })(root);

const casosPublicados = () => fs.readdirSync(path.join(root, "projetos")).filter(s => s !== desvio && fs.statSync(path.join(root, "projetos", s)).isDirectory()).length;

test("início: link dos projetos conta os estudos de caso publicados", () => {
  const casos = fs.readdirSync(path.join(root, "projetos")).filter(s => s !== desvio && fs.statSync(path.join(root, "projetos", s)).isDirectory());
  assert.match(inicioTxt, new RegExp(`Ver os ${casos.length} estudos de caso`));
  assert.doesNotMatch(inicioTxt, /Ver os \d+ projetos/);
});

// Posicionamento de 21/12/2026 (Rafael): em 10 segundos, engenheiro de IA com sistemas em produção.
test("início: título, subtítulo, os quatro números e a linha de IA e nuvem", () => {
  assert.match(texto(inicio.match(/<h1[^>]*>[\s\S]*?<\/h1>/)[0]), /Engenheiro de IA\. Arquitetura de agentes, busca híbrida e orquestração de\smodelos\./);
  for (const s of [
    "Liderança de tecnologia desde 2014, como CTO e fundador. Autor do llm-router, roteador de modelos de código aberto.",
    "liderando tecnologia 12+ anos", `projetos no portfólio ${casosPublicados()}`, "tecnologias de IA e nuvem dominadas 10", "agentes de IA em uso na Lins Partners 27",
    "IA e nuvem: RAG, LLM, MCP, embeddings, fine-tuning, bancos vetoriais, busca semântica, prompts, multiagentes e AWS.",
  ]) assert.ok(inicioTxt.includes(s), s);
  assert.doesNotMatch(inicioTxt, /agentes de IA na estrutura que montei|Os três primeiros são/);
  assert.ok(inicio.indexOf('class="numeros') < inicio.indexOf('id="hoje"'), "os números vêm logo depois da primeira tela");
});

test("início: destaques na ordem pedida", () => {
  const bloco = inicio.match(/id="destaques"([\s\S]*?)<\/section>/)[1];
  assert.deepEqual([...bloco.matchAll(/href="\/projetos\/([^/"]+)\/"/g)].map(m => m[1]), ["atendimento-juridico-ia", "equipe-27-agentes", "hyre", "escolhi-brasil"]);
});

test("início: card de certificações com números do arquivo e os 4 emissores em texto", () => {
  assert.match(inicioTxt, /2 Microsoft Applied Skills, em agentes e em MCP, 6 certificações Oracle, entre elas Agentic AI, e Fortinet NSE 3, todas com link de verificação\. Mais 21 cursos concluídos na Claude Academy\./);
  // Decisão do Manolo (09/12, opção A): nomes em texto no lugar das logos (uso de marca de terceiros sem autorização).
  const card = inicio.match(/<section class="bloco cx certs"[^>]*>([\s\S]*?)<\/section>/)[1];
  assert.doesNotMatch(card, /<img/);
  assert.deepEqual([...card.matchAll(/<li[^>]*>([^<]+)<\/li>/g)].map(m => m[1]), ["Oracle", "Microsoft", "Fortinet", "Anthropic"]);
});

test("início: linha do tempo em mês e ano", () => {
  for (const s of [
    "Lins Capital Group · Lins Partners jun 2026 – hoje",
    "Swiss Private dez 2024 – dez 2025 CTO em São Paulo. Arquitetura em Go, eventos em Kafka, ledger de partidas dobradas em PostgreSQL, Kubernetes e OpenTelemetry.",
    "Escritório de advocacia M.A. jan 2021 – nov 2024 CTO. Plataforma de atendimento com IA, busca híbrida e integração própria com os tribunais, enquanto a base passou de cerca de 400 para 15 mil clientes.",
    "Rio Tech jan 2014 – dez 2017",
  ]) assert.ok(inicioTxt.includes(s), s);
});

test("trajetória: períodos confirmados e Lins Partners como produto da Lins Capital Group", () => {
  const t = texto(html("/experiencia/"));
  for (const s of ["jun 2026 – atual", "dez 2024 – dez 2025", "jan 2021 – nov 2024", "jan 2019 – dez 2020", "jan 2014 – dez 2017"]) assert.ok(t.includes(s), s);
  for (const h of todas) assert.doesNotMatch(texto(h), /holding/i);
  // O resumo da Lins não aparece na página (components/Trajetoria.tsx usa texto próprio), mas o dado não pode voltar a dizer "holding".
  const dado = fs.readFileSync(new URL("../lib/experience.ts", import.meta.url), "utf8");
  assert.doesNotMatch(dado, /holding/i);
  assert.match(dado, /Lins Partners, um produto da Lins Capital Group/);
});

test("contato: e-mail da Lins Partners, LinkedIn novo e WhatsApp mantido", () => {
  const c = html("/contato/");
  assert.match(c, /href="mailto:rafael\.lins@linspartners\.com\?/);
  assert.match(c, /href="https:\/\/www\.linkedin\.com\/in\/rafaellinsai\/"/);
  assert.match(c, /href="https:\/\/wa\.me\/5521976688686\?/);
  for (const h of todas) assert.doesNotMatch(h, /33\.rafaellins@gmail\.com/);
});

test("sobre (fim da Trajetória; /sobre/ redireciona): sem Harvard e no 3º período", () => {
  const t = texto(html("/experiencia/"));
  assert.ok(t.includes("Unifeso · 3º período"));
  for (const h of todas) assert.doesNotMatch(texto(h), /Harvard/);
});

test("certificações: nomes corrigidos", () => {
  const t = texto(html("/certificacoes/"));
  for (const s of ["AWS Educate Cloud Computing 101", "Introdução e Visão Geral sobre Web3", "Primeiros socorros"]) assert.ok(t.includes(s), s);
  for (const s of ["Introduction to Cloud 101", "Visão Geral Sobre Web3", "Primeiros Socorros"]) assert.ok(!t.includes(s), s);
});

test("escritório: \"400 para 15 mil\" e cargo \"CTO\" em todo lugar", () => {
  const t = texto(html("/experiencia/"));
  assert.ok(t.includes("Base de clientes 400 para 15 mil"));
  for (const h of todas) { const x = texto(h); assert.doesNotMatch(x, /~\s?400|400 a 15 mil/); assert.doesNotMatch(x, /Chief Technology Officer/); }
  const fonte = ["lib/experience.ts", "components/Trajetoria.tsx"].map(f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8")).join("\n");
  assert.doesNotMatch(fonte, /Chief Technology Officer|~400|400 a 15 mil/);
  // Correção do Rafael (09/12): a base foi de cerca de 400 para 15 mil, não 17 mil.
  for (const h of todas) assert.doesNotMatch(texto(h), /17\s?mil|17[.,]000|17k/i);
  for (const f of ["README.md", "app/page.tsx", "lib/experience.ts", "components/Trajetoria.tsx"])
    assert.doesNotMatch(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), /17(\s|&nbsp;)?mil|17[.,]000|17k/i, f);
});

test("README: LinkedIn /in/rafaellinsai", () => {
  const r = fs.readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.match(r, /linkedin\.com\/in\/rafaellinsai\//);
  assert.doesNotMatch(r, /\/in\/rlins\//);
});

// ----- Pedidos do Rafael de 22/12/2026 -----
test("início: Liderança com o texto do Rafael", () => {
  for (const s of ["Liderança Dirijo tecnologia desde 2014. No escritório de advocacia M.A., montei e liderei o time de desenvolvimento enquanto a base crescia de cerca de 400 para 15 mil clientes.",
    "Pessoas Contratei, avaliei e formei desenvolvedores juniores até a autonomia de entrega.", "Ritmo Alinhamento com o time às segundas e fechamento às sextas.", "Sócios Prioridades e resultados em reuniões quinzenais e mensais.",
    "Orçamento Responsável por um valor mensal de seis dígitos em tecnologia.", "Decisão Troquei um fornecedor de acompanhamento processual por integração própria com os tribunais."]) assert.ok(inicioTxt.includes(s), s);
});

test("site inteiro: sem botão de pausar, sem Gestão de Processos e com as redes no rodapé", () => {
  const redes = ["https://www.linkedin.com/in/rafaellinsai/", "https://github.com/rafaellinsrj", "https://www.instagram.com/rafaellinsai/", "https://www.youtube.com/@rafaellinsai", "https://www.tiktok.com/@rafaellinsai", "https://www.threads.com/@rafaellinsai", "https://x.com/rafaellinsai", "https://www.facebook.com/rafaellinsai"];
  for (const h of todas) {
    assert.doesNotMatch(h, /Pausar a animação|Continuar a animação|Gestão de Processos/);
    const r = h.match(/<footer class="rodape">([\s\S]*?)<\/footer>/); if (!r) continue;
    assert.deepEqual([...r[1].matchAll(/href="([^"]+)"/g)].map(m => m[1]), redes);
    assert.equal((r[1].match(/target="_blank" rel="noopener noreferrer"/g) || []).length, redes.length);
    for (const n of ["LinkedIn", "GitHub", "Instagram", "YouTube", "TikTok", "Threads", "X", "Facebook"]) assert.ok(texto(r[1]).includes(` ${n} (abre em nova aba)`), n);
  }
  assert.ok(texto(html("/experiencia/")).includes("Idiomas Português nativo · Inglês intermediário"));
});

test("certificações: da mais importante para a menos, com a contagem certa", () => {
  const h = html("/certificacoes/"), nomes = [...h.matchAll(/<h3>([^<]*)<\/h3>/g)].map(m => texto(m[1]).trim());
  assert.equal(nomes.length, 42); assert.equal(new Set(nomes).size, 42);
  assert.match(nomes[0], /MCP/); assert.match(nomes[1], /agentes no Microsoft Foundry$/); assert.match(nomes[2], /^Agentic AI/); assert.match(nomes[3], /Architect Associate$/); assert.match(nomes[4], /AI Foundations Associate$/);
  assert.equal(nomes[12], "Fortinet NSE 3 Certified in Cybersecurity"); assert.equal(nomes[17], "FortiGate 7.6 Operator"); assert.deepEqual(nomes.slice(-2), ["Excel Básico", "Eleve a sua comunicação"]);
  assert.match(texto(h), /Todas 42 IA 25 Nuvem e segurança 8 Cursos 6 Palestrante 3/);
  assert.match(texto(h), /Mais cursos e treinamentos \(24\)/);
});

test("desenhos dos dois casos sem tela: no Início e no caso, com os mesmos textos", () => {
  for (const [slug, frases] of [["atendimento-juridico-ia", ["IA que atende no WhatsApp com base em documentos", "Cerca de 20 minutos para a resposta; antes, cerca de 6 horas", "Não atinge A conversa passa para uma pessoa da equipe."]],
    ["equipe-27-agentes", ["27 agentes de IA, com aprovação humana nas ações de risco", "No Claude Code, cada agente usa só as ferramentas do seu papel.", "O agente consulta por MCP o grafo com as decisões."]]])
    for (const t of [inicioTxt, texto(html("/projetos/" + slug))]) for (const f of frases) assert.ok(t.includes(f), f);
  for (const h of todas) assert.doesNotMatch(texto(h), /20 a 30 minutos/);
});

test("planeta: nenhuma potência de número negativo no sombreador", () => {
  const s = fs.readFileSync(new URL("../lib/planeta.js", import.meta.url), "utf8");
  assert.match(s, /D=max\(mix\(vec3\(dot\(D,vec3\(\.3,\.55,\.15\)\)\),D,1\.18\),0\.\)/);
});

// ----- Projetos -----
const projetos = html("/projetos/");
const secoes = Object.fromEntries([...projetos.matchAll(/<section id="grupo-([a-z]+)"([\s\S]*?)<\/section>/g)].map(m => [m[1], {
  titulo: texto(m[2].match(/<h2[^>]*>[\s\S]*?<\/h2>/)[0]).trim(),
  slugs: [...m[2].matchAll(/href="\/projetos\/([^/]+)\/"/g)].map(x => x[1]), txt: texto(m[2])}]));
// Endereços publicados até 21/12/2026: nenhum pode sumir.
const antigos = ["190-seguranca-publica", "arlene", "autistasocial", "caio", "certame", "cgm", "devkit", "easyspa", "escolhi-brasil", "fivex", "hyre", "lins-payments", "lins-up-now", "lmm", "presto-pdf", "sitefacil", "vero-markets", "viamanzoni", "zappop"];

test("projetos: seis principais primeiro e outros trabalhos no fim", () => {
  assert.deepEqual(Object.keys(secoes), ["principais", "mais", "outros"]);
  assert.deepEqual(secoes.principais.slugs, ["atendimento-juridico-ia", "equipe-27-agentes", "hyre", "escolhi-brasil", "certame", "llm-router"]);
  assert.equal(secoes.mais.slugs[0], "vero-markets");
  assert.equal(secoes.outros.titulo, "Outros trabalhos");
  for (const s of ["principais", "mais"]) assert.doesNotMatch(secoes[s].txt, /Versão local/);
  for (const s of ["arlene", "autistasocial", "cgm", "sitefacil", "caio", "viamanzoni", "zappop", "presto-pdf", "devkit", "lins-payments"]) assert.ok(secoes.outros.slugs.includes(s), s);
});

test("projetos: todos os casos aparecem uma vez e os endereços antigos continuam no ar", () => {
  const todos = Object.values(secoes).flatMap(s => s.slugs);
  const pastas = fs.readdirSync(path.join(root, "projetos")).filter(s => fs.existsSync(path.join(root, "projetos", s, "index.html")) && s !== desvio);
  assert.deepEqual([...todos].sort(), pastas.sort());
  for (const s of antigos) assert.ok(pastas.includes(s), s);
  for (const p of ["", "projetos", "experiencia", "sobre", "certificacoes", "contato"]) assert.ok(fs.existsSync(path.join(root, p, "index.html")), p);
});

test("projetos: filtros com a contagem certa", () => {
  const total = Object.values(secoes).flatMap(s => s.slugs).length;
  assert.match(texto(projetos), new RegExp(`Todos ${total} IA e agentes 4 Como CTO 4 `));
});

test("Vero Markets e Certame: CTO no lugar de Cliente", () => {
  const cartao = (h, slug) => texto(h.match(new RegExp(`href="/projetos/${slug}/"[\\s\\S]*?</article>`))[0]);
  for (const s of ["vero-markets", "certame"]) { assert.match(cartao(projetos, s), /CTO · 2026/); assert.doesNotMatch(cartao(projetos, s), /Cliente ·/); assert.match(texto(html("/projetos/" + s)), /Papel CTO/); }
  assert.match(cartao(projetos, "atendimento-juridico-ia"), /CTO · Escritório de advocacia M\.A\. · 2021 a 2024/);
});

// ----- Casos novos -----
test("caso do escritório: papel, período, fluxo do diagrama e integrações", () => {
  const t = texto(html("/projetos/atendimento-juridico-ia/"));
  for (const s of ["IA no atendimento de um escritório de advocacia", "Escritório de advocacia M.A. · jan/2021 a nov/2024", "Cliente no WhatsApp", "Filas por setor", "Máscara de dados sensíveis (LGPD)",
    "Busca textual: OpenSearch", "Busca por similaridade: PostgreSQL com pgvector", "Nota mínima de relevância", "Resposta com base nos documentos", "Transferência para uma pessoa", "Tribunais", "ZapSign", "Asaas", "n8n"]) assert.ok(t.includes(s), s);
});

test("caso dos 27 agentes: papel, regras, ferramentas, limites, aprovação humana e servidor MCP", () => {
  const t = texto(html("/projetos/equipe-27-agentes/"));
  for (const s of ["Papel", "Regras", "Ferramentas", "Limites", "Aprovação humana", "Servidor MCP", "Grafo dos projetos"]) assert.ok(t.includes(s), s);
});

test("llm-router: código aberto com link para o repositório", () => {
  const h = html("/projetos/llm-router/");
  assert.match(h, /href="https:\/\/github\.com\/rafaellinsrj\/llm-router" target="_blank" rel="noopener noreferrer"/);
  assert.match(texto(h), /Código aberto/);
});

test("casos: sem seção vazia, sem imagem vazia e título Limites onde não há próximo passo", () => {
  for (const s of ["atendimento-juridico-ia", "equipe-27-agentes", "llm-router"]) {
    const h = html("/projetos/" + s);
    assert.doesNotMatch(h, /<(ul|ol|dl|figure)[^>]*><\/\1>/, s);
    assert.doesNotMatch(h, /id="galeria"/, s);
    assert.match(texto(h), /Resultados e limites/, s);
    assert.doesNotMatch(texto(h), /Próximos passos|próximos passos/, s);
  }
  assert.match(texto(html("/projetos/hyre/")), /Próximos passos/);
});

test("escritório: só \"Escritório de advocacia M.A.\", sem tamanho da equipe de desenvolvimento", () => {
  for (const h of todas) {
    const x = texto(h);
    assert.doesNotMatch(x, /Identidade (da organização )?preservada|Confidencial\b|25\+ (pessoas|colaboradores)/);
    for (const m of x.matchAll(/M\.\s?A\./g)) assert.match(x.slice(0, m.index + 4), /[Ee]scritório de advocacia M\.A\.$/);
  }
  const numero = /\b(\d+|dois|três|quatro|cinco|seis|sete|oito|nove|dez)\s+(devs|desenvolvedores)\b/i;
  const raiz = fileURLToPath(new URL("../", import.meta.url));
  const fontes = ["app", "components", "lib"].flatMap(d => fs.readdirSync(path.join(raiz, d), {recursive: true}).filter(f => /\.tsx?$/.test(f)).map(f => path.join(raiz, d, f)));
  for (const f of [...fontes, path.join(raiz, "README.md")]) assert.doesNotMatch(fs.readFileSync(f, "utf8"), numero, f);
});

// ----- Contato, currículo e SEO -----
test("contato: frase nova e mensagens prontas de vaga ou projeto", () => {
  const c = html("/contato/");
  assert.ok(texto(c).includes("Vagas, projetos ou uma conversa sobre IA"));
  const msg = encodeURIComponent("Olá, Rafael! Vi seu portfólio e quero conversar sobre uma vaga ou um projeto.");
  assert.ok(c.includes("text=" + msg)); assert.ok(c.includes("body=" + msg));
  assert.ok(c.includes("subject=" + encodeURIComponent("Vaga ou projeto: contato pelo portfólio")));
});

test("currículo: botão só existe quando o arquivo existe", () => {
  const link = /<a[^>]+href="(\/[^"]+\.pdf)"[^>]*download[^>]*>[\s\S]*?Baixar currículo/;
  const arquivo = fs.readFileSync(new URL("../lib/resume.ts", import.meta.url), "utf8").match(/resumeFile = "([^"]+)"/)[1];
  const existe = fs.existsSync(path.join(root, arquivo));
  for (const p of ["/", "/contato/"]) {
    const m = html(p).match(link);
    if (existe) assert.equal(m?.[1], arquivo, p); else assert.doesNotMatch(texto(html(p)), /Baixar currículo/, p);
  }
});

test("SEO: título, descrição e Open Graph próprios nas páginas alteradas", () => {
  const meta = (h, k) => (h.match(new RegExp(`<meta (?:name|property)="${k}" content="([^"]*)"`)) || [])[1];
  const titulo = h => h.match(/<title>([^<]*)<\/title>/)[1];
  for (const [p, t, d] of [
    ["/", "Rafael Lins | Engenheiro de IA", /busca híbrida, orquestração de modelos/],
    ["/projetos/", "Projetos | Rafael Lins", /^Estudos de caso com arquitetura/],
    ["/contato/", "Contato | Rafael Lins", /sobre vagas, projetos/],
    ["/projetos/atendimento-juridico-ia/", "IA com RAG em escritório de advocacia | Rafael Lins", /500 a 700 conversas por dia/],
    ["/projetos/llm-router/", "llm-router: roteador de LLMs em Python | Rafael Lins", /código aberto em Python/],
    ["/projetos/equipe-27-agentes/", "Equipe de 27 agentes de IA | Rafael Lins", /^Como montei uma estrutura/],
  ]) {
    const h = html(p);
    assert.equal(titulo(h), t); assert.match(meta(h, "description"), d);
    assert.equal(meta(h, "og:title"), t); assert.equal(meta(h, "og:url"), "https://rafaellinsrj.github.io" + p);
    const img = meta(h, "og:image"); assert.ok(fs.existsSync(path.join(root, new URL(img).pathname)), img);
    assert.equal(meta(h, "twitter:image"), img);
    assert.ok(meta(h, "description").length <= 160, `${p}: ${meta(h, "description").length}`);
  }
});

test("caso 190: sem nome de órgão de segurança, e o endereço antigo leva ao novo", () => {
  for (const h of todas) assert.doesNotMatch(h, /Pol[ií]cia|policial|\bPM(ERJ)?\b|Bombeiros|Defesa Civil|Guarda Municipal|batalh(ão|ões)|corporação/i);
  const velho = html("/projetos/190-policia-militar/");
  assert.match(velho, /http-equiv="refresh" content="0; url=\.\.\/190-seguranca-publica\/"/); assert.match(velho, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(texto(velho), /pol[ií]cia|militar/i);
  const t = texto(html("/projetos/190-seguranca-publica/"));
  assert.ok(t.includes("190 · Tecnologia para segurança pública"));
  assert.ok(t.includes("Plataforma de segurança pública ligando cidadão, centro de comando e equipes em campo"));
  assert.ok(t.includes("Java nos aplicativos Android, Node.js no servidor e Python e C++ nos módulos de processamento de imagem, com OpenCV."));
});

test("caso 190: só imagens sem nome de órgão, com a capa original, e o que já existia em 2014 não aparece como proposta nova", () => {
  const h = html("/projetos/190-seguranca-publica/");
  const usadas = new Set([...h.matchAll(/\/images\/cases\/190\/([a-z-]+)\.jpg/g)].map(m => m[1]));
  const naPagina = ["app-agente-login", "app-cidadao-ocorrencia", "app-cidadao-principal", "painel-dashboard", "painel-mapa", "painel-ocorrencias-mapa", "painel-rota"];
  assert.deepEqual([...usadas].sort(), naPagina);
  assert.deepEqual(fs.readdirSync(path.join(root, "images/cases/190")).filter(f => f.endsWith(".jpg")).sort(), naPagina.map(f => f + ".jpg"));
  assert.match(h, /class="cx capa">[\s\S]{0,400}?painel-dashboard\.jpg/);
  assert.equal((h.match(/class="vidro inteira"/g) || []).length, 3); // os três slides aparecem inteiros
  assert.match(h, /<ul class="pls"><li>Painel web do comando<\/li><li>App do cidadão/); // o ponto entre itens é do CSS e some no começo da linha
  const [antes, proposta] = texto(h.replace(/<section id="proposta"/, "§$&")).split("§");
  for (const t of ["PostGIS", "WebSocket"]) assert.ok(antes.includes(t), t);
  assert.match(proposta, /PostGIS, já usados na versão original/); assert.match(proposta, /WebSocket, como na versão original/);
});

test("sites fora do ar: casos continuam, sem botão e sem dizer que estão no ar", () => {
  for (const h of todas) assert.doesNotMatch(h, /href="https:\/\/(certame\.app|psicanalista\.arlenezerbini\.com)/);
  assert.match(texto(html("/projetos/arlene/")), /Fora do ar/);
});

// Rafael, 21/12/2026: "sem usar setinha e emoticon". Vale para texto, atributos, CSS e ícones, em todas as páginas.
test("site inteiro: sem seta e sem emoji ou emoticon", () => {
  const seta = /[\u2039\u203A\u2190-\u21FF\u25B2-\u25C5\u27F0-\u27FF\u2900-\u297F\u2B00-\u2BFF]|&[lrud]arr;/;
  const emoji = /(?![©®™])\p{Extended_Pictographic}|(^|\s)[:;]-?[()DP](?=\s|$)|<3/u;
  // Traçados de ícones com seta: esquerda, direita, baixo, diagonal, link externo, ampliar, baixar e gráfico em alta.
  const icones = ["m12 19-7-7 7-7", "m12 5 7 7-7 7", "m19 12-7 7-7-7", "M7 7h10v10", "M15 3h6v6", "m7 10 5 5 5-5", "M16 7h6v6"];
  const arquivos = fs.readdirSync(root, {recursive: true}).filter(f => /\.(html|css|svg)$/.test(f));
  assert.ok(arquivos.some(f => f.endsWith("404.html")));
  for (const f of arquivos) {
    const bruto = fs.readFileSync(path.join(root, f), "utf8").replace(/<script[\s\S]*?<\/script>/g, " ");
    assert.doesNotMatch(bruto, seta, f);
    if (f.endsWith(".html")) assert.doesNotMatch(texto(bruto) + " " + [...bruto.matchAll(/(?:alt|title|aria-label|content)="([^"]*)"/g)].map(m => m[1]).join(" "), emoji, f);
    if (f.endsWith(".css")) assert.doesNotMatch(bruto, /content:\s*["'][^"']*\\(2[19]|27[Ff]|2[Bb]|1[Ff])/, f);
    for (const d of icones) assert.ok(!bruto.includes(`d="${d}"`), `${f}: ícone com seta (${d})`);
  }
  assert.match(html("/projetos/hyre/"), /hyre\.global<span class="so-leitor"> \(abre em nova aba\)<\/span>/);
});

test("escritório: foto ilustrativa com texto neutro, no cartão e no caso", () => {
  for (const p of ["/projetos/", "/projetos/atendimento-juridico-ia/"]) assert.match(html(p), /<img[^>]+reuniao-1600\.webp[^>]+alt="Equipe em reunião com documentos em um escritório\."/, p);
  assert.match(texto(html("/projetos/atendimento-juridico-ia/")), /Foto ilustrativa de Vlada Karpovich/);
  for (const s of ["equipe-27-agentes", "llm-router"]) for (const p of ["/projetos/", `/projetos/${s}/`]) assert.match(html(p), new RegExp(`${s}/capa-celular-1320\\.webp[\\s\\S]+${s}/capa-2400\\.webp`), p);
  assert.match(texto(html("/projetos/llm-router/")), /provedor simulado e preços ilustrativos/);
});
