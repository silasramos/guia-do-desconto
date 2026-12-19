# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Fase 6 — Blocos 1 e 2 de 6 concluídos; aguardando confirmação do usuário para o Bloco 3.

## Pronto
- **Fase 5 (Mudanças 1 a 7):** Botões `Botao.astro`, grades mobile 360px, filtro `itemPublicado`, `BarraCompraMobile.astro`, Veredito + logo com ícone, Tema Claro e `BannerGrupoOfertas.astro`.
- **Fase 6 — Bloco 1:** Moeda brasileira (`R$ 149,90`), categorias acentuadas, páginas legais ajustadas e novo `og-default.jpg` claro.
- **Fase 6 — Bloco 2:** Criado `src/components/SelosConfianca.astro` no topo da Home + selo editorial no Hero + busca instantânea na Vitrine integrada aos filtros de categoria (com botão *"Ver todos os achados"*).

## Falta (próximos blocos da Fase 6)
- Bloco 3: foto inteira sem corte (`contain` em caixa branca com zoom suave), categoria e preço no `CardReview.astro`.
- Bloco 4: renderizar texto completo do CMS (`<Content />`) e índice clicável na página de Review.
- Bloco 5: ordem persuasiva de compra na página de Produto (`produtos/[slug].astro`).
- Bloco 6: conexão automática Produto ↔ Review e seção "Continue explorando".

## Arquivos criados / alterados nesta etapa
- **Criado:** `src/components/SelosConfianca.astro`
- **Alterados:** `src/layouts/BaseLayout.astro`, `src/components/CardProduto.astro`, `src/pages/index.astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
