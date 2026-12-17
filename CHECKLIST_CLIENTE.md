# CHECKLIST DE ENTREGA — Guia do Desconto

> Lista objetiva de todos os placeholders que o **cliente deve preencher** antes do deploy em produção.

---

## 🔗 Links de Afiliado (Obrigatórios)

| Arquivo | Placeholder | Onde aparece |
|---------|-------------|--------------|
| `src/content/produtos/item-1.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Cafeteira |
| `src/content/produtos/item-2.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Panelas |
| `src/content/produtos/item-3.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Serra |
| `src/content/produtos/item-4.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Extintor |
| `src/content/produtos/item-5.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Carregador |
| `src/content/produtos/item-6.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Organizador |
| `src/content/reviews/review-1.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Review Cafeteira |
| `src/content/reviews/review-2.md` | `[[LINK_AFILIADO_ML]]`, `[[LINK_AFILIADO_SHOPEE]]` | Review Panelas |

---

## 🖼️ Imagens Reais (Obrigatórias)

| Local | Quantidade | Formato recomendado |
|-------|------------|---------------------|
| `src/assets/produtos/` | 6 arquivos | JPG/PNG/WebP (400x300px min) |
| `src/assets/reviews/` | 2 arquivos | JPG/PNG/WebP (800x400px min) |
| `public/favicon.svg` | 1 | SVG 32x32 |
| `public/apple-touch-icon.png` | 1 | PNG 180x180 |
| `public/og-default.jpg` | 1 | JPG 1200x630 (Open Graph) |

> **Dica:** Substitua os `.svg` placeholders mantendo o mesmo nome do arquivo.

---

## 📝 Textos e Conteúdo

| Arquivo | Campo | Placeholder |
|---------|-------|-------------|
| `src/content/reviews/review-1.md` | `pros`, `contras`, `verdito` | Textos completos do review |
| `src/content/reviews/review-2.md` | `pros`, `contras`, `verdito` | Textos completos do review |
| `src/pages/sobre/index.astro` | Contato | `[[EMAIL_CONTATO]]`, `[[WHATSAPP_NUMERO]]` |
| `src/pages/index.astro` | Redes sociais | `[[INSTAGRAM_URL]]`, `[[YOUTUBE_URL]]`, `[[TIKTOK_URL]]` |
| `src/pages/sobre/index.astro` | Redes sociais | Mesmo do acima |
| `src/components/Header.astro` | Logo | Texto "Guia do Desconto" → logo real |
| `src/components/Footer.astro` | Logo | Texto "Guia do Desconto" → logo real |
| `src/components/Footer.astro` | Legal | `[[POLITICA_PRIVACIDADE_URL]]`, `[[TERMOS_USO_URL]]` |

---

## ⚙️ Configuração Cloudflare Pages

1. Conecte o repositório no **Cloudflare Pages**
2. Build command: `npm run build`
2. Output directory: `dist`
3. (Opcional) Crie KV Namespace `SESSION` se usar sessões no futuro
4. Variáveis de ambiente: nenhuma obrigatória

---

## ✅ Checklist Final Antes do Deploy

- [ ] Todos os `[[LINK_AFILIADO_ML]]` substituídos
- [ ] Todos os `[[LINK_AFILIADO_SHOPEE]]` substituídos
- [ ] 6 imagens de produtos em `src/assets/produtos/`
- [ ] 2 imagens de reviews em `src/assets/reviews/`
- [ ] Favicon + Apple Touch Icon + OG Default Image em `public/`
- [ ] Textos completos dos 2 reviews
- [ ] Email, WhatsApp, redes sociais preenchidos
- [ ] Logo real no Header/Footer
- [ ] URLs de Política de Privacidade e Termos de Uso
- [ ] `npm run build` passa sem erros
- [ ] Deploy no Cloudflare Pages funcionando

---

## 🚀 Deploy

```bash
# Desenvolvimento local
npm run dev

# Build de produção
npm run build

# Preview local do build
npm run preview

# Type check
npx astro check
```

---

**Projeto:** Guia do Desconto  
**Stack:** Astro 5 + Cloudflare Pages  
**Última atualização:** Dezembro 2026