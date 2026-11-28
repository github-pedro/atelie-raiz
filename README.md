# Ateliê Raiz — site de demonstração

Vitrine de produtos artesanais com pedido pelo WhatsApp. Página única feita com [Astryx](https://github.com/meta/astryx) (design system da Meta), React 19 e Vite, com HTML pré-renderizado para SEO.

**No ar:** https://atelie.dev-pedro.com

> Site de demonstração: produtos e preços são ilustrativos. Fotos do [Unsplash](https://unsplash.com), com créditos no rodapé.

## Rodar localmente

Requer Node.js 22.13 ou mais novo.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera dist/ (TypeScript, Vite e pré-renderização)
npm run preview   # serve dist/ em http://localhost:4173
npx astryx doctor --built dist
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Endereço do site | `.env` (`VITE_SITE_URL`) |
| WhatsApp, mensagens, contato | `src/config.ts` |
| Produtos e categorias | `src/data/produtos.ts` e fotos em `public/img/` |
| Textos das seções | `src/App.tsx` |
| Cores, fontes e cantos | tema `atelie`, pelo editor: `npx astryx experimental theme editor ...` |
| Title, description e Open Graph | `index.html` |

## Publicação

Cada push na `main` dispara o workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml). Ele faz o build, roda o `astryx doctor` e publica o conteúdo de `dist/` no branch **`deploy`**. A Hostinger puxa esse branch para a pasta do subdomínio por implantação Git com webhook.

O `public/.htaccess` força HTTPS e configura cache, compressão e cabeçalhos de segurança no servidor da Hostinger.

## Estrutura

```
src/App.tsx              página (seções)
src/config.ts            configuração do site
src/data/produtos.ts     produtos de demonstração
src/themes/atelie/       tema gerado pelo editor (não editar à mão)
themes/atelie/           fonte do tema (editor de temas do Astryx)
src/fonts/               @font-face das fontes hospedadas em public/fonts/
scripts/prerender.mjs    pré-renderização, robots.txt e sitemap.xml
relatorio/               relatório de entrega e capturas
```
