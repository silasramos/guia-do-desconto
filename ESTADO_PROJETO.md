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
- **Backup/commit de referência:** 7b71fde (feat: setup Content Collections)
- **Etapa atual:** 2.2 — Componentes reutilizáveis de UI ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas (`src/content/config.ts`) com schemas Zod
- 6 produtos e 2 reviews de exemplo em `src/content/`
- Componentes UI criados:
  - `Botao.astro` — variants primary/outline/ghost/danger, sizes sm/md/lg, link/button
  - `CardProduto.astro` — card da vitrine com badge loja, preço, CTA
  - `CardReview.astro` — card de review com estrelas, resumo, botões ML/Shopee
  - `CaixaOferta.astro` — caixa de oferta destacada com imagem, preço, 1-2 botões
  - `BadgeLoja.astro` — badge reutilizável ML/Shopee com 3 tamanhos
  - `SectionHeader.astro` — cabeçalho de seção com título/subtítulo e alinhamento
  - `CategoriaFilter.astro` — filtro de categorias com JS inline (reutilizável)
- Home e Reviews listagem integradas com `getCollection`
- Build passando sem erros (`npm run build`)
- Type check passando (`npx astro check` - 0 errors)

## Falta
- 3.1 Home completa (refinar estilos, garantir filtro funcional com cards reais)
- 3.2 Página Reviews/Blog (busca e filtro com cards reais)
- 3.3 Página interna de Review (`/reviews/[slug]`)
- 3.4 Página Categorias (dinâmica por categoria)
- 3.5 Página Sobre & Transparência
- 4.1 Responsividade e acessibilidade
- 4.2 SEO (meta, Open Graph, sitemap, robots.txt, JSON-LD)
- 4.3 Desempenho (imagens otimizadas, zero JS desnecessário)
- 4.4 Configuração de publicação (Cloudflare Pages)
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/components/Botao.astro`
- `src/components/CaixaOferta.astro`
- `src/components/BadgeLoja.astro`
- `src/components/SectionHeader.astro`
- `src/components/CategoriaFilter.astro`

## Arquivos alterados
- `ESTADO_PROJETO.md` — atualizado para etapa 2.2 completa

## Decisões de design
- Botões usam CSS custom properties para variantes, compatíveis com tema global
- Badges de loja consistentes: ML (#FFE600/escuro), Shopee (#EE4D2D/branco)
- CategoriaFilter reutilizável via props (categorias, target selector, ativa)
- Todos componentes com estilos scoped e responsivos