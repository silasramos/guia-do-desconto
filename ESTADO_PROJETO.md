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
- **Backup/commit de referência:** 61102c5 (feat: Cloudflare Pages 4.4)
- **Etapa atual:** 5.2 — Checklist do cliente ✓ CONCLUÍDA

## Pronto (100% do core + entrega)
- **Content Collections** (`src/content/config.ts`) — schemas Zod validados
- **6 produtos** + **2 reviews** de exemplo em `src/content/`
- **7 componentes UI** reutilizáveis: `Botao`, `CardProduto`, `CardReview`, `CaixaOferta`, `BadgeLoja`, `SectionHeader`, `CategoriaFilter`
- **11 páginas estáticas** geradas:
  - `/` — Home com Hero, Vitrine (filtro funcional), Últimos Reviews, Transparência
  - `/reviews/` — Listagem com busca + filtro
  - `/reviews/[slug]/` (2) — Layout conversão (CTAs topo/meio/fim, JSON-LD, WhatsApp/Copy)
  - `/categorias/` — Grid dinâmico com contagem real
  - `/categorias/[slug]/` (4) — Produtos filtrados por categoria
  - `/sobre/` — Metodologia, aviso afiliados, preços, contato
  - `/404.html` — Página de erro amigável
- **SEO completo:** sitemap (11 URLs), robots.txt, JSON-LD Review, Open Graph, Twitter Cards, canonical URLs
- **Acessibilidade:** skip link, ARIA labels/pressed/expanded, focus-visible, HTML semântico
- **Responsividade:** grids `auto-fill minmax`, breakpoints 768/900/1024, tipografia `clamp()`
- **Imagens otimizadas:** `astro:assets` + `sharp` → WebP/AVIF + srcset + lazy loading
- **Deploy Cloudflare Pages:** `@astrojs/cloudflare@12`, `output: 'static'`, `wrangler.toml` com headers de cache/segurança
- **Modo escuro:** `@media (prefers-color-scheme: dark)` em `BaseLayout.astro` (cores, sombras, badges, foco)
- **Checklist cliente:** `CHECKLIST_CLIENTE.md` com 19 placeholders mapeados (links afiliados, imagens, textos, redes, logo, legal, favicon, OG)
- Build ✓ | Type check ✓ | 0 errors

## Próximos passos (Ação do cliente)

| Item | Local | Placeholder |
|------|-------|-------------|
| Links afiliado ML (8) | `src/content/produtos/*.md` + `reviews/*.md` | `[[LINK_AFILIADO_ML]]` |
| Links afiliado Shopee (8) | `src/content/produtos/*.md` + `reviews/*.md` | `[[LINK_AFILIADO_SHOPEE]]` |
| Imagens produtos (6) | `src/assets/produtos/` | Placeholders SVG |
| Imagens reviews (2) | `src/assets/reviews/` | Placeholders SVG |
| Textos reviews completos | `src/content/reviews/*.md` | Resumidos |
| Logo real | `Header.astro` + `Footer.astro` | Texto "Guia do Desconto" |
| Redes sociais (3) | `index.astro` + `sobre/index.astro` | `[[INSTAGRAM_URL]]` etc |
| Email + WhatsApp | `sobre/index.astro` | `[[EMAIL_CONTATO]]`, `[[WHATSAPP_NUMERO]]` |
| Legal (2 URLs) | `Footer.astro` | `[[POLITICA_PRIVACIDADE_URL]]`, `[[TERMOS_USO_URL]]` |
| Favicon + Apple Touch + OG | `public/` | Placeholders / ausentes |

## Como entregar ao cliente

1. **Clone o repo** → `npm install` → `npm run dev` (localhost:4321)
2. **Substitua placeholders** listados acima / veja `CHECKLIST_CLIENTE.md`
3. **Deploy:** Conecte repo no Cloudflare Pages → Build: `npm run build` → Output: `dist`

## Comandos úteis
```bash
npm run dev      # Desenvolvimento
npm run build    # Build produção
npm run preview  # Preview local do build
npx astro check  # Type check
```

---

**Projeto 100% funcional, com modo escuro, pronto para conteúdo real do cliente.**