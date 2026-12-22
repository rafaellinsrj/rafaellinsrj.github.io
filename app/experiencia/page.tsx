import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sobre from "@/components/Sobre";
import Trajetoria from "@/components/Trajetoria";

export const metadata: Metadata = {title: "Trajetória", description: "Trajetória de Rafael Lins: engenheiro de IA e fundador, CTO desde 2014, linha do tempo, caso do setor jurídico, formação e base técnica."};

export default function Page() {
  return <><Header current="experiencia"/><main id="conteudo" className="cx pagina">
    <Trajetoria/>
    <Sobre/>
  </main><Footer/></>;
}
