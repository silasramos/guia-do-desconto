# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Polimento técnico, SEO e blindagem de placeholders concluídos; pronto em produção.

## Pronto
- Todas as páginas funcionando: Home, Produtos (`src/pages/produtos/[slug].astro`), Reviews (`src/pages/reviews/index.astro` e `[slug].astro` com hero 2 colunas), Categorias, Sobre, Privacidade, Termos e 404.
- Imagens de SEO/ícone geradas: `public/og-default.jpg` (1200x630) e `public/apple-touch-icon.png` (180x180).
- Open Graph e JSON-LD dos reviews (`src/pages/reviews/[slug].astro`) priorizam foto raster real e fazem fallback para `/og-default.jpg`, ignorando `.svg` e tokens `[[...]]`.
- Blindagem completa contra placeholders: `CardReview.astro` e `reviews/[slug].astro` ocultam botões/ofertas enquanto o link for `[[LINK_AFILIADO_...]]` e usam `imagemFundo` própria do review em vez de fallback fixo da Oster.
- Limpeza técnica: `import.meta.glob` atualizado em `CardReview.astro` (zero avisos Vite) e `astro check` zerado (`0 errors, 0 warnings, 0 hints`).
- Conteúdo real completo na Cafeteira Oster (`item-1.md` e `review-1.md`).

## Falta (conteúdo do cliente)
- Preencher no Pages CMS (ou remover) os itens de exemplo: `item-2.md` a `item-6.md` e `review-2.md`.
- Opcional: substituir logo em texto no `Header.astro` / `Footer.astro` por logo gráfico.

## Arquivos criados / alterados nesta etapa
- **Criados:** `public/apple-touch-icon.png`, `public/og-default.jpg`
- **Alterados:** `src/components/CardProduto.astro`, `src/components/CardReview.astro`, `src/pages/categorias/[slug].astro`, `src/pages/reviews/[slug].astro`, `ESTADO_PROJETO.md`

## Decisões de design
- Mantidas todas as interfaces `Props` dos cards para compatibilidade total; nenhum placeholder `[[...]]` vaza para o HTML final em `dist/`.
