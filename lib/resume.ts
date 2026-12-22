import fs from "node:fs";
import path from "node:path";
import {asset} from "@/lib/paths";

// Currículo para baixar: único ponto de configuração. O arquivo fica em public/ com este nome.
// O botão só é gerado quando o arquivo existe no build; sem arquivo, não há botão nem link. Usar só em componente de servidor.
export const resumeFile = "/Rafael-Lins-Engenheiro-de-IA.pdf";
export const resumeHref = fs.existsSync(path.join(process.cwd(), "public", resumeFile)) ? asset(resumeFile) : null;
