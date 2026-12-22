import {info} from "@/lib/portfolio";

// Situação do projeto: No ar, Em uso, Pausado, Encerrado, Versão local...
export default function Situacao({slug}: {slug: string}) {
  const i = info[slug];
  return i ? <span className={"situacao s-" + i.tone}>{i.status}</span> : null;
}
