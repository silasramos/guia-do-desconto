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
- **Backup/commit de referência:** b42ac9c (feat: SEO complete 4.2)
- **Etapa atual:** 4.1 — Responsividade e acessibilidade ✓ CONCLUÍDA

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
- **Acessibilidade:**
  - Skip link no BaseLayout (`#main-content`)
  - `main id="main-content"` em todas as páginas
  - ARIA labels, `aria-current`, `aria-expanded`, `aria-pressed`
  - Focus visible em botões, links, inputs
  - Menu mobile com Escape para fechar
  - HTML semântico (article, section, aside, nav, header, footer, dl/dt/dd)
  - Alt text em imagens (placeholder onde faltam)
- **Responsividade:**
  - Grid fluido (auto-fill minmax) em todos os grids
  - Breakpoints 768px/900px/1024px consistentes
  - Menu hamburger funcional no mobile
  - Tipografia clamp() fluida
- Build passando sem erros (`npm run build`) — **11 páginas geradas**
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 4.3 Desempenho (imagens otimizadas com `astro:assets`)
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos alterados
- `src/layouts/BaseLayout.astro` — skip link adicionado
- Todas as páginas: `main id="main-content"` adicionado
- `ESTADO_PROJETO.md` — atualizado para etapa 4.1 completa

## Decisões de design
- Skip link padrão WCAG 2.1 para navegação por teclado
- Focus visible com outline offset para todos os elementos interativos
- ARIA attributes completos em componentes interativos
- Mobile-first com breakpoints consistentes
- Grid responsivo sem media queries complexas (auto-fill minmax)