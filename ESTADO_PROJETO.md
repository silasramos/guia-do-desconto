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
- **Último commit de referência:** b9d8551 (fix(reviews): adiciona texto nos botoes e img visivel no topo)

## Pronto

- **reviews/[slug].astro:** botões de compra trocados de componente `Botao` (slot quebrado, renderizava vazio) por `<a>` diretos com classes `.btn-compra .btn-ml` / `.btn-shopee`, texto visível "Ver no Mercado Livre" / "Ver na Shopee", nos 3 blocos: Resumo Rápido, sidebar "Onde Comprar" e rodapé; `target="_blank" rel="noopener noreferrer"` mantidos; `import Botao` removido (BadgeLoja segue no hero)
- **reviews/[slug].astro:** foto principal com `border-radius: 12px`, `max-height: 360px`, `width: auto`, `max-width: 100%`, `object-fit: contain`, centralizada — preço e Resumo Rápido sobem, mais próximos do título
- **Botões de alto contraste:** ML fundo #ffe600 com texto #1a1a1a; Shopee fundo #ee4d2d com texto #ffffff

## Alterados (esta sessão)

- `src/pages/reviews/[slug].astro`
- `ESTADO_PROJETO.md`

## Decisões de design

- CSS escopado (padrão do projeto), zero JS cliente nos botões de compra
- `<a>` diretos em vez de componente com slot — evita regressão do bug de botões vazios

## Verificação

- `astro check`: 0 erros (só hints de variáveis não usadas, pré-existentes)
- `npm run build`: passou; HTML gerado confirma botões com texto e classes, e CSS da imagem no stylesheet `dist/assets/_slug_.css`
- `git diff --stat`: 1 arquivo, +64/−41; linhas removidas conferidas uma a uma, nada fora do escopo

## Próximo passo

- Commit da correção (aguardando ordem do usuário); push fica a critério do usuário
