# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Mudanças 1 e 2 de 7 concluídas; aguardando confirmação do usuário para a Mudança 3.

## Pronto
- **Mudança 1:** `Botao.astro` corrigido com `<slot />` e CSS próprio; botões da Home, `404.astro` e estado vazio de categorias funcionando.
- **Mudança 2:** Grade `.reviews-grid` e espaçamentos corrigidos em `src/pages/reviews/index.astro`, links diretos para `/categorias/[slug]/` em `src/pages/categorias/index.astro` e grades protegidas para mobile 360px.
- SEO/ícones (`public/og-default.jpg`, `public/apple-touch-icon.png`) e blindagem de placeholders `[[...]]` nos cards/reviews.
- Conteúdo real completo na Cafeteira Oster (`item-1.md` e `review-1.md`).

## Falta (próximos blocos de melhoria)
- Mudança 3: ocultar automaticamente na Home/listagens itens com placeholders `[[...]]`.
- Mudança 4: barra fixa de compra no celular (*Sticky Bar Mobile*) nos reviews.
- Mudança 5: redesenhar caixa do Veredito com botões internos, textos de CTA melhores e ícone no logo.
- Mudança 6: escolha e ajuste da paleta de cores (Tema Claro vs. Escuro refinado).
- Mudança 7: seção/banner de Grupo de Ofertas (WhatsApp/Telegram).

## Arquivos alterados nesta etapa
- `src/pages/reviews/index.astro`, `src/pages/categorias/index.astro`, `src/pages/categorias/[slug].astro`, `src/pages/index.astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
