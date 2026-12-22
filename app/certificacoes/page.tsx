import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Certificacoes from "@/components/Certificacoes";

export const metadata: Metadata = {title: "Certificações", description: "Certificações e cursos de Rafael Lins: Claude Academy (Anthropic), Microsoft Applied Skills, Oracle, Databricks, Fortinet NSE 3, AWS Educate e formação complementar, com links de verificação."};

export default function Page() {
  return <><Header current="certificacoes"/><main id="conteudo" className="cx pagina">
    <Certificacoes/>
  </main><Footer/></>;
}
