import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {title: "Contato", description: "Contato de Rafael Lins Gaspar para projetos, parcerias e conversas sobre IA."};

export default function Page() {
  return <><Header current="contato"/><main id="conteudo" className="section-page">
    <ContactSection page/>
  </main><Footer/></>;
}
