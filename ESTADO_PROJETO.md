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
- **Backup/commit de referência:** 6bb0a89 (feat: accessibility 4.1)
- **Etapa atual:** 4.3 — Desempenho (imagens otimizadas com `astro:assets`) ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas (`src/content/config.ts`) com schemas Zod
- 6 produtos e 2 reviews de exemplo em `src/content/`
- Componentes UI: `Botao`, `CardProduto`, `CardReview`, `CaixaOferta`, `BadgeLoja`, `SectionHeader`, `CategoriaFilter`
- **Home (`index.astro`) completa:** Hero, Vitrine com filtro, Reviews, Transparência
- **Reviews listagem (`reviews/index.astro`):** Busca + filtro por categoria
- **Review individual (`reviews/[slug].astro`):** Layout conversão + JSON-LD Review
- **Categorias lista (`categorias/index.astro`):** Dinâmica com contagem real
- **Categoria individual (`categorias/[slug].astro`):** 4 páginas geradas
- **Sobre & Transparência (`sobre/index.astro`):** Metodologia, aviso afiliados, preços, contato
- **SEO completo:** sitemap, robots.txt, JSON-LD, Open Graph, canonical
- **Acessibilidade:** skip link, ARIA, focus visible, semantic HTML
- **Responsividade:** grids fluidos, breakpoints consistentes, clamp()
- **Imagens otimizadas (`astro:assets` + `sharp`):**
  - 6 imagens de produtos em `src/assets/produtos/` (SVG placeholders)
  - 2 imagens de reviews em `src/assets/reviews/` (SVG placeholders)
  - `CardProduto.astro` usa `<Image />` com `width/height` + `loading="lazy"`
  - Build gera WebP/AVIF + srcset automático
  - Imports via `@/assets/...` mapeados no componente
- Build passando sem erros (`npm run build`) — **11 páginas geradas + imagens otimizadas**
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/assets/produtos/*.svg` (6 placeholders)
- `src/assets/reviews/*.svg` (2 placeholders)

## Arquivos alterados
- `src/components/CardProduto.astro` — usa `<Image />` do `astro:assets` com imports
- `src/content/config.ts` — schema imagem continua string (caminho para import)
- `src/content/produtos/*.md` — imagens apontam para `@/assets/produtos/*.svg`
- `src/content/reviews/*.md` — `imagemFundo` aponta para `@/assets/reviews/*.svg`
- `package.json` — `sharp` adicionado
- `ESTADO_PROJETO.md` — atualizado para etapa 4.3 completa

## Decisões de design
- Placeholders em SVG (leves, escaláveis) — cliente substitui por JPG/PNG reais
- Import map no `CardProduto.astro` para resolver caminhos `@/assets/...`
- `<Image />` com `width/height` fixos para evitar CLS + `loading="lazy"`
- Build otimiza: gera WebP/AVIF + múltiplos tamanhos via srcset
- SVG pass-through (já otimizado) — sem recompressão desnecessária