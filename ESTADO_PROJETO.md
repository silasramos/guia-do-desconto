# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Fase 6 — Blocos 1 a 5 de 6 concluídos; aguardando confirmação do usuário para o Bloco 6.

## Pronto
- **Fase 5 (Mudanças 1 a 7):** Botões `Botao.astro`, grades mobile 360px, filtro `itemPublicado`, `BarraCompraMobile.astro`, Veredito + logo com ícone, Tema Claro e `BannerGrupoOfertas.astro`.
- **Fase 6 — Bloco 1:** Moeda brasileira (`R$ 149,90`), categorias acentuadas, páginas legais ajustadas e novo `og-default.jpg` claro.
- **Fase 6 — Bloco 2:** `SelosConfianca.astro` no topo da Home + busca instantânea na Vitrine integrada aos filtros.
- **Fase 6 — Bloco 3:** `CardReview.astro` remodelado com foto inteira (`contain` em moldura branca clicável + zoom suave), etiqueta de categoria, nota `5,0` e preço de referência `R$ 149,90`.
- **Fase 6 — Bloco 4:** Artigo completo do Pages CMS (`<Content />`) renderizado com tipografia editorial, lista automática de subtópicos e barra rápida de Índice da Análise em `reviews/[slug].astro` (com texto editorial real no `review-1.md`).
- **Fase 6 — Bloco 5:** Página de Produto (`produtos/[slug].astro`) reorganizada na ordem natural de compra (Categoria → Título → Preço em destaque → Botões → Tags → Descrição em card), com selo de compra segura e `ogImage` real.

## Falta (próximos blocos da Fase 6)
- Bloco 6: conexão automática Produto ↔ Review e seção "Continue explorando".

## Arquivos alterados nesta etapa
- `src/pages/produtos/[slug].astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
