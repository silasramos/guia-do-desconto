# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Mudanças 1, 2 e 3 de 7 concluídas; aguardando confirmação do usuário para a Mudança 4.

## Pronto
- **Mudança 1:** `Botao.astro` corrigido com `<slot />` e CSS próprio; botões da Home, `404.astro` e categorias vazias funcionando.
- **Mudança 2:** Grade `.reviews-grid` corrigida em `/reviews/`, links diretos em `/categorias/` e proteção mobile 360px.
- **Mudança 3:** Criado `src/data/site.ts` com `itemPublicado`; apenas produtos e reviews com link real aparecem no site e no sitemap (os modelos `item-2..6` e `review-2` seguem intactos para edição no Pages CMS). Adicionado aviso amigável de categoria vazia no filtro da Home.

## Falta (próximos blocos de melhoria)
- Mudança 4: barra fixa de compra no celular (*Sticky Bar Mobile*) na página de Review.
- Mudança 5: redesenhar caixa do Veredito com botões internos, textos de CTA melhores e ícone no logo.
- Mudança 6: escolha e ajuste da paleta de cores (Tema Claro vs. Escuro refinado).
- Mudança 7: seção/banner de Grupo de Ofertas (WhatsApp/Telegram).

## Arquivos criados / alterados nesta etapa
- **Criado:** `src/data/site.ts`
- **Alterados:** `src/pages/index.astro`, `src/components/CategoriaFilter.astro`, `src/pages/categorias/index.astro`, `src/pages/categorias/[slug].astro`, `src/pages/produtos/[slug].astro`, `src/pages/reviews/index.astro`, `src/pages/reviews/[slug].astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
