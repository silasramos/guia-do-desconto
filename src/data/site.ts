export const siteConfig = {
  nome: 'Guia do Desconto',
  url: 'https://guiadodesconto.com.br',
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
};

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

export function itemPublicado(data: {
  title?: string;
  linkMl?: string;
  linkShopee?: string;
}): boolean {
  if (!data.title || data.title.includes('[[')) return false;
  return linkAfiliadoValido(data.linkMl) || linkAfiliadoValido(data.linkShopee);
}

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function tokensSignificativos(texto: string): Set<string> {
  const palavras = normalizarTexto(texto)
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((p) => p.length >= 4 && !['para', 'com', 'review', 'completo', 'eletrica', 'inox'].includes(p));
  return new Set(palavras);
}

export function mesmoProduto(
  produto: { title?: string; categoria?: string; linkMl?: string; linkShopee?: string },
  review: { title?: string; produtoNome?: string; categoria?: string; linkMl?: string; linkShopee?: string }
): boolean {
  if (
    linkAfiliadoValido(produto.linkMl) &&
    linkAfiliadoValido(review.linkMl) &&
    produto.linkMl!.trim() === review.linkMl!.trim()
  ) {
    return true;
  }

  if (
    linkAfiliadoValido(produto.linkShopee) &&
    linkAfiliadoValido(review.linkShopee) &&
    produto.linkShopee!.trim() === review.linkShopee!.trim()
  ) {
    return true;
  }

  if (produto.categoria && review.categoria && produto.categoria === review.categoria) {
    const tokensProduto = tokensSignificativos(produto.title || '');
    const tokensReview = tokensSignificativos(`${review.produtoNome || ''} ${review.title || ''}`);
    let emComum = 0;
    for (const token of tokensProduto) {
      if (tokensReview.has(token)) emComum++;
    }
    return emComum >= 2;
  }

  return false;
}
