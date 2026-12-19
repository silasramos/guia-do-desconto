# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Fase 6 concluída (Blocos 1 a 6 de 6). Próximo passo depende apenas de novos conteúdos no Pages CMS ou link de Grupo VIP.

## Pronto
- **Fase 5 (Mudanças 1 a 7):** Botões `Botao.astro`, grades mobile 360px, filtro `itemPublicado`, `BarraCompraMobile.astro`, Veredito + logo com ícone, Tema Claro e `BannerGrupoOfertas.astro`.
- **Fase 6 — Bloco 1:** Moeda brasileira (`R$ 149,90`), categorias acentuadas, páginas legais ajustadas e novo `og-default.jpg` claro.
- **Fase 6 — Bloco 2:** `SelosConfianca.astro` no topo da Home + busca instantânea na Vitrine integrada aos filtros.
- **Fase 6 — Bloco 3:** `CardReview.astro` remodelado com foto inteira (`contain` em moldura branca clicável + zoom suave), etiqueta de categoria, nota `5,0` e preço de referência `R$ 149,90`.
- **Fase 6 — Bloco 4:** Artigo completo do Pages CMS (`<Content />`) renderizado com tipografia editorial, lista automática de subtópicos e barra rápida de Índice da Análise em `reviews/[slug].astro` (com texto editorial real no `review-1.md`).
- **Fase 6 — Bloco 5:** Página de Produto (`produtos/[slug].astro`) reorganizada na ordem natural de compra (Categoria → Título → Preço em destaque → Botões → Tags → Descrição em card), com selo de compra segura e `ogImage` real.
- **Fase 6 — Bloco 6:** Conexão automática Produto ↔ Review (`mesmoProduto` em `src/data/site.ts`) e componente `ContinueExplorando.astro` nas páginas de Produto, Review e Categoria.
- **Revisão Mobile (360px):** Menu hambúrguer corrigido (`Header.astro` removendo `hidden`, com botão fechar `44x44px` e trava de scroll), botões de loja mais confortáveis no celular (`BotoesLoja.astro`) e proteção contra estouro lateral na ficha do review.

## Falta (apenas pendências de dados reais)
- Preencher no Pages CMS (quando desejar publicar) os exemplos `item-2.md` a `item-6.md` e `review-2.md`.
- Informar link real do Grupo de Ofertas (WhatsApp/Telegram) e redes sociais em `src/data/site.ts`, quando criar.

## Arquivos alterados nesta etapa
- `src/data/site.ts`, `src/components/ContinueExplorando.astro`, `src/pages/produtos/[slug].astro`, `src/pages/reviews/[slug].astro`, `src/pages/categorias/[slug].astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
