# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Fase 6 — Blocos 1, 2 e 3 de 6 concluídos; aguardando confirmação do usuário para o Bloco 4.

## Pronto
- **Fase 5 (Mudanças 1 a 7):** Botões `Botao.astro`, grades mobile 360px, filtro `itemPublicado`, `BarraCompraMobile.astro`, Veredito + logo com ícone, Tema Claro e `BannerGrupoOfertas.astro`.
- **Fase 6 — Bloco 1:** Moeda brasileira (`R$ 149,90`), categorias acentuadas, páginas legais ajustadas e novo `og-default.jpg` claro.
- **Fase 6 — Bloco 2:** `SelosConfianca.astro` no topo da Home + busca instantânea na Vitrine integrada aos filtros.
- **Fase 6 — Bloco 3:** `CardReview.astro` remodelado com foto inteira (`contain` em moldura branca clicável + zoom suave), etiqueta de categoria, nota `5,0` e preço de referência `R$ 149,90`.

## Falta (próximos blocos da Fase 6)
- Bloco 4: renderizar texto completo do CMS (`<Content />`) e barra de Índice da Análise na página de Review.
- Bloco 5: ordem persuasiva de compra na página de Produto (`produtos/[slug].astro`).
- Bloco 6: conexão automática Produto ↔ Review e seção "Continue explorando".

## Arquivos alterados nesta etapa
- `src/components/CardReview.astro`, `src/components/CardProduto.astro`, `src/pages/index.astro`, `src/pages/reviews/index.astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
