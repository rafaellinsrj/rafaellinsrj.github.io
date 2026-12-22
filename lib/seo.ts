import type {Metadata} from "next";

// Metadados por página. O Open Graph de uma página substitui o do layout inteiro, por isso é montado completo aqui.
export const site = {url: "https://rafaellinsrj.github.io", name: "Rafael Lins", home: "Rafael Lins | Engenheiro de IA"};
export type ShareImage = {url: string; alt: string};
export const defaultImage: ShareImage = {url: "/og.png", alt: "Rafael Lins, engenheiro de IA"};

export function pageMeta({path, title, description, social = description, image = defaultImage}: {
  path: string; title?: string; description: string; social?: string; image?: ShareImage;
}): Metadata {
  const full = title ? `${title} | ${site.name}` : site.home;
  return {
    ...(title ? {title} : {}),
    description,
    openGraph: {type: "website", locale: "pt_BR", siteName: site.name, url: site.url + path, title: full, description: social, images: [{...image, width: 1200, height: 630}]},
    twitter: {card: "summary_large_image", title: full, description: social, images: [image.url]},
  };
}
