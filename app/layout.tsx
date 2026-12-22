import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Fundo from "@/components/Fundo";
import {asset} from "@/lib/paths";
import "./estilo.css";

// Fontes livres (SIL OFL 1.1), no próprio site: Source Serif 4 só nos títulos, Plus Jakarta Sans no resto.
const titulo = localFont({src: "./fontes/source-serif-4-latin.woff2", weight: "200 900", display: "swap", variable: "--f-serif", fallback: ["Iowan Old Style", "Georgia", "serif"]});
const texto = localFont({src: "./fontes/plus-jakarta-sans-vf.woff2", weight: "200 800", display: "swap", variable: "--f-jakarta", fallback: ["-apple-system", "Helvetica Neue", "Arial", "sans-serif"]});

export const viewport: Viewport = {themeColor:"#030408", colorScheme:"dark"};

export const metadata: Metadata = {
  metadataBase: new URL("https://rafaellinsrj.github.io"),
  title: {default:"Rafael Lins | Engenheiro de IA", template:"%s | Rafael Lins"},
  description:"Engenheiro de IA com agentes, RAG e automação em produção. Lidero tecnologia desde 2014. Veja estudos de caso com arquitetura, decisões e resultados.",
  icons:{icon:asset("/favicon.svg")},
  openGraph: {type:"website", locale:"pt_BR", siteName:"Rafael Lins", url:"https://rafaellinsrj.github.io/", title:"Rafael Lins | Engenheiro de IA", description:"Agentes, RAG e automação em produção.", images:[{url:"/og.png", width:1200, height:630, alt:"Rafael Lins, engenheiro de IA"}]},
  twitter: {card:"summary_large_image", images:["/og.png"]},
  robots:{index:true,follow:true}
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="pt-BR" data-scroll-behavior="smooth" className={titulo.variable + " " + texto.variable}><body><a className="pular" href="#conteudo">Ir para o conteúdo</a><Fundo/>{children}</body></html>;
}
