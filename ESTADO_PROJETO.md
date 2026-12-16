---
name: estado-projeto
description: Estado atual do projeto de site com Astro
metadata:
  type: project
---

# ESTADO_PROJETO.md

> Reescreva este arquivo inteiro a cada etapa concluída. Máximo de 30 linhas.
> Use caminhos de arquivo e nomes de componente, nunca números de linha.

- **Site:** Achou Baratou
- **Versão do Astro:** a confirmar no package.json após etapa 1.1
- **Estilo adotado:** CSS escopado (nativo Astro)
- **Backup/commit de referência:** aguardando etapa 1.1
- **Etapa atual:** 1.1 — Criar o projeto e a estrutura base
- **Plano completo:** `PLANO_ETAPAS.md`

## Pronto
- (início do projeto)

## Falta
- 1.1 Criar o projeto e a estrutura base
- 1.2 Layout base e identidade visual
- 1.3 Cabeçalho, rodapé e navegação
- 2.1 Content Collections: Produtos e Reviews
- 2.2 Componentes reutilizáveis de UI
- 2.3 Conteúdo inicial (placeholders)
- 3.1 Home completa
- 3.2 Página Reviews/Blog (listagem)
- 3.3 Página interna de Review
- 3.4 Página Categorias
- 3.5 Página Sobre & Transparência
- 4.1 Responsividade e acessibilidade
- 4.2 SEO
- 4.3 Desempenho
- 4.4 Configuração de publicação
- 5.1 Revisão completa
- 5.2 Lista objetiva de pendências do cliente

## Arquivos principais
- Layouts: `src/layouts/BaseLayout.astro` (a criar)
- Páginas: `src/pages/index.astro` (a criar)
- Componentes: `src/components/Header.astro`, `Footer.astro` (a criar)
- Conteúdo: `src/content/produtos/`, `src/content/reviews/` (a criar)

## Decisões de design
- Cores: fundo `#F8FAFC`, cards `#FFFFFF`, texto/títulos `#0F172A`, botões/ação `#F97316` / `#EA580C`, badge ML `#FFE600` (texto escuro), badge Shopee `#EE4D2D` (texto branco)
- Tipografia: Plus Jakarta Sans (títulos), Inter (texto)
- Botões: arredondados, laranja/âmbar vibrante, estado hover/active escurecido
- Cards: brancos, sombra sutil, borda arredondada, foto do produto proeminente
- Espaçamento: generoso, scale base 8px (0.5rem)

## Pendências de verificação
- Rodar `npm create astro@latest` e `npm run build` na etapa 1.1

## Placeholders pendentes (para o cliente fornecer)
- [[LINK_AFILIADO_ML]] — links de afiliado Mercado Livre (por produto/review)
- [[LINK_AFILIADO_SHOPEE]] — links de afiliado Shopee (por produto/review)
- [[LOGO]] — arquivo de logo oficial (SVG/PNG)
- [[REDES_SOCIAIS]] — URLs de Instagram, YouTube, TikTok, etc.
- [[IMAGENS_PRODUTOS]] — fotos reais dos 6 produtos da vitrine + 2 reviews (em `src/assets/produtos/` ou `public/produtos/`)
- [[TEXTOS_REVIEWS]] — textos completos dos 2 reviews de exemplo
- [[WHATSAPP_NUMERO]] — número para botão de compartilhamento WhatsApp