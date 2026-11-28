# Relatório de entrega: Ateliê Raiz (site de demonstração)

Data: 27/11/2026 · Astryx 0.7.17 · Vite + React 19 · página única pré-renderizada

**Resumo:** os 8 critérios de aceite (CA-01 a CA-08) passaram. Os testes rodaram no build de produção (`npm run build` + `vite preview`), com o Playwright controlando o Chromium.

## 1. Critérios de aceite

| Critério | Resultado | Como foi verificado |
|---|---|---|
| **CA-01** Sem rolagem horizontal nem texto cortado em 360, 768 e 1280px | ✅ Passou | `scrollWidth` = largura da janela nos 3 tamanhos (360/360, 768/768, 1280/1280). Capturas de página inteira revisadas. |
| **CA-02** CTAs do hero, do cabeçalho e flutuante abrem o WhatsApp com a mensagem geral | ✅ Passou | 5 links com `https://wa.me/5561993840466?text=Ol%C3%A1!%20Vim%20pelo%20site...`, todos com `target="_blank" rel="noopener"`. Inclui o do cabeçalho e o flutuante. |
| **CA-03** "Quero este" do vaso envia o nome do produto | ✅ Passou | Mensagem decodificada: "Olá! Tenho interesse no produto: Vaso de cerâmica rústico. Ainda está disponível?" Os 8 botões levam o nome do próprio produto (RF-02). |
| **CA-04** Filtro "Velas e aromas" mostra 2 produtos e "Todos" volta a 8 | ✅ Passou | Contagem de cartões: 2, depois 8. Clicar no cartão de categoria "Cerâmica" também filtra (2 produtos) e rola até Produtos. |
| **CA-05** Console sem erros e rede sem 404 | ✅ Passou | 0 erros e 0 avisos de console, 0 respostas ≥ 400 nos 3 tamanhos. |
| **CA-06** `dist/index.html` já contém os textos do hero e dos produtos | ✅ Passou | O HTML gerado (≈ 100 KB) contém o título do hero, os 8 nomes, os preços e os links do WhatsApp. Há um único `<h1>`. |
| **CA-07** `npm run build` e `astryx doctor --built dist` sem falhas | ✅ Passou | Build ok (TypeScript + Vite + pré-renderização). Doctor: **25 ok, 0 falhas**, 1 aviso (abaixo). |
| **CA-08** Tab e Enter alcançam botões, menu e acordeão, com foco visível | ✅ Passou | 79 paradas de Tab, todas com contorno de foco visível. Alcança menu, CTAs, cartões de categoria, os 5 filtros, os 8 "Quero este" e as 4 perguntas. O acordeão abre e fecha com Enter, Espaço e clique (RF-05). |

Outros requisitos conferidos:
- **RF-04:** cada item do menu rola suavemente, e o título fica 40px abaixo do cabeçalho fixo (Produtos, Sobre e Como pedir). Em Contato a página chega ao fim, e o título fica visível.
- **Celular:** o menu vira um menu recolhível (☰) com os 4 itens, e navegar por ele fecha o menu.
- **RNF-05:** `@astryxdesign/core`, `@astryxdesign/cli` e `@astryxdesign/theme-neutral` estão em `0.7.17`, sem `^`.

**Aviso do doctor (não é do site):** `cli-on-path` indica que o comando `astryx` solto no terminal do Windows aponta para outro programa. Use `npx astryx` ou `npm run astryx`, que funcionam.

## 2. Contraste final (medido nas cores reais da página)

| Par | Cores | Contraste | AA |
|---|---|---|---|
| Texto principal sobre creme | `#3B2A20` / `#F7F1E8` | 12,16:1 | ✅ |
| Texto secundário sobre creme | `#6B5141` / `#F7F1E8` | 6,50:1 | ✅ |
| Branco sobre terracota (botões) | `#FFFFFF` / `#A8522F` | 5,37:1 | ✅ |
| Verde-oliva sobre creme | `#5A6840` / `#F7F1E8` | 5,36:1 | ✅ |
| Verde-oliva sobre cartão | `#5A6840` / `#FFFBF5` | 5,84:1 | ✅ |
| Verde-oliva sobre fundo oliva claro (passos) | `#5A6840` / `#F0F2E8` | 5,32:1 | ✅ |
| Links (terracota escura, gerada pelo tema) | `#8D3519` / `#F7F1E8` | 7,04:1 | ✅ |

Para comparação, as cores originais do briefing reprovavam: branco sobre `#C0623B` dava 4,16:1 e `#6B7A4B` sobre creme dava 4,15:1.

## 3. O que foi entregue

