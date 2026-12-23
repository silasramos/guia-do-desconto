import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DEFAULT_PRODUTOS_DIR = path.join(ROOT_DIR, 'src', 'content', 'produtos');
const DEFAULT_OUTPUT_FILE = path.join(ROOT_DIR, 'pinterest_pins.txt');
const SITE_URL = 'https://guiadosdescontos.com.br';

/**
 * Remove acentos e normaliza texto para uso seguro em parâmetros UTM.
 */
function slugify(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function unquote(valor) {
  const s = valor.trim();
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s
      .slice(1, -1)
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'")
      .replace(/\\n/g, '\n');
  }
  return s;
}

/**
 * Lê o frontmatter YAML simples (escalares, blocos >- / |-, listas inline e listas com "-").
 */
function parseFrontmatter(conteudo) {
  const match = conteudo.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { data: {}, body: conteudo };

  const rawYaml = match[1];
  const body = conteudo.slice(match[0].length).trim();
  const lines = rawYaml.split(/\r?\n/);
  const data = {};

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i++;
      continue;
    }

    const kvMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kvMatch) {
      i++;
      continue;
    }

    const key = kvMatch[1];
    const rest = kvMatch[2].trim();

    // Bloco multilinha (>- ou |-)
    if (rest === '>-' || rest === '>' || rest === '|-' || rest === '|') {
      const isLiteral = rest.startsWith('|');
      const blockLines = [];
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (nextLine.trim() === '') {
          blockLines.push('');
          i++;
          continue;
        }
        if (/^\s+/.test(nextLine)) {
          blockLines.push(nextLine.replace(/^\s{2}/, '').trimEnd());
          i++;
        } else {
          break;
        }
      }

      if (isLiteral) {
        data[key] = blockLines.join('\n').trim();
      } else {
        // Junta linhas dentro de cada parágrafo preservando quebras duplas
        const paragrafos = [];
        let atual = [];
        for (const bl of blockLines) {
          if (bl.trim() === '') {
            if (atual.length) {
              paragrafos.push(atual.join(' ').trim());
              atual = [];
            }
          } else {
            atual.push(bl.trim());
          }
        }
        if (atual.length) paragrafos.push(atual.join(' ').trim());
        data[key] = paragrafos.join('\n\n').trim();
      }
      continue;
    }

    // Lista YAML indentada
    if (rest === '') {
      const items = [];
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        const listMatch = nextLine.match(/^\s+-\s+(.*)$/);
        if (listMatch) {
          items.push(unquote(listMatch[1]));
          i++;
        } else if (nextLine.trim() === '') {
          i++;
        } else {
          break;
        }
      }
      data[key] = items.length > 0 ? items : '';
      continue;
    }

    // Lista inline: ["a", "b"]
    if (rest.startsWith('[') && rest.endsWith(']')) {
      const inner = rest.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(',').map((item) => unquote(item)).filter(Boolean)
        : [];
      i++;
      continue;
    }

    // Booleano ou número
    if (rest === 'true') {
      data[key] = true;
    } else if (rest === 'false') {
      data[key] = false;
    } else if (/^-?\d+(\.\d+)?$/.test(rest)) {
      data[key] = Number(rest);
    } else {
      data[key] = unquote(rest);
    }
    i++;
  }

  return { data, body };
}

function linkValido(link) {
  if (!link || typeof link !== 'string') return false;
  const limpo = link.trim();
  return /^https?:\/\//i.test(limpo) && !limpo.includes('[[');
}

function produtoPublicado(produto) {
  if (!produto.title || String(produto.title).includes('[[')) return false;
  return linkValido(produto.linkMl) || linkValido(produto.linkShopee);
}

/**
 * Mapeia categorias e produtos do site para as pastas do Pinterest.
 */
function mapearPastaPinterest(produto) {
  const cat = String(produto.categoria || '').toLowerCase().trim();
  const texto = `${produto.slug || ''} ${produto.title || ''}`.toLowerCase();

  if (cat === 'casa-cozinha') {
    if (
      /(air fryer|fritadeira|cafeteira|liquidificador|batedeira|panela el[eé]trica|mixer|processador|sanduicheira|torradeira)/.test(
        texto
      )
    ) {
      return 'Air Fryer e Eletroportáteis';
    }
    return 'Cozinha Pequena Organizada';
  }

  if (cat === 'utilidades') {
    if (/(arm[aá]rio|c[oô]moda|sapateira|estante|prateleira)/.test(texto) && /(cozinha)/.test(texto)) {
      return 'Cozinha Pequena Organizada';
    }
    if (/(c[oô]moda|sapateira|arm[aá]rio|guarda-roupa|mesa|rack)/.test(texto)) {
      return 'Móveis para Espaços Pequenos';
    }
    return 'Organização de Casa';
  }

  if (cat === 'ferramentas') {
    return 'Ferramentas para Casa';
  }

  if (cat === 'celulares' || cat === 'eletronicos' || cat === 'informatica-gamer') {
    return 'Celulares e Eletrônicos';
  }

  if (cat === 'beleza-cuidados') {
    return 'Beleza e Cuidados Pessoais';
  }

  if (cat === 'automotivo') {
    if (/(c[aâ]mera|dashcam|gps|som|carregador)/.test(texto)) {
      return 'Celulares e Eletrônicos';
    }
    return 'Automotivo';
  }

  if (cat === 'pets') {
    return 'Cuidados com Pets';
  }

  if (cat === 'esporte-fitness') {
    return 'Beleza e Cuidados Pessoais';
  }

  return 'Organização de Casa';
}

