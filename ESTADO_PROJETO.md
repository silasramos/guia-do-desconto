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
- **Backup/commit de referência:** 90cca23 (feat: página de detalhes do produto com links ML e Shopee)
- **Etapa atual:** mover links de compra para cima do título na página do produto

## Pronto

- **6 páginas de detalhe** geradas em `/produtos/[slug]/` (item-1 a item-6)
- **Componente BotoesLoja.astro** renderiza um botão por link real (Mercado Livre e/ou Shopee), lado a lado, ocultando automaticamente link vazio/inválido
- **Página de detalhes:** bloco `produto-ctas` (BotoesLoja / "Ofertas em breve") movido para a parte superior da coluna direita, logo abaixo dos badges de loja/destaque e acima do título do produto; imagem, tags, descrição, características intactos
- `src/pages/produtos/[slug].astro` alterado

## Alterados

- `src/pages/produtos/[slug].astro`

## Decisões de design

- Rota do produto em `/produtos/[slug]/`
- Layout móvel-first: imagem e informação empilhados; desktop em duas colunas (45% imagem)
- Sem link real: a página mostra "Ofertas em breve" no lugar dos botões

## Verificação

- `astro check`: 0 erros (apenas hints pré-existentes em outros arquivos)
- `npm run build`: passou (6 páginas de produto geradas, imagens otimizadas)
- Commit `9f4610e` criado e enviado com sucesso para `main` no GitHub

## Próximo passo

- Validar no ar (hard refresh Ctrl+F5) após o deploy do Cloudflare Pages
