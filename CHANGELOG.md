# CHANGELOG.md — Guia do Desconto

- 2026-12-19: Criação das imagens `og-default.jpg` e `apple-touch-icon.png`, limpeza de avisos do build e blindagem de links provisórios.
- 2026-12-19: Mudança 1 — correção do `Botao.astro` (`<slot />` e CSS próprio) exibindo os botões da Home, 404 e categorias vazias.
- 2026-12-19: Mudança 2 — grade responsiva em `/reviews/`, proteção mobile 360px nas grades e links diretos para `/categorias/[slug]/`.
- 2026-12-19: Mudança 3 — filtro automático (`src/data/site.ts`) ocultando itens de exemplo sem link real na vitrine, categorias, reviews e sitemap.
- 2026-12-19: Mudança 4 — barra fixa de compra no celular (`BarraCompraMobile.astro`) adicionada nas páginas de Review e Produto.
- 2026-12-19: Mudança 5 — Veredito redesenhado com botões internos, textos de oferta mais fortes com selo de compra segura e ícone de marca no Header, Footer e Favicon.
- 2026-12-19: Mudança 6 — migração para a paleta Vitrine Clara de Ofertas (Opção A) com contraste AA/AAA, selos verdes e sombras suaves.
- 2026-12-19: Mudança 7 — adição do `BannerGrupoOfertas.astro` na Home e nos Reviews com estado neutro "em breve" preparado para WhatsApp e Telegram em `src/data/site.ts`.
- 2026-12-19: Ajuste de transparência em `/sobre/` e na Home explicando a metodologia real baseada em pesquisa e IA (sem teste físico).
- 2026-12-19: Fase 6 (Bloco 1) — preços formatados em `R$` com vírgula, categorias acentuadas, links/datas legais ajustados e `og-default.jpg` no Tema Claro.
- 2026-12-19: Fase 6 (Bloco 2) — faixa de 3 selos de confiança (`SelosConfianca.astro`) no Hero e busca instantânea integrada ao filtro da Vitrine na Home.
- 2026-12-19: Fase 6 (Bloco 3) — `CardReview.astro` com foto inteira em moldura branca, zoom suave, etiqueta de categoria, nota e preço de referência.
- 2026-12-19: Fase 6 (Bloco 4) — renderização do artigo completo do Pages CMS (`<Content />`) com sumário de tópicos e barra rápida de Índice da Análise em `reviews/[slug].astro`.
- 2026-12-19: Fase 6 (Bloco 5) — reorganização da página de Produto (`produtos/[slug].astro`) na ordem natural de compra (Categoria → Título → Preço em destaque → Botões → Descrição).
- 2026-12-19: Fase 6 (Bloco 6) — conexão automática Produto ↔ Review (`mesmoProduto` em `src/data/site.ts`) e seção `ContinueExplorando.astro` nas páginas de Produto, Review e Categoria.
- 2026-12-19: Correção mobile — conserto do menu hambúrguer (`hidden` + botão fechar e trava de scroll em `Header.astro`), botões de loja confortáveis em 360px (`BotoesLoja.astro`) e proteção de largura na ficha de review.
- 2026-12-22: Importação do lote `2026-12-22_10-54-58` do robô — adicionados 8 novos produtos na Vitrine, 8 reviews completos no padrão editorial do site e suas imagens otimizadas.
- 2026-12-22: Compactação do Hero na Home (`src/pages/index.astro`) e movimentação dos 3 selos de confiança para acima do rodapé, destacando a Vitrine de Achados acima da dobra no desktop e celular.
