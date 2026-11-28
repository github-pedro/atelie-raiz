# BRIEFING — Site de demonstração: loja de produtos artesanais

> Leia este arquivo inteiro antes de construir. Siga o AGENTS.md (regras do Astryx) e use cada critério de aceite como teste ao final.
> Itens marcados com [PREENCHER] ainda não foram definidos: use o texto provisório indicado e liste-os no relatório final. Nunca invente depoimentos, avaliações, números de vendas ou prêmios.

## 1. Visão geral

- **Site:** Ateliê Raiz (nome fictício para a demonstração) [PREENCHER: nome definitivo, se houver cliente real]
- **Tipo:** vitrine/catálogo de produtos artesanais. **Não é e-commerce:** não tem carrinho nem pagamento online.
- **Objetivo:** apresentar os produtos e levar o visitante a fazer o pedido pelo WhatsApp.
- **Público:** moradores da cidade e da região que procuram presentes, decoração e peças feitas à mão. A maioria acessa pelo celular, vindo do Instagram.
- **Uso comercial:** é o site de portfólio para mostrar a pequenas empresas o tipo de site que eu entrego.

## 2. Ação principal (CTA)

- **Ação:** "Pedir pelo WhatsApp"
- **Destino:** `https://wa.me/5561993840466?text=<mensagem codificada com encodeURIComponent>`
- **Mensagem geral:** `Olá! Vim pelo site do Ateliê Raiz e gostaria de fazer um pedido.`
- **Mensagem por produto:** `Olá! Tenho interesse no produto: <NOME DO PRODUTO>. Ainda está disponível?`
- Os links abrem em nova aba (`target="_blank" rel="noopener"`).

## 3. Seções (página única, nesta ordem)

1. **Cabeçalho fixo:** logo em texto, menu de âncoras (Produtos, Sobre, Como pedir, Contato) e um botão pequeno "Pedir pelo WhatsApp". No celular, o menu vira um menu recolhível.
2. **Hero:** título "Peças feitas à mão, com carinho e história", subtítulo de 1–2 linhas sobre o artesanato local, CTA principal e uma foto em destaque.
3. **Categorias:** 4 cartões que levam à seção Produtos já filtrada: Cerâmica, Têxteis e crochê, Velas e aromas, Decoração.
4. **Produtos:** grade com 8 produtos de demonstração (2 por categoria). Cada cartão mostra foto, nome, descrição curta, preço e o botão "Quero este", que abre o WhatsApp com a mensagem do produto. Inclua um filtro por categoria.
5. **Sobre o ateliê:** 2 parágrafos sobre a história e o processo artesanal, com uma foto. Texto provisório, marcado [PREENCHER] para o texto real.
6. **Como pedir:** 3 passos: (1) escolha a peça, (2) chame no WhatsApp, (3) combine entrega ou retirada.
7. **Perguntas frequentes:** 4 perguntas em acordeão (prazo de produção, entrega, encomendas personalizadas, formas de pagamento). As respostas ficam como [PREENCHER] com texto provisório neutro.
8. **Contato e rodapé:** WhatsApp (61) 99384-0466, Instagram [PREENCHER], cidade [PREENCHER], horário de atendimento [PREENCHER] e o ano atual.
9. **Botão flutuante do WhatsApp:** fixo no canto inferior direito, em todas as telas, sem cobrir conteúdo importante.

**Fora do escopo:** depoimentos de clientes (não existem clientes reais), blog, área de login, carrinho e pagamento.

## 4. Produtos de demonstração (dados fictícios)

Guarde os produtos em um arquivo de dados separado (ex.: `src/data/produtos.ts`), para que seja fácil trocar pelos produtos reais.

| Produto | Categoria | Preço |
|---|---|---|
| Vaso de cerâmica rústico | Cerâmica | R$ 89,00 |
| Conjunto de 2 canecas esmaltadas | Cerâmica | R$ 120,00 |
| Manta de crochê | Têxteis e crochê | R$ 210,00 |
| Kit 3 panos de prato bordados | Têxteis e crochê | R$ 65,00 |
| Vela aromática de lavanda | Velas e aromas | R$ 45,00 |
| Difusor de varetas | Velas e aromas | R$ 59,00 |
| Quadro em macramê | Decoração | R$ 150,00 |
| Cesto de fibra natural | Decoração | R$ 98,00 |

