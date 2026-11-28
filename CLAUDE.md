@AGENTS.md

Site de demonstração "Ateliê Raiz" (Vite + React 19 + TypeScript + Astryx 0.7.17). Briefing em BRIEFING.md, relatório em relatorio/RELATORIO.md.

- Fluxo do AGENTS.md: `npx astryx build "<ideia>"` → `npx astryx template <nome> <caminho>` → componentes.
- Antes de entregar: `npm run build` e `npx astryx doctor --built dist`.
- Tema `atelie`: mude só pelo editor (`npx astryx experimental theme editor ...`), nunca à mão em src/themes/.
- Fontes: os @font-face ficam em src/fonts/atelie-fonts.css (só latino e só os pesos usados). O editor zera src/themes/atelie/atelie.fonts.css; o `prebuild` (scripts/fontes-tema.mjs) religa o @import. Não instale @fontsource.
- Dados editáveis: src/config.ts (domínio, WhatsApp, contato) e src/data/produtos.ts. Itens [PREENCHER] estão listados no relatório.
- Pré-renderização: scripts/prerender.mjs injeta o HTML de src/entry-server.tsx no dist/index.html.
