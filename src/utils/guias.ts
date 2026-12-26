import {
  encontrarProdutoDoReview,
  encontrarReviewDoProduto,
  linkAfiliadoValido,
  nomeCategoria,
  normalizarLinkShopee,
} from '../data/site';

export const LIMITE_ITENS_GUIA = 10;

export interface GuiaItemAuto {
  titulo: string;
  produtoSlug?: string;
  reviewSlug?: string;
  imagem?: string;
  loja?: 'mercadolivre' | 'shopee';
  avaliacao?: number;
  resumo: string;
  pros: string[];
  contras: string[];
  linkMl?: string;
  linkShopee?: string;
  temReview: boolean;
  temDuasLojas: boolean;
  destaque: boolean;
}

export interface GuiaAutomatico {
  itens: GuiaItemAuto[];
  totalCatalogo: number;
  titulo: string;
  descricao: string;
}

/**
 * Monta automaticamente a lista dos melhores achados de uma categoria
 * usando os produtos e reviews publicados (sem precisar editar o .md do guia).
 *
 * Critérios de ordenação:
 * 1) Possuir review completo
 * 2) Maior avaliação
 * 3) Disponível tanto no Mercado Livre quanto na Shopee
 * 4) Produto marcado como destaque
 * 5) Mais prós detalhados
 * 6) Ordem alfabética do título
 */
function encurtarTexto(texto: string, maxLen: number): string {
  const limpo = (texto || '').replace(/\s+/g, ' ').trim();
  if (!limpo) return '';
  const primeiraFrase = limpo.match(/^[^.!?]+[.!?]/);
  const base = primeiraFrase && primeiraFrase[0].length <= maxLen + 20 ? primeiraFrase[0].trim() : limpo;
  if (base.length <= maxLen) return base;
  const corte = base.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[,;:\-–—]+$/, '');
  return `${corte}…`;
}

export function montarGuiaAutomatico(
  categoria: string,
  todosProdutos: any[],
  todosReviews: any[],
  limite: number = LIMITE_ITENS_GUIA
): GuiaAutomatico {
  const produtosCat = todosProdutos.filter((p) => p.data.categoria === categoria);
  const reviewsCat = todosReviews.filter((r) => r.data.categoria === categoria);

  const candidatos: GuiaItemAuto[] = [];
  const produtosUsados = new Set<string>();

  for (const review of reviewsCat) {
    const produto = encontrarProdutoDoReview(review, todosProdutos) as any;
    if (produto) {
      produtosUsados.add(produto.slug);
    }

    const linkMl = produto?.data.linkMl || review.data.linkMl;
    const linkShopee = normalizarLinkShopee(produto?.data.linkShopee || review.data.linkShopee);
    const temMl = linkAfiliadoValido(linkMl);
    const temShopee = linkAfiliadoValido(linkShopee);

    const imagem =
      review.data.imagens?.find((img: string) => img && img.trim().length > 0 && !img.includes('[[')) ||
      (review.data.imagemFundo && !review.data.imagemFundo.includes('[[') ? review.data.imagemFundo : undefined) ||
      produto?.data.imagem;

    const loja: 'mercadolivre' | 'shopee' =
      produto?.data.loja || (temMl ? 'mercadolivre' : 'shopee');

    candidatos.push({
      titulo: produto?.data.title || review.data.produtoNome || review.data.title,
      produtoSlug: produto?.slug,
      reviewSlug: review.slug,
      imagem,
      loja,
      avaliacao: review.data.avaliacao,
      resumo: encurtarTexto(review.data.description, 115),
      pros: Array.isArray(review.data.pros)
        ? review.data.pros.map((p: string) => encurtarTexto(p, 92)).filter(Boolean)
        : [],
      contras: Array.isArray(review.data.contras)
        ? review.data.contras.map((c: string) => encurtarTexto(c, 92)).filter(Boolean)
        : [],
      linkMl: temMl ? linkMl : undefined,
      linkShopee: temShopee ? linkShopee : undefined,
      temReview: true,
      temDuasLojas: temMl && temShopee,
      destaque: Boolean(produto?.data.destaque),
    });
  }

  for (const produto of produtosCat) {
    if (produtosUsados.has(produto.slug)) continue;
    const review = encontrarReviewDoProduto(produto, todosReviews);
    if (review) continue;

    const linkMl = produto.data.linkMl;
    const linkShopee = normalizarLinkShopee(produto.data.linkShopee);
    const temMl = linkAfiliadoValido(linkMl);
    const temShopee = linkAfiliadoValido(linkShopee);

    candidatos.push({
      titulo: produto.data.title,
      produtoSlug: produto.slug,
      reviewSlug: undefined,
      imagem: produto.data.imagem,
      loja: produto.data.loja,
      avaliacao: undefined,
      resumo: encurtarTexto(produto.data.description, 115),
      pros: [],
      contras: [],
      linkMl: temMl ? linkMl : undefined,
      linkShopee: temShopee ? linkShopee : undefined,
      temReview: false,
      temDuasLojas: temMl && temShopee,
      destaque: Boolean(produto.data.destaque),
    });
  }

  candidatos.sort((a, b) => {
    if (a.temReview !== b.temReview) return Number(b.temReview) - Number(a.temReview);
    const diffNota = (b.avaliacao || 0) - (a.avaliacao || 0);
    if (diffNota !== 0) return diffNota;
    if (a.temDuasLojas !== b.temDuasLojas) return Number(b.temDuasLojas) - Number(a.temDuasLojas);
    if (a.destaque !== b.destaque) return Number(b.destaque) - Number(a.destaque);
    if (b.pros.length !== a.pros.length) return b.pros.length - a.pros.length;
    return a.titulo.localeCompare(b.titulo, 'pt-BR');
  });

  const totalCatalogo = Math.max(produtosCat.length, candidatos.length);
  const itens = candidatos.slice(0, limite);
  const nomeCat = nomeCategoria(categoria);
  const qtd = itens.length;

  const titulo = `Melhores ${nomeCat} — Shopee e Mercado Livre`;

  const descricao =
    qtd === 1
      ? `Destaque de ${nomeCat}, atualizado automaticamente.`
      : `Top ${qtd} achados de ${nomeCat}, atualizados automaticamente.`;

  return {
    itens,
    totalCatalogo,
    titulo,
    descricao,
  };
}
