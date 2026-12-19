# ESTADO_PROJETO.md

- **Site:** Guia do Desconto | **Stack:** Astro 5 + CSS escopado + Pages CMS + Cloudflare Pages
- **Etapa atual:** Todas as **7 de 7 melhorias de conversão e visual** concluídas e publicadas em produção.

## Pronto
- **Mudança 1:** `Botao.astro` corrigido com `<slot />` e CSS próprio; botões da Home, `404.astro` e categorias vazias funcionando.
- **Mudança 2:** Grade `.reviews-grid` corrigida em `/reviews/`, links diretos em `/categorias/` e proteção mobile 360px.
- **Mudança 3:** Filtro `itemPublicado` (`src/data/site.ts`) ocultando exemplos sem link real no site e no sitemap.
- **Mudança 4:** `BarraCompraMobile.astro` (barra fixa no rodapé do celular) ativa em `reviews/[slug].astro` e `produtos/[slug].astro`.
- **Mudança 5:** Caixa do Veredito com selo verde e botões internos, CTAs de ação com aviso de segurança e ícone de marca no Header, Footer e Favicon.
- **Mudança 6:** Paleta **Vitrine Clara de Ofertas (Opção A)** aplicada em todo o site.
- **Mudança 7:** `BannerGrupoOfertas.astro` integrado na Home e na lateral dos Reviews (exibe *"Grupo oficial no WhatsApp em breve"* até preencher `grupoWhatsappUrl` / `grupoTelegramUrl` em `src/data/site.ts`).

## Pendências de conteúdo (usuário)
- Cadastrar/preencher novos produtos e reviews reais no **Pages CMS**.
- Quando criar a Comunidade/Canal no WhatsApp (e/ou Telegram), informar o link para preencher `src/data/site.ts`.

## Arquivos criados / alterados nesta etapa
- **Criado:** `src/components/BannerGrupoOfertas.astro`
- **Alterados:** `src/data/site.ts`, `src/pages/index.astro`, `src/pages/reviews/[slug].astro`, `ESTRUTURA.md`, `CHANGELOG.md`, `ESTADO_PROJETO.md`
