import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { itemPublicado, nomeCategoria } from '../data/site';

export const prerender = true;

interface ItemBusca {
  t: 'p' | 'r' | 'c' | 'g'; // produto, review, comparativo, guia
  n: string;                 // título exibido
  u: string;                 // url relativa
  c: string;                 // categoria (label)
  k?: string;                // palavras extras para busca (marca, tags, vs)
}

export const GET: APIRoute = async () => {
  const itens: ItemBusca[] = [];

  try {
    const guias = await getCollection('guias');
    for (const g of guias) {
      itens.push({
        t: 'g',
        n: g.data.title,
        u: `/guias/${g.slug}/`,
        c: nomeCategoria(g.data.categoria),
        k: (g.data.tags || []).join(' '),
      });
    }
  } catch {}

  try {
    const comparativos = await getCollection('comparativos');
    for (const c of comparativos) {
      itens.push({
        t: 'c',
        n: c.data.title,
        u: `/comparativos/${c.slug}/`,
        c: nomeCategoria(c.data.categoria),
        k: [
          c.data.produtoA?.nome,
          c.data.produtoA?.marca,
          c.data.produtoB?.nome,
          c.data.produtoB?.marca,
        ]
          .filter(Boolean)
          .join(' '),
      });
    }
  } catch {}

  try {
    const reviews = await getCollection('reviews', ({ data }) => itemPublicado(data));
    for (const r of reviews) {
      itens.push({
        t: 'r',
        n: r.data.produtoNome || r.data.title,
        u: `/reviews/${r.slug}/`,
        c: nomeCategoria(r.data.categoria),
        k: [r.data.title, r.data.produtoMarca, r.data.tag].filter(Boolean).join(' '),
      });
    }
  } catch {}

  try {
    const produtos = await getCollection('produtos', ({ data }) => itemPublicado(data));
    for (const p of produtos) {
      itens.push({
        t: 'p',
        n: p.data.title,
        u: `/produtos/${p.slug}/`,
        c: nomeCategoria(p.data.categoria),
        k: (p.data.tags || []).join(' '),
      });
    }
  } catch {}

  return new Response(JSON.stringify(itens), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
