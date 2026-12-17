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
- **Etapa atual:** página de detalhes do produto com links ML e Shopee ✓ CONCLUÍDA

## Pronto

- **6 páginas de detalhe** geradas em `/produtos/[slug]/` (item-1 a item-6)
- **Componente BotoesLoja.astro** novo: renderiza um botão por link real (Mercado Livre e/ou Shopee)
- **CardProduto** agora clicável: imagem e título abrem a página de detalhes; o botão "Ver preço" aponta para a loja principal do produto (ML ou Shopee) com `target="_blank"`
- **Página de detalhes:** imagem otimizada (astro:assets), preço, descrição, tags, breadcrumb, JSON-LD Product com ambos os `offer`s, transparência de afiliado
- **.pages.yml:** campo reviews `veredito` → `verdito` para casar com o schema Zod (`src/content/config.ts`)
- `src/pages/index.astro` e `src/pages/categorias/[slug].astro` passam `slug`, `linkMl`, `linkShopee` para o card

## Alterados

- `src/components/CardProduto.astro`
- `src/pages/index.astro`
- `src/pages/categorias/[slug].astro`
- `.pages.yml`

## Criados

- `src/components/BotoesLoja.astro`
- `src/pages/produtos/[slug].astro`

## Decisões de design

- Rota do produto em `/produtos/[slug]/` (igual ao padrão já adotado em `/reviews/[slug]/`)
- O card fica "clicável" para abrir a página de detalhes (não vai direto para fora); o botão "Ver preço" continua saindo para a loja
- Sem link real (`[[PLACEHOLDER]]` ou vazio): o botão "Ver preço" mantém o comportamento anterior e a página mostra "Ofertas em breve"
- Layout móvel-first: imagem e informação empilhados; desktop em duas colunas (45% imagem)

## Verificação

- `astro check`: 0 erros
- `npm run build`: passou (6 páginas de produto geradas, imagens otimizadas)
- HTML do item-1 confirma os 2 links (`meli.la` + `s.shopee.com.br`) e os 2 links do card na home

## Próximo passo

Aguardar deploy do Cloudflare Pages após o push e validar no ar (hard refresh Ctrl+F5)
