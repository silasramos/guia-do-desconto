# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Fase 6 — Bloco 1 de 6 concluído; aguardando confirmação do usuário para o Bloco 2.

## Pronto
- **Fase 5 (Mudanças 1 a 7):** Botões `Botao.astro`, grades mobile 360px, filtro `itemPublicado`, `BarraCompraMobile.astro`, Veredito + logo com ícone, Tema Claro e `BannerGrupoOfertas.astro` + metodologia IA transparente em `/sobre/`.
- **Fase 6 — Bloco 1:** Moeda brasileira (`formatarMoeda` -> `R$ 149,90`), nomes acentuados das categorias (`nomeCategoria`), correção de links/datas em Privacidade e Termos, e novo `public/og-default.jpg` no Tema Claro.

## Falta (próximos blocos da Fase 6)
- Bloco 2: faixa de 3 selos de confiança no Hero + busca instantânea na Vitrine da Home.
- Bloco 3: foto inteira sem corte (`contain` em caixa branca), categoria e preço no `CardReview.astro`.
- Bloco 4: renderizar texto completo do CMS (`<Content />`) e índice clicável na página de Review.
- Bloco 5: ordem persuasiva de compra na página de Produto (`produtos/[slug].astro`).
- Bloco 6: conexão automática Produto ↔ Review e seção "Continue explorando".

## Arquivos alterados nesta etapa
- `src/data/site.ts`, `src/components/CardProduto.astro`, `src/components/BarraCompraMobile.astro`, `src/pages/produtos/[slug].astro`, `src/pages/reviews/[slug].astro`, `src/pages/politica-privacidade.astro`, `src/pages/termos-uso.astro`, `public/og-default.jpg`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
