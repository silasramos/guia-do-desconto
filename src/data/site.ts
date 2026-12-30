export const siteConfig = {
  nome: 'Guia dos Descontos',
  url: 'https://guiadosdescontos.com.br',
  slogan: 'Curadoria de achadinhos e reviews sinceros da Shopee e Mercado Livre',
  // TODO: dado real — cole abaixo o link da Comunidade/Grupo do WhatsApp (e Telegram, opcional) quando criar
  grupoWhatsappUrl: '',
  grupoTelegramUrl: '',
} as const;

export const categoriasMapa: Record<string, string> = {
  'casa-cozinha': 'Casa & Cozinha',
  'ferramentas': 'Ferramentas',
  'eletronicos': 'Eletrônicos',
  'utilidades': 'Utilidades',
  'celulares': 'Celulares',
  'automotivo': 'Automotivo',
  'beleza-cuidados': 'Beleza & Cuidados',
  'esporte-fitness': 'Esporte & Fitness',
  'informatica-gamer': 'Informática & Gamer',
  'pets': 'Pets',
};

export const categoriasDetalhes = [
  { id: 'casa-cozinha', label: 'Casa & Cozinha', icone: '🏠', desc: 'Utensílios, organização, eletroportáteis e itens para o dia a dia' },
  { id: 'ferramentas', label: 'Ferramentas', icone: '🔧', desc: 'Ferramentas manuais, elétricas, medidores e acessórios para manutenção' },
  { id: 'eletronicos', label: 'Eletrônicos', icone: '🎧', desc: 'Fones, carregadores, gadgets, smartwatches e áudio' },
  { id: 'celulares', label: 'Celulares', icone: '📱', desc: 'Smartphones custo-benefício, aparelhos 5G e modelos mais buscados' },
  { id: 'informatica-gamer', label: 'Informática & Gamer', icone: '💻', desc: 'Teclados, mouses, acessórios de setup, escritório e jogos' },
  { id: 'automotivo', label: 'Automotivo', icone: '🚗', desc: 'Câmeras veiculares, acessórios para carro e moto e manutenção' },
  { id: 'beleza-cuidados', label: 'Beleza & Cuidados', icone: '✨', desc: 'Escovas secadoras, aparadores, secadores e cuidados pessoais' },
  { id: 'esporte-fitness', label: 'Esporte & Fitness', icone: '🏋️', desc: 'Treino em casa, bike, garrafas térmicas, mochilas e lazer' },
  { id: 'pets', label: 'Pets', icone: '🐾', desc: 'Comedouros, bebedouros, tosa, caminhas e cuidados para cães e gatos' },
  { id: 'utilidades', label: 'Utilidades', icone: '🛠️', desc: 'Itens práticos, organizadores, móveis compactos e soluções para a casa' },
] as const;

export function nomeCategoria(id?: string): string {
  if (!id) return '';
  return categoriasMapa[id] || id;
}

export function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function linkAfiliadoValido(link?: string): boolean {
  if (!link) return false;
  const limpo = link.trim();
  return /^https?:\/\//i.test(limpo) && !limpo.includes('[[');
}

/**
 * Converte links do formato `/product/{shopId}/{itemId}` dentro de `s.shopee.com.br/an_redir`
 * para `/product-i.{shopId}.{itemId}`, evitando a landing page `/opaanlp/` no celular
 * e preservando integralmente o `affiliate_id` e `sub_id`.
 */
export function normalizarLinkShopee(link?: string): string {
  if (!link) return '';
  const limpo = link.trim();
  if (!limpo || limpo === '#' || limpo.includes('[[')) return limpo;

  const converterCaminhoProduto = (valor: string): string =>
    valor.replace(
      /^(https?:\/\/(?:www\.)?shopee\.com\.br)\/product\/(\d+)\/(\d+)(\?.*)?$/i,
      '$1/product-i.$2.$3$4'
    );

  try {
    const url = new URL(limpo);
    if (!url.hostname.toLowerCase().endsWith('shopee.com.br')) {
      return limpo;
    }

    const originLink = url.searchParams.get('origin_link');
    if (originLink) {
      const originNormalizado = converterCaminhoProduto(originLink);
      if (originNormalizado !== originLink) {
        url.searchParams.set('origin_link', originNormalizado);
        return url.toString();
      }
      return limpo;
    }

    return converterCaminhoProduto(limpo);
  } catch {
    return limpo;
  }
}

