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
- **Backup/commit de referência:** c84715d (feat: add reusable UI components)
- **Etapa atual:** 3.1 — Home completa ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas (`src/content/config.ts`) com schemas Zod
- 6 produtos e 2 reviews de exemplo em `src/content/`
- Componentes UI criados: `Botao`, `CardProduto`, `CardReview`, `CaixaOferta`, `BadgeLoja`, `SectionHeader`, `CategoriaFilter`
- **Home (`index.astro`) completa:**
  - Hero compacto com proposta de valor + CTAs usando `Botao`
  - Vitrine de Achados com `SectionHeader` + `CategoriaFilter` (filtro funcional)
  - Grid de produtos renderizado via `CardProduto` com dados reais
  - Últimos Reviews (3) renderizados via `CardReview` com dados reais
  - Botão "Ver Todos os Reviews" usando `Botao`
  - Bloco de transparência + redes sociais (placeholders)
- **Reviews listagem (`reviews/index.astro`) atualizada:**
  - `SectionHeader` + busca + `CategoriaFilter` (filtro funcional)
  - Grid de todos os reviews via `CardReview`
- **Categorias (`categorias/index.astro`) dinâmica:**
  - Contagem real de produtos por categoria via `getCollection`
  - Cards com ícone, descrição, contagem e `Botao`
- Build passando sem erros (`npm run build`)
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 3.2 Página Reviews/Blog (já funcional, falta página individual)
- 3.3 Página interna de Review (`/reviews/[slug]`)
- 3.4 Página Categorias (já funcional, falta páginas individuais `/categorias/[slug]/`)
- 3.5 Página Sobre & Transparência
- 4.1 Responsividade e acessibilidade
- 4.2 SEO (meta, Open Graph, sitemap, robots.txt, JSON-LD)
- 4.3 Desempenho (imagens otimizadas, zero JS desnecessário)
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/components/CategoriaFilter.astro`, `SectionHeader.astro`, `Botao.astro`, `CaixaOferta.astro`, `BadgeLoja.astro`

## Arquivos alterados
- `src/pages/index.astro` — refatorada completa com componentes reutilizáveis
- `src/pages/reviews/index.astro` — usa `SectionHeader` + `CategoriaFilter`
- `src/pages/categorias/index.astro` — dinâmica com contagem real
- `src/content/config.ts` — adicionado `verdito` e `imagemFundo` ao schema reviews
- `src/content/reviews/*.md` — adicionado campos `verdito` e `imagemFundo`
- `ESTADO_PROJETO.md` — atualizado para etapa 3.1 completa

## Decisões de design
- `CategoriaFilter` reutilizável via props (`ativa`, `alvo` selector)
- `SectionHeader` padroniza cabeçalhos de seção em todas as páginas
- `Botao` substitui classes `.btn` manuais — dual mode link/button
- Filtro JS inline nos componentes — zero JS global desnecessário
- Spread props evitado em favor de props explícitas (TypeScript strict)