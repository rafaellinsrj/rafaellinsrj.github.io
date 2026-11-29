import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import {asset} from "@/lib/paths";
import "./globals.css";

export const viewport: Viewport = {themeColor:"#111111", colorScheme:"dark"};

export const metadata: Metadata = {
  metadataBase: new URL("https://rafaellinsrj.github.io"),
  title: {default:"Rafael Lins Gaspar | Engenheiro de IA", template:"%s | Rafael Lins Gaspar"},
  description:"Rafael Lins Gaspar, engenheiro de IA: agentes, automações e sistemas com LLMs em produção, com liderança de tecnologia desde 2014.",
  icons:{icon:asset("/favicon.svg")},
  openGraph: {type:"website", locale:"pt_BR", siteName:"Rafael Lins Gaspar", url:"https://rafaellinsrj.github.io/", title:"Rafael Lins Gaspar | Engenheiro de IA", description:"Agentes, automações e sistemas com LLMs em produção.", images:[{url:"/og.png", width:1200, height:630, alt:"Rafael Lins Gaspar, engenheiro de IA"}]},
  twitter: {card:"summary_large_image", images:["/og.png"]},
  robots:{index:true,follow:true}
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="pt-BR" data-scroll-behavior="smooth"><body><a className="skip-link" href="#conteudo">Ir para o conteúdo</a>{children}</body></html>;
}
