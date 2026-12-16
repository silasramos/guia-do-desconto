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
- **Backup/commit de referência:** 446f692 (feat: extract Header and Footer components)
- **Etapa atual:** 2.1 — Content Collections: Produtos e Reviews ✓ CONCLUÍDA

## Pronto
- Content Collections configuradas em `src/content/config.ts` com schemas Zod completos
- Coleção `produtos` (Vitrine): 6 itens de exemplo criados com frontmatter validado
- Coleção `reviews`: 2 reviews completos de exemplo criados com frontmatter validado
- Componente `CardProduto.astro` criado com suporte a loja (ML/Shopee), preço e badges
- Componente `CardReview.astro` criado com estrelas de avaliação e botões para lojas
- Home (`index.astro`) integrada com `getCollection('produtos')` e `getCollection('reviews')`
- Reviews listagem (`reviews/index.astro`) integrada com `getCollection('reviews')`
- Build passando sem erros (`npm run build`)
- Type check passando (`npx astro check` - 0 errors, 0 warnings)

## Falta
- 2.2 Componentes reutilizáveis de UI adicionais (`Botao`, `CaixaOferta`, `BadgeLoja`, etc.)
- 3.1 Home completa (refinar estilos, filtro interativo com cards reais)
- 3.2 Página Reviews/Blog (busca e filtro com cards reais)
- 3.3 Página interna de Review (`/reviews/[slug]`)
- 3.4 Página Categorias (dinâmica por categoria)
- 3.5 Página Sobre & Transparência
- 4.1 Responsividade e acessibilidade
- 4.2 SEO
- 4.3 Desempenho
- 4.4 Configuração de publicação
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/content/config.ts` — schemas Zod para produtos e reviews
- `src/content/produtos/*.md` (6 arquivos) — dados da vitrine com placeholders
- `src/content/reviews/*.md` (2 arquivos) — dados dos reviews com placeholders
- `src/components/CardProduto.astro` — card de produto da vitrine
- `src/components/CardReview.astro` — card de review com estrelas e links

## Arquivos alterados
- `astro.config.mjs` — integrando collections
- `src/pages/index.astro` — renderizando dados reais de produtos e reviews via `getCollection`
- `src/pages/reviews/index.astro` — renderizando reviews via `getCollection`
- `ESTADO_PROJETO.md` — atualizado para refletir conclusão da etapa 2.1

## Decisões de design
- Coleções utilizam formato `.md` padrão compatível com o glob loader do Astro 5
- Cards mantêm acessibilidade com textos alternativos e ARIA labels
- Badges de loja consistentes: Mercado Livre (#FFE600 / escuro) e Shopee (#EE4D2D / branco)