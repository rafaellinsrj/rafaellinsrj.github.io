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
const todas = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f === "index.html") todas.push(fs.readFileSync(p, "utf8")); } })(root);

test("início: link dos projetos conta os estudos de caso publicados", () => {
  const casos = fs.readdirSync(path.join(root, "projetos")).filter(s => fs.statSync(path.join(root, "projetos", s)).isDirectory());
  assert.match(inicioTxt, new RegExp(`Ver os ${casos.length} estudos de caso`));
  assert.doesNotMatch(inicioTxt, /Ver os \d+ projetos/);
});

test("início: número do escritório de advocacia", () => {
  assert.match(inicioTxt, /clientes no escritório de advocacia em que liderei a tecnologia como CTO 400 para 15 mil/);
});

test("início: 9 certificações com exame, card com números do arquivo e os 4 emissores em texto", () => {
  assert.match(inicioTxt, /certificações com exame \(Oracle, Microsoft, Fortinet\) 9/);
  assert.match(inicioTxt, /6 certificações Oracle, 2 Microsoft Applied Skills e Fortinet NSE 3, todas com link de verificação\. E 21 cursos concluídos na Claude Academy\./);
  // Decisão do Manolo (09/12, opção A): nomes em texto no lugar das logos (uso de marca de terceiros sem autorização).
  const card = inicio.match(/<div class="v2-card v2-certs">([\s\S]*?)<\/div>/)[1];
  assert.doesNotMatch(card, /<img/);
  assert.deepEqual([...card.matchAll(/<li[^>]*>([^<]+)<\/li>/g)].map(m => m[1]), ["Oracle", "Microsoft", "Fortinet", "Anthropic"]);
});

test("início: linha do tempo em mês e ano", () => {
  for (const s of [
    "Lins Capital Group · Lins Partners jun 2026 – hoje",
    "Swiss Private dez 2024 – dez 2025 CTO em São Paulo, com arquitetura, sistemas financeiros, dados, segurança e operação.",
    "Escritório de advocacia jan 2021 – nov 2024 CTO. Liderança técnica com equipe de desenvolvedores enquanto a base passou de cerca de 400 para 15 mil clientes.",
    "Rio Tech jan 2014 – dez 2017",
  ]) assert.ok(inicioTxt.includes(s), s);
});

test("trajetória: períodos confirmados e Lins Partners como produto da Lins Capital Group", () => {
  const t = texto(html("/experiencia/"));
  for (const s of ["jun 2026 – atual", "dez 2024 – dez 2025", "jan 2021 – nov 2024", "jan 2019 – dez 2020", "jan 2014 – dez 2017"]) assert.ok(t.includes(s), s);
  for (const h of todas) assert.doesNotMatch(texto(h), /holding/i);
  // O resumo da Lins não aparece na página (ExperienceSection usa texto próprio), mas o dado não pode voltar a dizer "holding".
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
  // LegalCase não é usado em nenhuma página hoje; o texto fica igual para quando voltar.
  const fonte = ["lib/experience.ts", "components/sections/LegalCase.tsx", "components/sections/ExperienceSection.tsx"].map(f => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8")).join("\n");
  assert.doesNotMatch(fonte, /Chief Technology Officer|~400|400 a 15 mil/);
  // Correção do Rafael (09/12): a base foi de cerca de 400 para 15 mil, não 17 mil.
  for (const h of todas) assert.doesNotMatch(texto(h), /17\s?mil|17[.,]000|17k/i);
  for (const f of ["README.md", "app/page.tsx", "lib/experience.ts", "components/sections/LegalCase.tsx", "components/sections/ExperienceSection.tsx"])
    assert.doesNotMatch(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), /17(\s|&nbsp;)?mil|17[.,]000|17k/i, f);
});

test("README: LinkedIn /in/rafaellinsai", () => {
  const r = fs.readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.match(r, /linkedin\.com\/in\/rafaellinsai\//);
  assert.doesNotMatch(r, /\/in\/rlins\//);
});
