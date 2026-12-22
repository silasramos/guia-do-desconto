import cuponsRaw from '../data/cupons.json';
import { nomeCategoria } from '../data/site';

export type LojaCupom = 'shopee' | 'mercadolivre';

export interface Cupom {
  id: string;
  codigo: string;
  loja: LojaCupom;
  categoria: string;
  valor_minimo: number;
  desconto: string;
  descricao: string;
  validade: string;
  ativo: boolean;
}

export interface ProdutoParaCupom {
  loja?: LojaCupom | string;
  lojasDisponiveis?: LojaCupom[];
  categoria: string;
  preco?: number;
}

const cuponsLista: Cupom[] = cuponsRaw as Cupom[];

export function dataAtualYMD(dataReferencia: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(dataReferencia);
}

function normalizarCategoriaCupom(valor: string): string {
  const limpo = (valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (limpo === 'todas' || limpo === 'todos') return 'todas';
  if (limpo.startsWith('eletronicos')) return 'eletronicos';
  if (limpo.startsWith('casa') && limpo.includes('cozinha')) return 'casa cozinha';
  if (limpo.startsWith('ferramenta')) return 'ferramentas';
  if (limpo.startsWith('celular')) return 'celulares';
  if (limpo.startsWith('informatica') || limpo.includes('gamer')) return 'informatica gamer';
  if (limpo.startsWith('automotivo') || limpo.includes('veicular')) return 'automotivo';
  if (limpo.startsWith('beleza')) return 'beleza cuidados';
  if (limpo.startsWith('esporte') || limpo.includes('fitness')) return 'esporte fitness';
  if (limpo.startsWith('pet')) return 'pets';
  if (limpo.startsWith('utilidade')) return 'utilidades';
  return limpo;
}

export function categoriaCompativel(categoriaCupom: string, categoriaProduto: string): boolean {
  const catCupom = normalizarCategoriaCupom(categoriaCupom);
  if (catCupom === 'todas') return true;

  const catProdSlug = normalizarCategoriaCupom(categoriaProduto);
  const catProdNome = normalizarCategoriaCupom(nomeCategoria(categoriaProduto));
  return catCupom === catProdSlug || catCupom === catProdNome;
}

export function cupomEstaValido(cupom: Cupom, dataHoje: string = dataAtualYMD()): boolean {
  if (!cupom || cupom.ativo !== true) return false;
  if (!cupom.codigo || !cupom.codigo.trim()) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cupom.validade || '')) return false;
  return cupom.validade >= dataHoje;
}

export function formatarValidadeCupom(validade: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(validade)) return validade;
  const [ano, mes, dia] = validade.split('-');
  return `${dia}/${mes}/${ano}`;
}

export function estimarEconomiaReais(desconto: string, preco: number): number {
  const texto = (desconto || '').trim();
  const matchPercent = texto.match(/(\d+(?:[.,]\d+)?)\s*%/);
  if (matchPercent) {
    const pct = parseFloat(matchPercent[1].replace(',', '.'));
    return Number.isFinite(pct) && preco > 0 ? (preco * pct) / 100 : pct;
  }

  const matchReais = texto.match(/r\$\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)/i);
  if (matchReais) {
    const raw = (matchReais[1] || matchReais[2] || '0').replace(',', '.');
    const val = parseFloat(raw);
    return Number.isFinite(val) ? val : 0;
  }

  return 0;
}

export function listarCuponsValidos(dataReferencia: Date = new Date()): Cupom[] {
  const hoje = dataAtualYMD(dataReferencia);
  return cuponsLista
    .filter((cupom) => cupomEstaValido(cupom, hoje))
    .sort((a, b) => a.validade.localeCompare(b.validade));
}

export function obterMelhorCupom(
  produto: ProdutoParaCupom,
  dataReferencia: Date = new Date()
): Cupom | null {
  const hoje = dataAtualYMD(dataReferencia);
  const preco = typeof produto.preco === 'number' && Number.isFinite(produto.preco) ? produto.preco : 0;

  const lojasAceitas = new Set<string>(
    produto.lojasDisponiveis && produto.lojasDisponiveis.length > 0
      ? produto.lojasDisponiveis
      : produto.loja
        ? [produto.loja]
        : []
  );

  if (lojasAceitas.size === 0) return null;

  const candidatos = cuponsLista.filter((cupom) => {
    if (!cupomEstaValido(cupom, hoje)) return false;
    if (!lojasAceitas.has(cupom.loja)) return false;
    if (!categoriaCompativel(cupom.categoria, produto.categoria)) return false;
    if (preco < cupom.valor_minimo) return false;
    return true;
  });

  if (candidatos.length === 0) return null;

  candidatos.sort((a, b) => {
    const ecoA = estimarEconomiaReais(a.desconto, preco);
    const ecoB = estimarEconomiaReais(b.desconto, preco);
    if (ecoB !== ecoA) return ecoB - ecoA;

    const espA = normalizarCategoriaCupom(a.categoria) !== 'todas' ? 1 : 0;
    const espB = normalizarCategoriaCupom(b.categoria) !== 'todas' ? 1 : 0;
    if (espB !== espA) return espB - espA;

    if (b.valor_minimo !== a.valor_minimo) return b.valor_minimo - a.valor_minimo;
    return a.validade.localeCompare(b.validade);
  });

  return candidatos[0];
}
