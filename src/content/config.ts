import { defineCollection, z } from 'astro:content';

// Coleção de Produtos (Vitrine)
const produtos = defineCollection({
  type: 'content',
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      categoria: z.enum([
        'casa-cozinha',
        'ferramentas',
        'eletronicos',
        'celulares',
        'utilidades',
        'automotivo',
        'beleza-cuidados',
        'esporte-fitness',
        'informatica-gamer',
        'pets',
      ]),
      precoMedio: z.number().optional(),
      unidade: z.string().optional(),
      loja: z.enum(['mercadolivre', 'shopee']),
      imagem: z.string().optional(), // Caminho relativo para importação
      imagemAlt: z.string().optional(),
      destaque: z.boolean().optional(),
      dataPublicacao: z.string().optional(),
      tags: z.array(z.string()).optional(),
      reviewSlug: z.string().optional(),
      linkMl: z.string().optional(),
      linkShopee: z.string().optional(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
    })
    .strict()
    .refine(
      (data) => Boolean(data.imagem && data.imagem.trim().length > 0),
      {
        message: 'Produto precisa ter o campo "imagem" preenchido.',
        path: ['imagem'],
      }
    ),
});

// Coleção de Reviews
const reviews = defineCollection({
  type: 'content',
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      categoria: z.enum([
        'casa-cozinha',
        'ferramentas',
        'eletronicos',
        'celulares',
        'utilidades',
        'automotivo',
        'beleza-cuidados',
        'esporte-fitness',
        'informatica-gamer',
        'pets',
      ]),
      produtoNome: z.string(),
      produtoMarca: z.string().optional(),
      precoAtual: z.number().optional(),
      avaliacao: z.number().min(1).max(5).optional(),
      pros: z.array(z.string()),
      contras: z.array(z.string()),
      verdito: z.string().optional(),
      produtoSlug: z.string().optional(),
      linkMl: z.string().optional(),
      linkShopee: z.string().optional(),
      tag: z.string().optional(),
      imagemFundo: z.string().optional(),
      imagens: z.array(z.string()).optional(),
      seoTitle: z.string().optional(),
      seoDescription: z.string().optional(),
    })
    .strict()
    .refine(
      (data) =>
        Boolean(
          (data.imagens && data.imagens.some((img) => img.trim().length > 0)) ||
            (data.imagemFundo && data.imagemFundo.trim().length > 0)
        ),
      {
        message: 'Review precisa ter pelo menos uma foto em "imagens" (lista) ou "imagemFundo".',
        path: ['imagens'],
      }
    ),
});

// Coleção de Guias ("Melhores por Categoria")
const guias = defineCollection({
  type: 'content',
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      categoria: z.enum([
        'casa-cozinha',
        'ferramentas',
        'eletronicos',
        'celulares',
        'utilidades',
        'automotivo',
        'beleza-cuidados',
        'esporte-fitness',
        'informatica-gamer',
        'pets',
      ]),
      atualizadoEm: z.string(),
      totalProdutos: z.number(),
      produtosSlugs: z.array(z.string()),
      catalogoSlugs: z.array(z.string()).optional(),
      itens: z.array(
        z.object({
          titulo: z.string(),
          produtoSlug: z.string().optional(),
          reviewSlug: z.string().optional(),
          imagem: z.string().optional(),
          loja: z.string().optional(),
          avaliacao: z.number().optional(),
          resumo: z.string(),
          pros: z.array(z.string()),
          contras: z.array(z.string()),
          linkMl: z.string().optional(),
          linkShopee: z.string().optional(),
        })
      ),
      resumoPros: z.array(z.string()).optional(),
      resumoContras: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      pinterestTitulo: z.string().optional(),
      pinterestDescricao: z.string().optional(),
    })
    .strict(),
});

// Coleção de Comparativos ("Produto A vs Produto B")
const comparativos = defineCollection({
  type: 'content',
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      categoria: z.enum([
        'casa-cozinha',
        'ferramentas',
        'eletronicos',
        'celulares',
        'utilidades',
        'automotivo',
        'beleza-cuidados',
        'esporte-fitness',
        'informatica-gamer',
        'pets',
      ]),
      atualizadoEm: z.string(),
      vereditoRapido: z.string(),
      vencedorSugerido: z.enum(['A', 'B', 'empate']).optional(),
      produtoA: z.object({
        nome: z.string(),
        marca: z.string().optional(),
        slug: z.string().optional(),
        reviewSlug: z.string().optional(),
        imagem: z.string().optional(),
        avaliacao: z.number().optional(),
        lojaPrincipal: z.string().optional(),
        pontosFortes: z.array(z.string()),
        pontosAtencao: z.array(z.string()),
        linkMl: z.string().optional(),
        linkShopee: z.string().optional(),
      }),
      produtoB: z.object({
        nome: z.string(),
        marca: z.string().optional(),
        slug: z.string().optional(),
        reviewSlug: z.string().optional(),
        imagem: z.string().optional(),
        avaliacao: z.number().optional(),
        lojaPrincipal: z.string().optional(),
        pontosFortes: z.array(z.string()),
        pontosAtencao: z.array(z.string()),
        linkMl: z.string().optional(),
        linkShopee: z.string().optional(),
      }),
      tabelaComparativa: z.array(
        z.object({
          criterio: z.string(),
          valorA: z.string(),
          valorB: z.string(),
        })
      ),
      pinterestTitulo: z.string().optional(),
      pinterestDescricao: z.string().optional(),
    })
    .strict(),
});

// Coleção de Blog (Artigos e Guias de Escolha)
const blog = defineCollection({
  type: 'content',
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      categoria: z.enum([
        'casa-cozinha',
        'ferramentas',
        'eletronicos',
        'celulares',
        'utilidades',
        'automotivo',
        'beleza-cuidados',
        'esporte-fitness',
        'informatica-gamer',
        'pets',
      ]),
      dataPublicacao: z.string(),
      atualizadoEm: z.string().optional(),
      draft: z.boolean().optional().default(false),
      imagemCapa: z.string().optional(),
      imagemCapaAlt: z.string().optional(),
      tema: z.string().optional(),
      tags: z.array(z.string()).optional(),
      produtosSlugs: z.array(z.string()).optional(),
      guiaSlug: z.string().optional(),
    })
    .strict(),
});

export const collections = { produtos, reviews, guias, comparativos, blog };