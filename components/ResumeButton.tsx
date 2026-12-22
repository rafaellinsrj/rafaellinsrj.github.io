import Icon from "@/components/Icon";
import {resumeHref} from "@/lib/resume";

export default function ResumeButton() {
  if (!resumeHref) return null;
  return <a className="bt g" href={resumeHref} download><Icon name="curriculo"/>Baixar currículo<span className="so-leitor"> (PDF)</span></a>;
}