/**
 * Extrai o resumo principal e as especificações (bullets) da descrição do produto.
 */
function extrairResumoEEspecificacoes(description) {
  const texto = String(description || '').replace(/\r\n/g, '\n').trim();
  const linhas = texto.split('\n').map((l) => l.trim()).filter(Boolean);

  const paragrafoPrincipal = [];
  const especificacoes = [];
  let emSecaoLista = false;

  for (const linha of linhas) {
    if (linha.startsWith('🔹') || linha.startsWith('📦') || /^principais caracter[íi]sticas/i.test(linha)) {
      emSecaoLista = true;
      continue;
    }

    if (linha.startsWith('•') || linha.startsWith('- ')) {
      const limpo = linha.replace(/^[•-]\s*/, '').trim();
      if (limpo && !/vendido pela|curtidas|nota \d/i.test(limpo)) {
        especificacoes.push(limpo);
      }
      continue;
    }

    if (!emSecaoLista) {
      paragrafoPrincipal.push(linha);
    }
  }

  const resumo = paragrafoPrincipal.join(' ').replace(/\s+/g, ' ').trim();
  return { resumo, especificacoes };
}

function truncarSemCortarPalavra(texto, limite) {
  const limpo = String(texto || '').replace(/\s+/g, ' ').trim();
  if (limpo.length <= limite) return limpo;
  const corte = limpo.slice(0, limite - 1);
  const ultimoEspaco = corte.lastIndexOf(' ');
  return (ultimoEspaco > 20 ? corte.slice(0, ultimoEspaco) : corte).trim();
}

function montarTituloSEO(title) {
  const limpo = String(title || '').replace(/\s+/g, ' ').trim();
  if (limpo.length <= 100) return limpo;
  // Tenta cortar antes de separadores longos (" — ", " | ", " - ") se couber bem
  const partes = limpo.split(/\s+[—|]\s+/);
  if (partes[0] && partes[0].length >= 25 && partes[0].length <= 100) {
    return partes[0].trim();
  }
  return truncarSemCortarPalavra(limpo, 100);
}

function montarDescricaoPin(produto) {
  const { resumo, especificacoes } = extrairResumoEEspecificacoes(produto.description);
  const prefixo = '#publi (link de afiliado). ';
  const sufixo = ' Veja detalhes e link da oferta no site.';

  // Pega a primeira frase do resumo + até 2 especificações curtas
  const primeiraFrase = (resumo.match(/^[^.!?]+[.!?]/) || [resumo])[0].trim();
  const destaques = especificacoes.slice(0, 2).join('; ');

  let corpo = primeiraFrase;
  if (destaques) {
    corpo = `${primeiraFrase} Destaques: ${destaques}.`;
  }

  // Remove qualquer menção eventual a valores em R$
  corpo = corpo.replace(/R\$\s*\d+(?:[.,]\d+)?/gi, '').replace(/\s+/g, ' ').trim();

  const maxCorpo = 480 - prefixo.length - sufixo.length;
  if (corpo.length > maxCorpo) {
    corpo = truncarSemCortarPalavra(corpo, maxCorpo);
    if (!/[.!?]$/.test(corpo)) corpo += '.';
  }

  return `${prefixo}${corpo}${sufixo}`;
}

function resolverImagemLocal(imagemCampo) {
  if (!imagemCampo || typeof imagemCampo !== 'string') return '';
  const limpo = imagemCampo.trim();
  let relativo = '';

  if (limpo.startsWith('@/assets/')) {
    relativo = path.join('src', 'assets', limpo.slice('@/assets/'.length));
  } else if (limpo.startsWith('/assets/')) {
    relativo = path.join('src', 'assets', limpo.slice('/assets/'.length));
  } else if (limpo.startsWith('assets/')) {
    relativo = path.join('src', limpo);
  } else {
    relativo = limpo;
  }

  const absoluto = path.join(ROOT_DIR, relativo);
  return fs.existsSync(absoluto) ? relativo.replace(/\\/g, '/') : '';
}

