---
name: estado-projeto
description: Estado atual do projeto de site com Astro
metadata:
  type: project
---

# ESTADO_PROJETO.md

> Reescreva este arquivo inteiro a cada etapa concluída. Máximo de 30 linhas.
> Use caminhos de arquivo e nomes de componente, nunca números de linha.

- **Site:** Achou Baratou
- **Versão do Astro:** 5.x
- **Estilo adotado:** CSS escopado (nativo Astro)
- **Backup/commit de referência:** 44be734 (feat: categoria pages 3.4 + sobre 3.5)
- **Etapa atual:** 4.2 — SEO (sitemap, robots.txt, JSON-LD) ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas (`src/content/config.ts`) com schemas Zod
- 6 produtos e 2 reviews de exemplo em `src/content/`
- Componentes UI: `Botao`, `CardProduto`, `CardReview`, `CaixaOferta`, `BadgeLoja`, `SectionHeader`, `CategoriaFilter`
- **Home (`index.astro`) completa:** Hero, Vitrine com filtro, Reviews, Transparência
- **Reviews listagem (`reviews/index.astro`):** Busca + filtro por categoria
- **Review individual (`reviews/[slug].astro`):** Layout conversão + **JSON-LD Review** estruturado
- **Categorias lista (`categorias/index.astro`):** Dinâmica com contagem real
- **Categoria individual (`categorias/[slug].astro`):** 4 páginas geradas
- **Sobre & Transparência (`sobre/index.astro`):** Metodologia, aviso afiliados, preços, contato
- **SEO completo:**
  - `@astrojs/sitemap` configurado → `sitemap-index.xml` + `sitemap-0.xml` (11 URLs)
  - `robots.txt` em `public/` → copiado para `dist/`
  - Open Graph + Twitter Cards no `BaseLayout`
  - JSON-LD `Review` schema na página individual
  - Canonical URLs em todas as páginas
- Build passando sem erros (`npm run build`) — **11 páginas geradas**
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 4.1 Responsividade e acessibilidade (revisão final)
- 4.3 Desempenho (imagens otimizadas com `astro:assets`)
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `public/robots.txt` — arquivo de robôs
- `src/pages/reviews/[slug].astro` — JSON-LD Review schema adicionado

## Arquivos alterados
- `astro.config.mjs` — integração `@astrojs/sitemap`
- `ESTADO_PROJETO.md` — atualizado para etapa 4.2 completa

## Decisões de design
- Sitemap gerado automaticamente pelo `@astrojs/sitemap` (inclui todas as rotas estáticas)
- Robots.txt permite tudo, referencia sitemap-index.xml
- JSON-LD Review schema com Product, Offer, Rating, Organization
- Canonical URLs automáticas via BaseLayout
- Open Graph + Twitter Cards em todas as páginas