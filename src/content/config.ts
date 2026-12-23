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
      tags: z.array(z.string()).optional(),
      reviewSlug: z.string().optional(),
      linkMl: z.string().optional(),
      linkShopee: z.string().optional(),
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

export const collections = { produtos, reviews };