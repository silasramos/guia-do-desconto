# PLANO DE EXECUÇÃO POR ETAPAS LÓGICAS (SITE ASTRO)

- **Nome do site:** Guia do Desconto
- **Objetivo do site:** Portal de achados, ofertas, portfólio de produtos selecionados e blog de reviews (Marketing de Afiliados — Mercado Livre e Shopee)
- **Público e tom:** Consumidores brasileiros que buscam custo-benefício; tom direto, honesto, prático, amigável, focado em custo-benefício real
- **Páginas previstas:** Home, Reviews/Blog (listagem), Review individual (/reviews/[slug]), Categorias, Sobre & Transparência
- **Estilo:** [x] CSS escopado | [ ] Tailwind | [ ] Outro: ____
- **Hospedagem prevista:** Cloudflare Pages
- **Estado atual:** ver `ESTADO_PROJETO.md`

## Como usar
- Cada etapa é uma **unidade lógica completa**, com vários arquivos e edições no mesmo turno
  (referência: até ~10 arquivos e ~300 linhas). Não é "30 linhas por vez".
- Cada etapa traz o **risco**: A (aditivo, lote grande), B (altera existente, lote médio)
  ou C (estrutural/config, lote pequeno com diff obrigatório e aprovação).
- Ao fim de cada etapa: `git diff --stat`, `npx astro check`, `npm run build`, reescrever o
  `ESTADO_PROJETO.md`. Só então marcar `[x]`.
- `/clear` somente ao concluir a etapa ou se o contexto estiver pesado/confuso.

## Fase 1 - Fundação
- [ ] **1.1 Criar o projeto e a estrutura base** (risco C): `npm create astro@latest`, pastas `components/`, `layouts/`, `assets/`, `content/`, git inicial, primeiro build passando
- [ ] **1.2 Layout base e identidade visual** (risco A): `BaseLayout.astro` com `<head>`, título e meta descrição por página; estilos globais (cores, tipografia, espaçamento) como variáveis CSS; fontes Plus Jakarta Sans + Inter
- [ ] **1.3 Cabeçalho, rodapé e navegação** (risco A): `Header.astro`, `Footer.astro`, menu responsivo, links entre as páginas previstas, aviso de transparência no rodapé

## Fase 2 - Content Collections e Componentes Base
- [ ] **2.1 Content Collections: Produtos (Vitrine) e Reviews** (risco C): `src/content/config.ts` com esquemas para produtos e reviews; estrutura de pastas `src/content/produtos/` e `src/content/reviews/`
- [ ] **2.2 Componentes reutilizáveis de UI** (risco A): `Botao.astro`, `CardProduto.astro`, `CardReview.astro`, `CaixaOferta.astro`, `BadgeLoja.astro`, `SectionHeader.astro`, `CategoriaFilter.astro`
- [ ] **2.3 Conteúdo inicial (placeholders)** (risco A): 6 produtos de exemplo em `src/content/produtos/` e 2 reviews completos em `src/content/reviews/` com placeholders `[[LINK_AFILIADO_ML]]` e `[[LINK_AFILIADO_SHOPEE]]`

## Fase 3 - Páginas
- [ ] **3.1 Home completa** (risco A): Hero compacto com proposta de valor + barra de categorias rápidas; Vitrine/Portfólio com filtro instantâneo por categoria (JS leve); Últimos Reviews; Bloco de transparência e redes sociais
- [ ] **3.2 Página Reviews/Blog (listagem)** (risco A): Listagem de todos os artigos com busca/filtro por categoria
- [ ] **3.3 Página interna de Review (/reviews/[slug])** (risco A): Estrutura otimizada para conversão (caixa de resumo, prós e contras, botões de afiliado no topo/meio/fim, aviso de preço sujeito a alteração, compartilhamento WhatsApp/Copiar link)
- [ ] **3.4 Página Categorias** (risco A): Grid de categorias com contagem e links
- [ ] **3.5 Página Sobre & Transparência** (risco A): Como as análises são feitas, aviso legal de afiliado Mercado Livre/Shopee

## Fase 4 - Qualidade e Publicação
- [ ] **4.1 Responsividade e acessibilidade** (risco B): Revisar mobile, contraste, `alt`, foco do teclado, HTML semântico
- [ ] **4.2 SEO** (risco A): Meta descrições, Open Graph, `sitemap`, `robots.txt`, favicon, JSON-LD para reviews
- [ ] **4.3 Desempenho** (risco B): Imagens otimizadas com `astro:assets`, remover JS desnecessário, zero JS no cliente exceto filtro da Home
- [ ] **4.4 Configuração de publicação** (risco C): `site` e `base` no `astro.config.mjs`, adaptador Cloudflare Pages, build final, deploy

## Fase 5 - Revisão Final e Entrega
- [ ] **5.1 Revisão completa** (risco B): Responsividade, acessibilidade, SEO, desempenho, build final
- [x] **5.2 Lista objetiva de pendências do cliente** (risco A): Todos os placeholders pendentes (links afiliados, imagens reais, textos, redes sociais, logo) — `CHECKLIST_CLIENTE.md` criado e completo

## Regra de Execução
Executar a próxima etapa marcada com `[ ]`, aplicar as edições localizadas, rodar a verificação
(`git diff --stat`, `astro check`, `npm run build`), reescrever o `ESTADO_PROJETO.md` e só
sugerir `/clear` se a etapa foi concluída ou o contexto estiver pesado.