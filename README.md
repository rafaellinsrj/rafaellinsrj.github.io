# Rafael Lins · Portfólio

Portfólio de engenharia de IA: agentes e sistemas com LLMs em produção, liderança técnica (CTO desde 2014) e estudos de caso técnicos.

**Site:** https://rafaellinsrj.github.io  
**LinkedIn:** https://www.linkedin.com/in/rafaellinsai/

## Conteúdo

- Posicionamento como engenheiro de IA, experiência executiva (CTO desde 2014) com linha do tempo e caso do setor jurídico.
- Estudos de caso técnicos, cada um com página própria: história, responsabilidade, arquitetura documentada, decisões, resultados, limites e galeria.
- Projetos históricos da Rio Tech (190 e EasySPA) com a seção "Como eu arquitetaria hoje", identificada como proposta.
- Currículo em PDF: o botão aparece quando existe em `public/` o arquivo definido em `lib/resume.ts`; sem arquivo, não há botão.

As descrições identificam o estágio e o alcance de cada projeto. FiveX é um trabalho acadêmico coletivo. ZapPop apresenta a implantação e a customização de uma base de terceiros. As capturas identificam páginas publicadas e versões locais. O endereço linspayments.com.br apresenta o Lins UP Now, em modo de simulação.

## Desenvolvimento

Requer Node.js 24 e npm.

```sh
npm ci
npm run dev
```

Abra http://127.0.0.1:3000.

```sh
npm run typecheck
npm run build
```

O build gera o site estático em `out/`. Não é necessário um servidor Node.js na hospedagem.

## Estrutura

- `app/page.tsx`: página inicial.
- `app/projetos/[slug]/page.tsx`: página técnica de cada estudo de caso, gerada no build.
- `lib/case-types.ts`: modelo de dados de um estudo de caso.
- `lib/cases/<slug>.ts`: conteúdo de cada estudo de caso; `lib/cases/index.ts` é gerado por `node scripts/gen-cases-index.mjs`.
- `lib/portfolio.ts`: ordem, seções, filtros e destaques; `lib/home.ts`: textos e números da página inicial; `lib/seo.ts`: metadados por página.
- `lib/experience.ts`: trajetória profissional (datas iguais ao LinkedIn).
- `components/inicio/`: peça 3D da primeira tela e demonstração dos casos; `components/projetos/`: cartão, filtros, diagrama, desenhos dos dois casos sem tela (textos em `lib/diagramas.ts`) e galeria ampliável.
- `lib/laminas3d.js` e `lib/planeta.js`: peça 3D da primeira tela e planeta do contato, em WebGL2, sem biblioteca; `lib/rede.ts`: rede do fundo.
- `components/Icon.tsx`: ícones SVG da biblioteca Tabler (licença MIT).
- `scripts/qa.mjs` e `scripts/capture.mjs`: conferências do site gerado (links, imagens, emojis, currículo, títulos, rolagem horizontal e capturas).
- `app/estilo.css`: estilos e adaptação para celulares.
- `public/`: foto, capturas dos projetos e ícone.

As fontes Source Serif 4 e Plus Jakarta Sans (licença SIL OFL 1.1) são distribuídas localmente com o site. Não há formulário que armazene dados de visitantes, rastreamento próprio ou dependência de banco de dados.

## Publicação

O workflow `.github/workflows/pages.yml` verifica os tipos, gera o site e publica no GitHub Pages a cada push para `main`. Em **Settings**, item **Pages**, a fonte deve ser **GitHub Actions**.

O projeto aceita `NEXT_PUBLIC_BASE_PATH` para publicação sob um subdiretório; o workflow usa o caminho fornecido pelo GitHub Pages. A URL principal configurada é `https://rafaellinsrj.github.io`.

## Conteúdo e autoria

Este repositório contém apenas a implementação do portfólio e seus materiais públicos. Os sistemas apresentados têm seus próprios repositórios, contextos e direitos. A presença de um projeto no portfólio não implica disponibilização de seu código ou uma licença sobre sua marca.

Foto: Rafael Lins. As telas foram capturadas nos sites públicos ou em cópias locais dos projetos. A origem de cada imagem e afirmação fica em notas internas, fora do repositório público. Números presentes nas interfaces não são apresentados como resultados profissionais comprovados.
