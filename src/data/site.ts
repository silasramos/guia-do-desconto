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
