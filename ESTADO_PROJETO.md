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
- **Último commit de referência:** 717f857 (fix: reviews)

## Pronto

- **CardProduto.astro:** botões individuais de marketplace (Mercado Livre e/ou Shopee) dentro de cada card, um por link preenchido, escondendo automaticamente o botão da loja cujo link estiver vazio; `target="_blank" rel="noopener noreferrer nofollow"` nos links externos
- **CardProduto.astro:** imagem e título continuam como links individuais para `/produtos/[slug]/` (card inteiro não envolto por uma única tag `<a>`); os botões de marketplace vão direto para as lojas externas
- **CardProduto.astro:** descrição limitada com `line-clamp-3` (CSS `-webkit-line-clamp`) para não esticar o card nem desalinhar a grade
- **CardProduto.astro:** botões no rodapé do card em flexbox (mesma altura), responsivos no celular (menor fonte/padding em <= 768px)
- **Header.astro:** menu hambúrguer do celular consertado (toggle de classe `.open` no `#mobile-menu`, `aria-expanded`, `is:inline`, IDs `menu-toggle` e `mobile-menu`, CSS `.mobile-nav.open` com `z-index: 9999`, fundo sólido, links brancos)
- **CardReview.astro + reviews/index.astro:** miniatura da imagem do produto/review em cada cartão (`imagens[0]` com fallback para `imagemFundo`); subtítulo "Use a busca e os filtros..." alinhado à esquerda em "Todos os Reviews"; botões compactos de Mercado Livre e Shopee no card

## Alterados (esta sessão)

- `src/components/CardReview.astro`
- `src/pages/reviews/index.astro`
- `src/components/Header.astro`
- `ESTADO_PROJETO.md`

## Decisões de design

- CSS escopado (padrão do projeto), sem Tailwind
- Fallback de imagem: `imagens[0]` -> `imagemFundo` -> nada (sem imagem)
- Botões ML (#FFD700) e Shopee (#EE4D2D) compactos, fundo sólido, hover com opacidade

## Verificação

- `astro check` e `npm run build`: não executados nesta sessão (usuário executará manualmente)

## Próximo passo

- Usuário executa `npm run build` para validar as alterações desta sessão
