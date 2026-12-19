# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Mudanças 1 a 4 de 7 concluídas; aguardando confirmação do usuário para a Mudança 5.

## Pronto
- **Mudança 1:** `Botao.astro` corrigido com `<slot />` e CSS próprio; botões da Home, `404.astro` e categorias vazias funcionando.
- **Mudança 2:** Grade `.reviews-grid` corrigida em `/reviews/`, links diretos em `/categorias/` e proteção mobile 360px.
- **Mudança 3:** Criado `src/data/site.ts` com `itemPublicado`; apenas itens com link real aparecem no site e no sitemap.
- **Mudança 4:** Criado `src/components/BarraCompraMobile.astro` (barra fixa no rodapé em telas `< 768px`, revelada ao rolar após os botões do topo) e integrado em `reviews/[slug].astro` e `produtos/[slug].astro`.

## Falta (próximos blocos de melhoria)
- Mudança 5: redesenhar caixa do Veredito com botões internos, textos de CTA melhores e ícone no logo.
- Mudança 6: escolha e ajuste da paleta de cores (Tema Claro vs. Escuro refinado).
- Mudança 7: seção/banner de Grupo de Ofertas (WhatsApp/Telegram).

## Arquivos criados / alterados nesta etapa
- **Criado:** `src/components/BarraCompraMobile.astro`
- **Alterados:** `src/pages/reviews/[slug].astro`, `src/pages/produtos/[slug].astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
