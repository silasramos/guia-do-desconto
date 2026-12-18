---
name: estado-projeto
description: Estado atual do projeto de site com Astro
metadata:
  type: project
---

# ESTADO_PROJETO.md

> Reescreva este arquivo inteiro a cada etapa concluída. Máximo de 30 linhas.
> Use caminhos de arquivo e nomes de componente, nunca números de linha.

- **Site:** Guia do Desconto
- **Versão do Astro:** 5.x
- **Estilo adotado:** CSS escopado (nativo Astro)
- **Último commit de referência:** 28092f7 (fix(reviews): botoes de compra diretos e imagem proporcional na pagina do review)

## Pronto

- **reviews/[slug].astro (hero 2 colunas):** hero do review agora em grid `.hero-grid` — desktop 2 colunas (5fr imagem | 7fr info, >= 768px), celular empilhado em 1 coluna
- **Coluna esquerda:** imagem do produto em caixa `.hero-imagem` com fundo #ffffff, padding leve, border-radius 12px, foto com object-fit: contain e max-height 360px (sem sobras escuras)
- **Coluna direita (`.hero-info`):** BadgeLoja + categoria + tag, título h1, descrição, estrelas/nota, preço R$ com aviso, e botões "Ver no Mercado Livre" / "Ver na Shopee" (`.btn-compra`, width auto, min-width 200px)
- **Resumo Rápido:** segue logo abaixo do hero, intocado; Prós/Contras, Veredito, sidebar Onde Comprar e rodapé com botões também intactos
- **Commit 28092f7 já enviado** (git push feito pelo usuário via CMD) e deploy no Cloudflare realizado (npx wrangler deploy); botões de compra visíveis no ar

## Alterados (esta sessão)

- `src/pages/reviews/[slug].astro`

## Decisões de design

- Grid CSS puro, sem JS; imagem à esquerda com proporção menor (5fr) que o texto (7fr)
- `.review-imagem` antigo removido do CSS junto com sua saída do HTML (mesmo elemento)

## Verificação

- `npm run build`: passou (exit 0); HTML gerado confirma hero-grid/hero-imagem/hero-botoes e CSS 2 colunas no stylesheet
- `git diff --stat`: 1 arquivo, +83/−36; linhas removidas conferidas (só hero antigo + CSS .review-imagem)

## Próximo passo

- Commit + push + wrangler deploy desta etapa do hero (aguardando ordem do usuário)
