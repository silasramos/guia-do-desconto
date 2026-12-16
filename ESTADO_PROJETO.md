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
- **Backup/commit de referência:** 5688385 (initial commit)
- **Etapa atual:** 1.3 — Cabeçalho, rodapé e navegação ✓ CONCLUÍDA

## Pronto
- Header.astro criado com navegação responsiva (desktop + mobile)
- Footer.astro criado com layout grid adaptativo
- Header e Footer integrados em todas as páginas (Home, Reviews, Categorias, Sobre, 404)
- Código duplicado de footer removido de 5 páginas
- JavaScript do menu mobile funcional (toggle, fechamento com Escape)
- Build passando sem erros (`npm run build`)
- Type check passando (`npx astro check` - 0 errors)
- Componentes acessíveis (aria-label, aria-pressed, screen reader text)

## Falta
- 1.2 Layout base e identidade visual (refinar BaseLayout, componentes Header/Footer)
- 2.1 Content Collections: Produtos e Reviews
- 2.2 Componentes reutilizáveis de UI
- 2.3 Conteúdo inicial (placeholders)
- 3.1 Home completa
- 3.2 Página Reviews/Blog (listagem)
- 3.3 Página interna de Review
- 3.4 Página Categorias
- 3.5 Página Sobre & Transparência
- 4.1 Responsividade e acessibilidade
- 4.2 SEO
- 4.3 Desempenho
- 4.4 Configuração de publicação
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos criados
- `src/components/Header.astro` — navegação com toggle mobile
- `src/components/Footer.astro` — rodapé reutilizável

## Arquivos alterados
- `src/pages/index.astro` — import Header/Footer, removido código duplicado
- `src/pages/reviews/index.astro` — import Header/Footer, removido código duplicado
- `src/pages/categorias/index.astro` — import Header/Footer, removido código duplicado
- `src/pages/sobre/index.astro` — import Header/Footer, removido código duplicado
- `src/pages/404.astro` — import Header/Footer, removido código duplicado

## Decisões de design
- Header: navegação fixa no topo, toggle hamburger para mobile
- Footer: grid 3-colunas em desktop, stack em mobile
- Badge ML amarelo (#FFE600), Badge Shopee vermelho (#EE4D2D)