- **Tema Astryx próprio `atelie`** (somente claro), criado com o editor de temas: fundo creme, texto marrom, terracota `#A8522F`, verde-oliva `#5A6840`, Fraunces nos títulos e Inter no texto, cantos médios e sombras suaves. Não há cores fixas no código das páginas.
- **9 seções na ordem do briefing**, além do botão flutuante, em [src/App.tsx](../src/App.tsx).
- **Produtos** em [src/data/produtos.ts](../src/data/produtos.ts). Basta trocar a lista e as fotos para usar os produtos reais.
- **Configuração única** em [src/config.ts](../src/config.ts): domínio, número, mensagens e dados de contato.
- **Pré-renderização** por script próprio, [scripts/prerender.mjs](../scripts/prerender.mjs), sem dependência nova.
- **SEO:** `lang="pt-BR"`, title, description, canonical, og:title/description/image (1200×630), Twitter card, favicon e um único `h1`.
- **Imagens:** 10 fotos do Unsplash em WebP, 2 tamanhos cada, com `srcset` e `sizes`. Todas abaixo da dobra usam `loading="lazy"`, e o hero tem preload. Total: 1,4 MB em disco, mas o navegador baixa só o tamanho certo para a tela. Créditos no rodapé.
- **Fontes no próprio site:** só o alfabeto latino e só os pesos usados (Inter 400/500/600 e Fraunces 600), 4 arquivos, cerca de 90 KB.

## 4. Pontos de atenção

1. **Tamanho do JavaScript:** 723 KB (226 KB comprimido). Quase tudo é React e a infraestrutura do Astryx (tema, camadas, animação), que a página precisa para hidratar. Não há dependência sem uso. Como o conteúdo já vem pré-renderizado, o texto aparece antes do JavaScript carregar.
2. **Fontes e o editor de temas:** o editor do Astryx só reconhece fontes de pacotes `@fontsource`, que trazem todos os pesos e alfabetos. Para manter só os pesos usados, os `@font-face` ficam em [src/fonts/atelie-fonts.css](../src/fonts/atelie-fonts.css). O script [scripts/fontes-tema.mjs](../scripts/fontes-tema.mjs) roda antes de cada build e religa esse arquivo ao tema, para o doctor conseguir comprovar o carregamento.
3. **Botão flutuante:** fica por cima do conteúdo enquanto a página rola, como todo botão flutuante, e chega a passar sobre o "Quero este" no celular (veja `celular-rolado-360.png`). No fim da página há espaço extra para ele não cobrir o rodapé.
4. **Capturas de página inteira:** nelas o cabeçalho fixo aparece no meio da imagem. É efeito da captura longa; na tela real ele fica no topo (veja `top-1280.png` e `celular-rolado-360.png`).
5. **Fotos:** "Kit 3 panos de prato bordados" usa uma foto de panos de linho sem bordado visível, porque não havia foto gratuita de pano bordado em tons naturais. "Manta de crochê" usa mantas de tricô com franjas. Ambas devem ser trocadas pelas fotos reais.

## 5. Pendências [PREENCHER]

| Item | Onde trocar |
|---|---|
| Nome definitivo e logo | `SITE_NAME` em `src/config.ts`; `index.html` (title e og) |
| Instagram, cidade e horário | `CONTATO` em `src/config.ts` |
| Cidade no title ("… em [CIDADE]") | `<title>` e `og:title` em `index.html` |
| Texto real do "Sobre" | função `Sobre` em `src/App.tsx` |
| Respostas reais das perguntas frequentes | `PERGUNTAS` em `src/App.tsx` |
| Fotos reais dos produtos | `public/img/` (nomes `<produto>-400.webp` e `-800.webp`) e `src/data/produtos.ts` |
| ~~Domínio~~ Resolvido em 28/11/2026: `https://atelie.dev-pedro.com` | `VITE_SITE_URL` em `.env` (alimenta `src/config.ts`, canonical, og, robots.txt e sitemap.xml) |
| ~~Hospedagem~~ Resolvida: Hostinger, publicada pelo GitHub Actions no branch `deploy` | ver README.md, seção Publicação |

## 6. Capturas

Mostram o site real, servido a partir do build de produção.

**Desktop (1280px), topo:**
![Topo em 1280px](capturas/top-1280.png)

**Desktop (1280px), página inteira:**
![Página inteira em 1280px](capturas/full-1280.png)

**Tablet (768px), página inteira:**
![Página inteira em 768px](capturas/full-768.png)

**Celular (360px), topo · rolado · menu aberto:**
![Celular topo](capturas/celular-topo-360.png) ![Celular rolado](capturas/celular-rolado-360.png) ![Menu aberto](capturas/menu-aberto-360.png)

**Celular (360px), página inteira:**
![Página inteira em 360px](capturas/full-360.png)

**Foco de teclado visível (Tab no menu):**
![Foco de teclado](capturas/foco-teclado-1280.png)

**Âncora "Contato" depois do clique no menu:**
![Âncora contato](capturas/ancora-contato-1280.png)
