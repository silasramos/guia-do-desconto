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
- **Último commit de referência:** 0874d3d (feat(reviews): hero do review em 2 colunas com caixa branca na foto) — push OK; deploy Cloudflare pendente (bloqueado, usuário roda npx wrangler deploy)

## Pronto

- **reviews/[slug].astro (hero 2 colunas):** hero em grid — desktop 2 colunas (5fr imagem | 7fr info, >= 768px), celular 1 coluna; imagem em caixa branca #ffffff, padding, border-radius 12px, object-fit contain; direita com badge/categoria/título/descrição/nota/preço/botões .btn-compra
- **CardReview.astro (miniaturas):** resolução de imagem refeita — glob em `../assets/reviews/*` E `../assets/produtos/*`, resolve pelo nome do arquivo (ignora prefixo "@/assets/..."), ignora tokens "[[...]]" do CMS; corrige miniatura da Oster na home (era placeholder SVG)
- **index.astro (home):** agora repassa `imagens={review.data.imagens}` ao CardReview (faltava)

## Alterados (esta sessão, não commitados)

- `src/components/CardReview.astro`
- `src/pages/index.astro`
- `ESTADO_PROJETO.md`

## Decisões de design

- Miniatura: `imagens[0]` -> `imagemFundo` -> sem imagem; mesma técnica de resolução da página [slug].astro

## Verificação

- `npm run build`: passou (exit 0); home gerada mostra foto real da cafeteira no card Oster
- Card "Jogo Panelas" fica SEM imagem: review-2.md tem `imagens: ["[[IMAGENS_PRODUTOS]]"]` (token não preenchido pelo CMS) e links de afiliado também como token — conteúdo a preencher no CMS

## Próximo passo

- Commit/push das miniaturas + `npx wrangler deploy` (bloqueado na sessão; usuário pode rodar via CMD)
- Usuário preencher review-2.md no CMS (imagens reais e links de afiliado)
