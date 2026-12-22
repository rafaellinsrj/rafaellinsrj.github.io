import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contato from "@/components/Contato";
import {pageMeta} from "@/lib/seo";

export const metadata = pageMeta({
  path: "/contato/",
  title: "Contato",
  description: "Fale com Rafael Lins, engenheiro de IA, sobre vagas, projetos ou uma conversa sobre IA. Contato por e-mail, WhatsApp e LinkedIn.",
});

export default function Page() {
  return <><Header current="contato"/><main id="conteudo"><Contato page/></main><Footer/></>;
}
