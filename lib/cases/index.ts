// Gerado por scripts/gen-cases-index.mjs. Não editar à mão.
import type {CaseStudy, Group} from "@/lib/case-types";
import {seguranca190} from "./190-seguranca-publica";
import {arlene} from "./arlene";
import {atendimentoJuridicoIa} from "./atendimento-juridico-ia";
import {autistasocial} from "./autistasocial";
import {caio} from "./caio";
import {certame} from "./certame";
import {cgm} from "./cgm";
import {devkit} from "./devkit";
import {easyspa} from "./easyspa";
import {equipe27Agentes} from "./equipe-27-agentes";
import {escolhiBrasil} from "./escolhi-brasil";
import {fivex} from "./fivex";
import {hyre} from "./hyre";
import {linsPayments} from "./lins-payments";
import {linsUpNow} from "./lins-up-now";
import {llmRouter} from "./llm-router";
import {lmm} from "./lmm";
import {prestoPdf} from "./presto-pdf";
import {sitefacil} from "./sitefacil";
import {veroMarkets} from "./vero-markets";
import {viamanzoni} from "./viamanzoni";
import {zappop} from "./zappop";

export const cases: CaseStudy[] = [seguranca190, arlene, atendimentoJuridicoIa, autistasocial, caio, certame, cgm, devkit, easyspa, equipe27Agentes, escolhiBrasil, fivex, hyre, linsPayments, linsUpNow, llmRouter, lmm, prestoPdf, sitefacil, veroMarkets, viamanzoni, zappop];
export const caseBySlug = (slug: string) => cases.find(c => c.slug === slug);

// Ordem de apresentação (especificação V2, seção 8): histórico Rio Tech, plataformas complexas, plataformas e fintech, ferramentas, sites.
export const groupOrder: {group: Group; title: string; text: string}[] = [
  {group: "riotech", title: "Histórico Rio Tech", text: "Projetos de 2014 e 2015, com o que foi construído e como eu os arquitetaria hoje."},
  {group: "plataformas", title: "Plataformas", text: "Produtos com arquitetura completa, integrações, operação e qualidade."},
  {group: "fintech", title: "Fintech e mercados", text: "Produtos financeiros, mercados de previsão e sistemas quantitativos."},
  {group: "ferramentas", title: "Ferramentas e pesquisa", text: "Estrutura de agentes de IA, aplicações de navegador e trabalho acadêmico em equipe."},
  {group: "sites", title: "Sites profissionais", text: "Engenharia web para profissionais e empresas: desempenho, SEO, acessibilidade e implantação."},
];
const priority = ["hyre", "escolhi-brasil", "190-seguranca-publica", "easyspa", "certame", "vero-markets", "zappop", "lmm", "lins-payments", "lins-up-now", "presto-pdf", "devkit", "fivex"];
export const ordered = (group: Group) => cases.filter(c => c.group === group).sort((a, b) => {
  const ia = priority.indexOf(a.slug), ib = priority.indexOf(b.slug);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.name.localeCompare(b.name, "pt-BR");
});
