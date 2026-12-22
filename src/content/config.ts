import { defineCollection, z } from 'astro:content';

// Coleção de Produtos (Vitrine)
const produtos = defineCollection({
  type: 'content',
  schema: z.object({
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
  }),
});

// Coleção de Reviews
const reviews = defineCollection({
  type: 'content',
  schema: z.object({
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
  }),
});

export const collections = { produtos, reviews };