export function itemPublicado(data: {
  title?: string;
  linkMl?: string;
  linkShopee?: string;
}): boolean {
  if (!data.title || data.title.includes('[[')) return false;
  return linkAfiliadoValido(data.linkMl) || linkAfiliadoValido(data.linkShopee);
}

type EntradaComSlug<T> = {
  slug: string;
  data: T;
};

/**
 * Vincula um review completo a um produto SOMENTE por correspondência exata:
 * 1) campo explícito `reviewSlug` no produto
 * 2) campo explícito `produtoSlug` no review
 * 3) slug idêntico entre produto e review
 */
export function encontrarReviewDoProduto<
  P extends { reviewSlug?: string },
  R extends { produtoSlug?: string }
>(
  produto: EntradaComSlug<P>,
  reviews: EntradaComSlug<R>[]
): EntradaComSlug<R> | undefined {
  const reviewSlugExplicito = produto.data.reviewSlug?.trim();
  if (reviewSlugExplicito) {
    return reviews.find((r) => r.slug === reviewSlugExplicito);
  }

  return (
    reviews.find((r) => r.data.produtoSlug?.trim() === produto.slug) ||
    reviews.find((r) => r.slug === produto.slug)
  );
}

/**
 * Vincula o produto da Vitrine ao review SOMENTE por correspondência exata:
 * 1) campo explícito `produtoSlug` no review
 * 2) campo explícito `reviewSlug` no produto
 * 3) slug idêntico entre review e produto
 */
export function encontrarProdutoDoReview<
  P extends { reviewSlug?: string },
  R extends { produtoSlug?: string }
>(
  review: EntradaComSlug<R>,
  produtos: EntradaComSlug<P>[]
): EntradaComSlug<P> | undefined {
  const produtoSlugExplicito = review.data.produtoSlug?.trim();
  if (produtoSlugExplicito) {
    return produtos.find((p) => p.slug === produtoSlugExplicito);
  }

  return (
    produtos.find((p) => p.data.reviewSlug?.trim() === review.slug) ||
    produtos.find((p) => p.slug === review.slug)
  );
}

/**
 * Gera uma meta description limpa (<= maxLen caracteres), sem emojis, bullets
 * ou preços fixos em R$, e mantendo transparência de afiliado (#publi).
 */
export function gerarMetaDescriptionLimpa(texto?: string, maxLen = 155): string {
  const sufixoPubli = ' (#publi)';
  let limpo = (texto || '')
    // Mantém apenas o resumo introdutório antes de listas/características
    .split(/(?:🔹|\bPrincipais características\s*:|\n\s*[•\-*]\s+)/i)[0]
    // Remove emojis, símbolos gráficos e bullets
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, ' ')
    .replace(/[•▪▸►◆◇★☆✓✔→↗]/g, ' ')
    // Remove qualquer menção acidental a preços fixos em R$
    .replace(/\bR\$\s*[\d.,]+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!limpo) {
    limpo = 'Confira análise, prós, contras e ficha técnica antes de comprar.';
  }

  const jaTemPubli = /#publi/i.test(limpo);
  const sufixo = jaTemPubli ? '' : sufixoPubli;

  if (limpo.length + sufixo.length <= maxLen) {
    return `${limpo}${sufixo}`;
  }

  const limiteBase = Math.max(20, maxLen - sufixo.length - 1);
  let corte = limpo.slice(0, limiteBase);
  const espaco = corte.lastIndexOf(' ');
  if (espaco > limiteBase * 0.55) {
    corte = corte.slice(0, espaco);
  }
  corte = corte.replace(/[,;:\-–—.(]+$/, '').trim();
  return `${corte}…${sufixo}`;
}
