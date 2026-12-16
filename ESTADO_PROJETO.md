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
- **Backup/commit de referência:** 5e864aa (feat: review individual page 3.3)
- **Etapa atual:** 3.4/3.5 — Categorias individuais + Sobre & Transparência ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas (`src/content/config.ts`) com schemas Zod
- 6 produtos e 2 reviews de exemplo em `src/content/`
- Componentes UI: `Botao`, `CardProduto`, `CardReview`, `CaixaOferta`, `BadgeLoja`, `SectionHeader`, `CategoriaFilter`
- **Home (`index.astro`) completa:** Hero, Vitrine com filtro, Reviews, Transparência
- **Reviews listagem (`reviews/index.astro`):** Busca + filtro por categoria
- **Review individual (`reviews/[slug].astro`):** Layout conversão com CTAs topo/meio/fim, WhatsApp/Copy, sidebar sticky
- **Categorias lista (`categorias/index.astro`):** Dinâmica com contagem real
- **Categoria individual (`categorias/[slug].astro`):** 4 páginas geradas (casa-cozinha, ferramentas, eletronicos, utilidades)
- **Sobre & Transparência (`sobre/index.astro`):** Metodologia, aviso afiliados, preços, contato + sidebar
- Build passando sem erros (`npm run build`) — **11 páginas geradas**
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 4.1 Responsividade e acessibilidade (revisão final)
- 4.2 SEO (sitemap, robots.txt, JSON-LD explícito para reviews)
- 4.3 Desempenho (imagens otimizadas com `astro:assets`)
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/pages/categorias/[slug].astro` — 4 páginas de categoria geradas
- `src/pages/reviews/[slug].astro` — já criado na etapa 3.3

## Arquivos alterados
- `src/pages/sobre/index.astro` — refatorada com SectionHeader + Botao
- `ESTADO_PROJETO.md` — atualizado para etapas 3.4/3.5 completas

## Decisões de design
- Categorias usam `getStaticPaths` para gerar 4 páginas estáticas
- Sobre usa `SectionHeader` padronizado e `Botao` para contatos
- Todas as páginas usam Header/Footer compartilhados
- Aviso de preço sujeito a alteração presente em todas as páginas de produto