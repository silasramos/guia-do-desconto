# ESTRUTURA.md — Guia do Desconto

## Base já construída
- [x] Fase 0 — Estrutura inicial Astro 5 estático + Cloudflare + Pages CMS
- [x] Fase 1 — Layout base, cabeçalho responsivo, rodapé e páginas legais
- [x] Fase 2 — Coleções de Produtos e Reviews + componentes base
- [x] Fase 3 — Páginas Home, Reviews (lista e individual em 2 colunas),Produtos, Categorias, Sobre e 404
- [x] Fase 4 — SEO inicial (`og-default.jpg`, `apple-touch-icon.png`, sitemap, JSON-LD e blindagem de placeholders)

## Fase 5 — Melhorias de Conversão e Visual (1 bloco por vez, com confirmação)
- [x] **Mudança 1:** Consertar `Botao.astro` (`<slot />` + CSS real) para exibir os botões da Home e padronizar botões de `404.astro` e `categorias/[slug].astro`
- [x] **Mudança 2:** Corrigir o CSS da grade `.reviews-grid` na página `/reviews/` (`src/pages/reviews/index.astro`) e apontar `/categorias/` para as páginas dedicadas de categoria
- [x] **Mudança 3:** Ocultar automaticamente na Home e nas listagens itens que ainda estejam com placeholders `[[...]]` (mantendo os arquivos para o Pages CMS)
- [x] **Mudança 4:** Adicionar barra fixa de compra no celular (*Sticky Bar Mobile*) nas páginas de Review e Produto (`src/components/BarraCompraMobile.astro`)
- [x] **Mudança 5:** Redesenhar caixa do Veredito com botões de compra internos, melhorar textos de CTA dos botões de loja e adicionar ícone ao logo no Header/Footer/Favicon
- [x] **Mudança 6:** Ajustar paleta de cores do site — aplicada **Opção A: Vitrine Clara de Ofertas** (`#F8FAFC` / `#FFFFFF` / `#0F172A` / `#EA580C` / `#059669`)
- [x] **Mudança 7:** Criar seção/banner de Grupo de Ofertas (`src/components/BannerGrupoOfertas.astro`) na Home e nos Reviews sem link falso (`TODO` seguro em `src/data/site.ts` com estado *"Grupo oficial no WhatsApp em breve"*)

## Fase 6 — Encantamento, Retenção e Confiança (1 bloco por vez, com confirmação)
- [x] **Bloco 1:** Preços no padrão brasileiro (`R$ 149,90`), nomes acentuados das categorias nas páginas internas, correção de links/datas das páginas legais e `og-default.jpg` atualizado no Tema Claro
- [x] **Bloco 2:** Hero encantador com Faixa de 3 Selos de Confiança (`src/components/SelosConfianca.astro`) + Busca Instantânea na Vitrine da Home
- [x] **Bloco 3:** Miniatura inteira sem cortes (`contain` em moldura branca com zoom suave), categoria e preço nos cards de Review (`CardReview.astro`)
- [x] **Bloco 4:** Exibir o artigo completo do Pages CMS (`<Content />`) na página de Review + barra rápida de Índice da Análise
- [x] **Bloco 5:** Reorganizar a página de Produto (`produtos/[slug].astro`) na ordem natural de compra (Categoria → Título → Preço em destaque → Botões → Descrição)
- [ ] **Bloco 6:** Conexão automática Produto ↔ Review + seção "Continue explorando" no fim das páginas internas

## Pendências de dados reais (não inventar)
- [ ] Preencher no Pages CMS (quando desejar publicar) os exemplos `item-2.md` a `item-6.md` e `review-2.md`
- [ ] Informar link real do Grupo de Ofertas (WhatsApp/Telegram) e redes sociais, caso queira exibi-los ativos