Os preços são fictícios. Coloque um aviso discreto no rodapé: "Site de demonstração — produtos e preços ilustrativos".

**Fotos:** use imagens de banco livre (ex.: Unsplash) com crédito, ou placeholders do mesmo tamanho. Todas precisam de `alt` descritivo. [PREENCHER: fotos reais]

## 5. Identidade visual

- **Clima:** acolhedor, natural, feito à mão. Nada de visual "corporativo".
- **Paleta sugerida** (criar um tema Astryx próprio, sem cores fixas no código):
  - fundo creme `#F7F1E8`
  - texto marrom-escuro `#3B2A20`
  - terracota (CTA/destaques) `#C0623B`
  - verde-oliva (apoio) `#6B7A4B`
- **Fontes:** uma serifada para títulos (ex.: Fraunces) e uma sem serifa para o texto (ex.: Inter).
- **Cantos:** arredondados médios. Sombras suaves.
- **Logo:** só o nome em texto, na fonte dos títulos. [PREENCHER: logo real]
- Confira o contraste AA do texto sobre o creme e do texto branco sobre a terracota. Se não passar, escureça a terracota.

## 6. Requisitos

**Funcionais**
- RF-01: Todo CTA abre `wa.me/5561993840466` com a mensagem correta, codificada.
- RF-02: O botão "Quero este" de cada produto envia o nome daquele produto na mensagem.
- RF-03: O filtro de categorias mostra só os produtos da categoria escolhida e tem a opção "Todos".
- RF-04: Os links do menu rolam suavemente até a seção certa, com o cabeçalho fixo sem cobrir o título.
- RF-05: O acordeão das perguntas frequentes funciona com mouse e teclado.

**Não funcionais**
- RNF-01 Responsivo: nada de rolagem horizontal em 360px, 768px e 1280px.
- RNF-02 SEO: pré-renderizar o HTML no build, para que o conteúdo apareça sem JavaScript. Também incluir: `<html lang="pt-BR">`; title "Ateliê Raiz — Artesanato feito à mão em [CIDADE]"; meta description; og:title, og:description e og:image; favicon; um único `h1`.
- RNF-03 Desempenho: imagens em WebP com tamanho certo e `loading="lazy"` abaixo da dobra. Nenhuma dependência sem uso.
- RNF-04 Acessibilidade: contraste AA, foco visível, navegação completa por teclado, `aria-label` nos botões que só têm ícone.
- RNF-05 Versão do Astryx fixa no package.json (sem `^`).

## 7. Critérios de aceite (verificar um por um antes de entregar)

- CA-01: Em 360px, 768px e 1280px, todas as seções aparecem sem rolagem horizontal e sem texto cortado.
- CA-02: O CTA do hero, o do cabeçalho e o flutuante abrem o WhatsApp do número (61) 99384-0466 com a mensagem geral.
- CA-03: O "Quero este" do "Vaso de cerâmica rústico" abre o WhatsApp com "Tenho interesse no produto: Vaso de cerâmica rústico".
- CA-04: Filtrar por "Velas e aromas" mostra exatamente 2 produtos, e "Todos" volta a mostrar 8.
- CA-05: O console do navegador não tem erros, e a aba de rede não tem nenhum 404.
- CA-06: O `dist/index.html` gerado pelo build já contém os textos do hero e dos produtos (prova da pré-renderização).
- CA-07: `npm run build` e `astryx doctor --built dist` passam sem falhas.
- CA-08: Só com Tab e Enter dá para chegar a todos os botões, ao menu e ao acordeão, sempre com o foco visível.

## 8. Pendências [PREENCHER]

- Nome definitivo, logo e Instagram
- Cidade e horário de atendimento
- Texto real do "Sobre"
- Respostas reais das perguntas frequentes
- Fotos reais dos produtos
- Onde hospedar (sugestão: Vercel, Netlify ou Cloudflare Pages, que têm plano gratuito)

## 9. Ordem de trabalho

1. Confirmar este briefing e listar dúvidas antes de codar.
2. Rodar `astryx build` com a ideia, escolher o template e criar o tema da seção 5.
3. Construir as seções na ordem, com os produtos vindos de `src/data/produtos.ts`.
4. Configurar a pré-renderização.
5. Testar todos os critérios da seção 7 e entregar um relatório: o que passou, o que falhou e as pendências.
