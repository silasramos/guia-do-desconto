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