function parseCsvLine(line) {
  const cols = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((ch === ',' || ch === ';') && !inQuotes) {
      cols.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cols.push(current.trim());
  return cols;
}

function carregarProdutosDeArquivo(caminho) {
  const ext = path.extname(caminho).toLowerCase();
  const bruto = fs.readFileSync(caminho, 'utf8');

  if (ext === '.json') {
    const parsed = JSON.parse(bruto);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    return arr.map((item) => ({
      slug: item.slug || slugify(item.title),
      ...item,
    }));
  }

  if (ext === '.csv') {
    const linhas = bruto.split(/\r?\n/).filter((l) => l.trim());
    if (linhas.length < 2) return [];
    const headers = parseCsvLine(linhas[0]);
    return linhas.slice(1).map((linha) => {
      const vals = parseCsvLine(linha);
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = vals[idx] || '';
      });
      if (!obj.slug && obj.title) obj.slug = slugify(obj.title);
      return obj;
    });
  }

  // Markdown
  const slug = path.basename(caminho, ext);
  const { data } = parseFrontmatter(bruto);
  return [{ slug, ...data }];
}

function carregarProdutos(entrada) {
  const stats = fs.statSync(entrada);
  if (stats.isDirectory()) {
    const arquivos = fs
      .readdirSync(entrada)
      .filter((f) => /\.(md|json|csv)$/i.test(f))
      .sort();
    return arquivos.flatMap((f) => carregarProdutosDeArquivo(path.join(entrada, f)));
  }
  return carregarProdutosDeArquivo(entrada);
}

function parseArgs(argv) {
  const args = { input: DEFAULT_PRODUTOS_DIR, output: DEFAULT_OUTPUT_FILE };
  for (let i = 0; i < argv.length; i++) {
    if ((argv[i] === '--input' || argv[i] === '-i') && argv[i + 1]) {
      args.input = path.resolve(argv[++i]);
    } else if ((argv[i] === '--output' || argv[i] === '-o') && argv[i + 1]) {
      args.output = path.resolve(argv[++i]);
    }
  }
  return args;
}

function main() {
  const { input, output } = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(input)) {
    console.error(`Caminho de entrada não encontrado: ${input}`);
    process.exit(1);
  }

  const todosProdutos = carregarProdutos(input);
  const publicados = todosProdutos.filter(produtoPublicado);

  const pins = publicados.map((produto, idx) => {
    const pasta = mapearPastaPinterest(produto);
    const utmCampaign = slugify(pasta);
    const slug = produto.slug;
    const urlComUtm = `${SITE_URL}/produtos/${slug}/?utm_source=pinterest&utm_medium=organico&utm_campaign=${utmCampaign}&utm_content=${slug}`;
    const tituloSeo = montarTituloSEO(produto.title);
    const descricao = montarDescricaoPin(produto);
    const altText = String(produto.imagemAlt || produto.title || '').replace(/\s+/g, ' ').trim();
    const imagemLocal = resolverImagemLocal(produto.imagem);
    const { especificacoes } = extrairResumoEEspecificacoes(produto.description);

    return {
      numero: String(idx + 1).padStart(2, '0'),
      slug,
      categoriaSite: produto.categoria || '',
      pasta,
      tituloSeo,
      descricao,
      especificacoes: especificacoes.slice(0, 3),
      urlComUtm,
      altText,
      imagemLocal: imagemLocal || '(imagem local não encontrada)',
    };
  });

  // Contagem por pasta
  const contagemPorPasta = {};
  for (const pin of pins) {
    contagemPorPasta[pin.pasta] = (contagemPorPasta[pin.pasta] || 0) + 1;
  }

  const linhasSaida = [
    '====================================================================',
    'PACOTE DE PINS DO PINTEREST — GUIA DOS DESCONTOS',
    `Gerado em: ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`,
    `Total de produtos publicados processados: ${pins.length}`,
    '====================================================================',
    '',
    'RESUMO POR PASTA:',
    ...Object.entries(contagemPorPasta)
      .sort((a, b) => b[1] - a[1])
      .map(([pasta, qtd]) => `- ${pasta}: ${qtd} pin(s)`),
    '',
    '====================================================================',
    '',
  ];

  for (const pin of pins) {
    linhasSaida.push(
      `PIN ${pin.numero} (${pin.slug})`,
      `Pasta de destino: ${pin.pasta}`,
      `Categoria no site: ${pin.categoriaSite}`,
      `Título SEO: ${pin.tituloSeo}`,
      `Descrição: ${pin.descricao}`,
      `Especificações principais: ${pin.especificacoes.join(' | ') || '(ver descrição)'}`,
      `Link com UTM: ${pin.urlComUtm}`,
      `Texto alternativo (alt text): ${pin.altText}`,
      `Imagem local de referência: ${pin.imagemLocal}`,
      '--------------------------------------------------------------------',
      ''
    );
  }

  fs.writeFileSync(output, linhasSaida.join('\n'), 'utf8');

  console.log(`Pacote gerado com sucesso: ${output}`);
  console.log(`Total de Pins: ${pins.length}`);
  for (const [pasta, qtd] of Object.entries(contagemPorPasta).sort((a, b) => b[1] - a[1])) {
    console.log(`  - ${pasta}: ${qtd}`);
  }
}

main();
