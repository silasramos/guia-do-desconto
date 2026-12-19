# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Mudanças 1 a 6 de 7 concluídas; aguardando confirmação do usuário (e eventual link do grupo) para a Mudança 7 (última).

## Pronto
- **Mudança 1:** `Botao.astro` corrigido com `<slot />` e CSS próprio; botões da Home, `404.astro` e categorias vazias funcionando.
- **Mudança 2:** Grade `.reviews-grid` corrigida em `/reviews/`, links diretos em `/categorias/` e proteção mobile 360px.
- **Mudança 3:** Filtro `itemPublicado` (`src/data/site.ts`) ocultando exemplos sem link real no site e no sitemap.
- **Mudança 4:** `BarraCompraMobile.astro` (barra fixa no rodapé do celular) ativa em `reviews/[slug].astro` e `produtos/[slug].astro`.
- **Mudança 5:** Caixa do Veredito com selo verde e botões internos, CTAs de ação com aviso de segurança e ícone de marca no Header, Footer e Favicon.
- **Mudança 6:** Paleta **Vitrine Clara de Ofertas (Opção A)** aplicada em `BaseLayout.astro` e refinada nos cards, badges, Veredito e barra mobile.

## Falta (último bloco de melhoria)
- Mudança 7: criar seção/banner de Grupo de Ofertas (WhatsApp/Telegram) sem inventar link falso.

## Arquivos alterados nesta etapa
- `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/BadgeLoja.astro`, `src/components/CardProduto.astro`, `src/components/BarraCompraMobile.astro`, `src/pages/produtos/[slug].astro`, `src/pages/reviews/[slug].astro`, `BRIEFING.md`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
