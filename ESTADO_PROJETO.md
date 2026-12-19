# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Mudanças 1 a 5 de 7 concluídas; aguardando escolha e confirmação do usuário para a Mudança 6 (paleta de cores).

## Pronto
- **Mudança 1:** `Botao.astro` corrigido com `<slot />` e CSS próprio; botões da Home, `404.astro` e categorias vazias funcionando.
- **Mudança 2:** Grade `.reviews-grid` corrigida em `/reviews/`, links diretos em `/categorias/` e proteção mobile 360px.
- **Mudança 3:** Filtro `itemPublicado` (`src/data/site.ts`) ocultando exemplos sem link real no site e no sitemap.
- **Mudança 4:** `BarraCompraMobile.astro` (barra fixa no rodapé do celular) ativa em `reviews/[slug].astro` e `produtos/[slug].astro`.
- **Mudança 5:** Caixa do Veredito redesenhada com selo verde e botões de compra internos; CTAs atualizados para *"Oferta no ML ↗"* / *"Ver oferta no Mercado Livre ↗"* com micro-aviso de segurança; ícone vetorial adicionado em `Header.astro`, `Footer.astro` e `public/favicon.svg`.

## Falta (próximos blocos de melhoria)
- Mudança 6: escolha e ajuste da paleta de cores (Tema Claro de ofertas vs. Tema Escuro refinado).
- Mudança 7: seção/banner de Grupo de Ofertas (WhatsApp/Telegram).

## Arquivos alterados nesta etapa
- `public/favicon.svg`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/CardProduto.astro`, `src/components/CardReview.astro`, `src/components/BotoesLoja.astro`, `src/pages/reviews/[slug].astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
