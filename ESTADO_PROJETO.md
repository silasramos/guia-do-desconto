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
- **Backup/commit de referência:** e72bd4d (feat: complete Home page 3.1)
- **Etapa atual:** 3.3 — Página interna de Review (/reviews/[slug]) ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas (`src/content/config.ts`) com schemas Zod
- 6 produtos e 2 reviews de exemplo em `src/content/`
- Componentes UI: `Botao`, `CardProduto`, `CardReview`, `CaixaOferta`, `BadgeLoja`, `SectionHeader`, `CategoriaFilter`
- **Home (`index.astro`) completa:** Hero, Vitrine com filtro, Reviews, Transparência
- **Reviews listagem (`reviews/index.astro`):** Busca + filtro por categoria
- **Categorias (`categorias/index.astro`):** Dinâmica com contagem real
- **Review individual (`reviews/[slug].astro`) COMPLETA:**
  - Hero com título, categoria, estrelas, preço, aviso
  - Caixa de Resumo no TOPO com veredito + 2 botões afiliados + WhatsApp/Copiar link
  - Prós/Contras lado a lado com ícones SVG
  - Veredito destacado em caixa laranja
  - Informações do produto (dl/dt/dd)
  - Sidebar fixa com botões de compra + transparência
  - Caixa de Resumo no RODAPÉ com botões afiliados
  - JSON-LD implícito via meta tags do BaseLayout
- Build passando sem erros (`npm run build`) — 7 páginas geradas
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 3.4 Páginas individuais de Categoria (`/categorias/[slug]/`)
- 3.5 Página Sobre & Transparência
- 4.1 Responsividade e acessibilidade (revisão final)
- 4.2 SEO (sitemap, robots.txt, JSON-LD explícito para reviews)
- 4.3 Desempenho (imagens otimizadas com `astro:assets`)
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/pages/reviews/[slug].astro` — página de review individual completa

## Arquivos alterados
- `src/components/Botao.astro` — `children` aceita `any` para suportar JSX children
- `ESTADO_PROJETO.md` — atualizado para etapa 3.3 completa

## Decisões de design
- Página de review otimizada para conversão: CTAs no topo, meio e rodapé
- Compartilhamento nativo: WhatsApp (wa.me) + Clipboard API
- Sidebar sticky com ofertas fixas durante scroll
- Aviso de preço sujeito a alteração em múltiplos pontos
- Estrutura semântica: article, section, aside, dl/dt/dd
- BadgeLoja reutilizado nos botões para identidade visual consistente