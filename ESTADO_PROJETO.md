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
- **Backup/commit de referência:** 7322359 (feat: image optimization 4.3)
- **Etapa atual:** 4.4 — Configuração de publicação (Cloudflare Pages) ✓ CONCLUÍDA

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
- **Imagens otimizadas (`astro:assets` + `sharp`):** WebP/AVIF + srcset automático
- **Cloudflare Pages configurado:**
  - `@astrojs/cloudflare@12` adapter instalado
  - `astro.config.mjs` com `adapter: cloudflare({ imageService: 'compile' })`
  - `output: 'static'` para geração 100% estática
  - `wrangler.toml` com headers de cache, segurança e redirects
  - Build gera `_worker.js` + `dist/` pronto para deploy
- Build passando sem erros (`npm run build`) — **11 páginas estáticas geradas**
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `wrangler.toml` — configuração Cloudflare Pages (headers, cache, segurança)
- `src/assets/produtos/*.svg` (6 placeholders)
- `src/assets/reviews/*.svg` (2 placeholders)

## Arquivos alterados
- `astro.config.mjs` — adapter Cloudflare + static output
- `src/components/CardProduto.astro` — usa `<Image />` do `astro:assets`
- `src/content/config.ts` — schema imagem string para import path
- `src/content/produtos/*.md` — imagens em `@/assets/produtos/`
- `src/content/reviews/*.md` — `imagemFundo` em `@/assets/reviews/`
- `package.json` — `@astrojs/cloudflare@12` + `sharp` adicionados
- `ESTADO_PROJETO.md` — atualizado para etapa 4.4 completa

## Decisões de design
- **Static output** (`output: 'static'`) — zero server runtime, máximo performance
- `imageService: 'compile'` — otimiza imagens no build (sharp no build, não no runtime)
- `wrangler.toml` com headers: cache imutável para `/assets/`, headers de segurança (CSP-like)
- KV binding `SESSION` opcional (apenas se usar sessões no futuro)
- Deploy: conectar repo no Cloudflare Pages → detecta Astro automaticamente