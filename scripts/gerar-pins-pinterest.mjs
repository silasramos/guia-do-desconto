import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DEFAULT_PRODUTOS_DIR = path.join(ROOT_DIR, 'src', 'content', 'produtos');
const DEFAULT_OUTPUT_FILE = path.join(ROOT_DIR, 'pinterest_pins.txt');
const DEFAULT_IMAGES_DIR = path.join(ROOT_DIR, 'imagens_pins');
const SITE_URL = 'https://guiadosdescontos.com.br';

const PIN_WIDTH = 1000;
const PIN_HEIGHT = 1500;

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

function escapeXml(texto) {
  return String(texto || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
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

    if (rest.startsWith('[') && rest.endsWith(']')) {
      const inner = rest.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(',').map((item) => unquote(item)).filter(Boolean)
        : [];
      i++;
      continue;
    }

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

const PASTAS_PINTEREST_UTM = {
  'Eletroportáteis': 'eletroportateis',
  'Linha Branca': 'linha-branca',
  'TV, Som e Imagem': 'tv-som-e-imagem',
  'Informática & Gamer': 'informatica-e-gamer',
  'Cozinha Pequena Organizada': 'cozinha-pequena-organizada',
  'Ferramentas para Casa': 'ferramentas-para-casa',
  Automotivo: 'automotivo',
  'Celulares e Eletrônicos': 'celulares-e-eletronicos',
  'Beleza e Cuidados Pessoais': 'beleza-e-cuidados-pessoais',
  'Esporte & Fitness': 'esporte-e-fitness',
  'Achadinhos para Pets': 'achadinhos-para-pets',
};

const EXCLUSOES_LINHA_BRANCA = [
  'air fryer',
  'airfryer',
  'fritadeira',
  'portatil',
  'ima de geladeira',
  'imas de geladeira',
  'cortador',
  'scrapbook',
  'bottons',
  'organizador',
  'prateleira',
  'dispenser',
  'termometro',
  'pote ',
  'tigela',
  'capa ',
  'capa para',
  'capa de',
  'adesivo',
  'suporte ',
  'base ',
  'rodinha',
  'amortecedor',
  'coxim',
  'batente',
  'homocinetica',
  'cambio',
  'mangueira',
  'borracha',
  'puxador',
  'peca ',
  'pecas ',
  'kit reparo',
  'termostato',
  'placa ',
  'rede eletrica',
  'brinquedo',
  'infantil',
  'mini ',
  'alta pressao',
  'de pressao',
  'pressao',
  'lbf',
  'psi',
  'vonder',
  'karcher',
  'wap',
  'jato',
  'automotiv',
  'carro',
  'fiesta',
  'corsa',
  'palio',
];

const TERMOS_LINHA_BRANCA = [
  'geladeira',
  'refrigerador',
  'duplex',
  'frost free',
  'fogao',
  'cooktop',
  'forno de embutir',
  'freezer',
  'maquina de lavar',
  'lavadora',
  'tanquinho',
  'lava-loucas',
  'lava loucas',
  'coifa',
  'depurador',
];

const EXCLUSOES_TV_SOM = [
  'farol',
  'automotiv',
  'carro',
  'moto ',
  'hb20',
  'milha',
  'estrela',
  'galaxia',
  'astronauta',
  'luz noturna',
  'luminaria',
];

const TERMOS_TV_SOM = [
  'smart tv',
  'televisao',
  'soundbar',
  'caixa de som',
  'home theater',
  'projetor',
  'suporte de tv',
  'suporte tv',
  'suporte para tv',
];

const EXCLUSOES_ELETROPORTATEIS = [
  'papel manteiga',
  'forma de silicone',
  'forma silicone',
  'tapete silicone',
  'capa ',
  'capa para',
  'capa de',
  'cesto descartavel',
  'automotiv',
];

const TERMOS_ELETROPORTATEIS = [
  'air fryer',
  'airfryer',
  'fritadeira eletrica',
  'fritadeira sem oleo',
  'liquidificador',
  'cafeteira',
  'batedeira',
  'panela eletrica',
  'aspirador portatil',
  'aspirador de po portatil',
];

const EXCLUSOES_INFORMATICA_GAMER = [
  'monitor cardiaco',
  'monitor de pressao',
  'monitor pressao',
  'monitor de glicemia',
  'monitor bebe',
  'baba eletronica',
  'monitor selfie',
  'aheadset',
  'capa ',
  'capa para',
  'capa de',
  'pelicula',
  'adesivo',
];

const TERMOS_INFORMATICA_GAMER = [
  'notebook',
  'monitor',
  'teclado mecanico',
  'mouse gamer',
  'headset',
  'cadeira gamer',
  'webcam',
  'ssd',
  'roteador',
  'suporte para notebook',
  'suporte notebook',
  'mouse sem fio',
];

function normalizarSemAcento(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function ehLinhaBrancaReal(textoNorm, cat) {
  if (cat === 'automotivo') return false;
  if (EXCLUSOES_LINHA_BRANCA.some((exc) => textoNorm.includes(exc))) return false;
  return TERMOS_LINHA_BRANCA.some((termo) => textoNorm.includes(termo));
}

function ehTvSomImagemReal(textoNorm, cat) {
  if (cat === 'automotivo') return false;
  if (EXCLUSOES_TV_SOM.some((exc) => textoNorm.includes(exc))) return false;
  return TERMOS_TV_SOM.some((termo) => textoNorm.includes(termo));
}

function ehEletroportatilReal(textoNorm) {
  if (EXCLUSOES_ELETROPORTATEIS.some((exc) => textoNorm.includes(exc))) return false;
  return TERMOS_ELETROPORTATEIS.some((termo) => textoNorm.includes(termo));
}

function ehInformaticaGamerReal(textoNorm) {
  if (EXCLUSOES_INFORMATICA_GAMER.some((exc) => textoNorm.includes(exc))) return false;
  if (
    textoNorm.includes('notebook') &&
    ['mochila', 'bolsa', 'pasta', 'maleta'].some((w) => textoNorm.includes(w)) &&
    !textoNorm.includes('suporte')
  ) {
    return false;
  }
  return TERMOS_INFORMATICA_GAMER.some((termo) => textoNorm.includes(termo));
}

/**
 * Mapeia categorias e produtos do site para as 11 pastas exatas do Pinterest
 * (alinhadas ao 01_Buscador_de_Ofertas).
 */
function mapearPastaPinterest(produto) {
  const cat = String(produto.categoria || '').toLowerCase().trim();
  const textoNorm = normalizarSemAcento(`${produto.slug || ''} ${produto.title || ''}`);

  if (ehLinhaBrancaReal(textoNorm, cat)) {
    return 'Linha Branca';
  }
  if (ehTvSomImagemReal(textoNorm, cat)) {
    return 'TV, Som e Imagem';
  }
  if (ehEletroportatilReal(textoNorm)) {
    return 'Eletroportáteis';
  }
  if (cat === 'informatica-gamer' || ehInformaticaGamerReal(textoNorm)) {
    if (textoNorm.includes('monitor') && textoNorm.includes('selfie')) {
      return 'Celulares e Eletrônicos';
    }
    return 'Informática & Gamer';
  }
  if (
    cat === 'pets' ||
    /(comedouro|bebedouro pet|fonte pet|fonte bebedouro|fonte para gato|fonte para cachorro|cama pet|maquina de tosa|arranhador|caminha|casinha pet|casinha para cachorro|casinha para gato|casinha cachorro|casinha gato|caixa de areia|caixa transporte pet|aparador de pelos pet)/.test(
      textoNorm
    ) ||
    (/\b(pet|pets|gato|gatos|cachorro|caes)\b/.test(textoNorm) &&
      /(cama|fonte|tosa|casinha|aparador de pelos)/.test(textoNorm))
  ) {
    return 'Achadinhos para Pets';
  }
  if (
    cat === 'esporte-fitness' ||
    /(bicicleta|ergometrica|haltere|barra fixa|mochila trilha|tenis corrida|garrafa termica esportiva|barraca camping|barraca de camping|acampamento|colchonete|tapete de yoga|faixa elastica)/.test(
      textoNorm
    )
  ) {
    return 'Esporte & Fitness';
  }
  if (
    cat === 'ferramentas' ||
    /(parafusadeira|furadeira|jogo de ferramentas|kit de ferramentas|catraca|chave de impacto|trena laser|lavadora de alta pressao|lavadora de pressao)/.test(
      textoNorm
    )
  ) {
    return 'Ferramentas para Casa';
  }
  if (
    cat === 'automotivo' ||
    /(capacete|suporte veicular|suporte celular veicular|aspirador automotivo|multimidia|camera veicular|compressor de ar)/.test(
      textoNorm
    )
  ) {
    return 'Automotivo';
  }
  if (
    cat === 'beleza-cuidados' ||
    /(escova secadora|secador|chapinha|alisador|barbeador|maquina de cortar cabelo|massageador|porta joias)/.test(
      textoNorm
    )
  ) {
    return 'Beleza e Cuidados Pessoais';
  }
  if (
    cat === 'celulares' ||
    cat === 'eletronicos' ||
    /(smartphone|fone bluetooth|smartwatch|carregador turbo|power bank)/.test(textoNorm)
  ) {
    return 'Celulares e Eletrônicos';
  }

  return 'Cozinha Pequena Organizada';
}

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
  const partes = limpo.split(/\s+[—|]\s+/);
  if (partes[0] && partes[0].length >= 25 && partes[0].length <= 100) {
    return partes[0].trim();
  }
  return truncarSemCortarPalavra(limpo, 100);
}

/**
 * Título curto (até ~54 caracteres) para ficar grande e legível dentro da arte 1000x1500.
 */
function montarTituloCurtoArte(title) {
  let limpo = String(title || '').replace(/\s+/g, ' ').trim();
  const primeiraParte = limpo.split(/\s+[—–|]\s+/)[0]?.trim() || limpo;
  if (primeiraParte.length >= 18) {
    limpo = primeiraParte;
  }
  if (limpo.length <= 58) return limpo;
  return truncarSemCortarPalavra(limpo, 58);
}

function quebrarLinhas(texto, maxCharsPorLinha, maxLinhas) {
  const palavras = String(texto || '').split(/\s+/).filter(Boolean);
  const linhas = [];
  let atual = '';

  for (const palavra of palavras) {
    const tentativa = atual ? `${atual} ${palavra}` : palavra;
    if (tentativa.length <= maxCharsPorLinha) {
      atual = tentativa;
    } else {
      if (atual) linhas.push(atual);
      atual = palavra;
      if (linhas.length === maxLinhas - 1) {
        break;
      }
    }
  }

  if (atual && linhas.length < maxLinhas) {
    linhas.push(atual);
  }

  // Se sobrou texto além de maxLinhas, ajusta última linha com reticências se necessário
  const consumidas = linhas.join(' ').split(/\s+/).length;
  if (consumidas < palavras.length && linhas.length > 0) {
    const ultima = linhas[linhas.length - 1];
    linhas[linhas.length - 1] = ultima.length > maxCharsPorLinha - 1
      ? `${ultima.slice(0, maxCharsPorLinha - 3)}...`
      : `${ultima}...`;
  }

  return linhas;
}

function montarDescricaoPin(produto) {
  const { resumo } = extrairResumoEEspecificacoes(produto.description);
  const sufixo = ' Veja os detalhes no site. #publi (link de afiliado)';

  // Pega apenas a primeira frase objetiva e limita para ficar curta no celular
  let primeiraFrase = (resumo.match(/^[^.!?]+[.!?]/) || [resumo])[0]
    .replace(/R\$\s*\d+(?:[.,]\d+)?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const maxFrase = 140;
  if (primeiraFrase.length > maxFrase) {
    primeiraFrase = truncarSemCortarPalavra(primeiraFrase, maxFrase);
    if (!/[.!?]$/.test(primeiraFrase)) primeiraFrase += '.';
  } else if (primeiraFrase && !/[.!?]$/.test(primeiraFrase)) {
    primeiraFrase += '.';
  }

  return `${primeiraFrase}${sufixo}`.trim();
}

function descreverAmbienteParaPrompt(pasta) {
  const mapa = {
    'Eletroportáteis': 'bancada moderna e bem organizada de uma cozinha brasileira limpa',
    'Linha Branca': 'cozinha ou área de serviço moderna, ampla e bem iluminada',
    'TV, Som e Imagem': 'sala de estar moderna e aconchegante com iluminação equilibrada',
    'Informática & Gamer': 'setup moderno e limpo de escritório ou quarto gamer bem iluminado',
    'Cozinha Pequena Organizada': 'cozinha compacta ou ambiente residencial moderno, limpo e organizado',
    'Ferramentas para Casa': 'bancada limpa de oficina doméstica com madeira clara',
    Automotivo: 'ambiente automotivo limpo e bem iluminado',
    'Celulares e Eletrônicos': 'mesa moderna e limpa de home office ou setup minimalista',
    'Beleza e Cuidados Pessoais': 'bancada clara e elegante de cuidados pessoais',
    'Esporte & Fitness': 'ambiente moderno de treino em casa, academia ou ar livre bem iluminado',
    'Achadinhos para Pets': 'sala de estar clara, limpa e acolhedora',
  };
  return mapa[pasta] || 'ambiente residencial claro, limpo e organizado';
}

function montarPromptImagemIA(pasta, tituloCurto) {
  const ambiente = descreverAmbienteParaPrompt(pasta);
  return (
    `Use a foto do produto anexada como referência obrigatória e mantenha o produto exatamente idêntico (mesmo formato, cor, marca e detalhes, sem inventar peças). ` +
    `Crie uma imagem vertical no formato Pinterest 2:3 (1000 x 1500 px) colocando o produto em destaque em ${ambiente}, com iluminação natural suave e fundo limpo. ` +
    `Deixe o produto ocupando cerca de 2/3 do quadro, com uma área superior clara e livre para título ("${tituloCurto}"), sem escrever nenhum preço (R$), sem selos falsos e sem marcas d'água.`
  );
}

function resolverImagem(imagemCampo) {
  if (!imagemCampo || typeof imagemCampo !== 'string') {
    return { relativo: '', absoluto: '' };
  }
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
  if (!fs.existsSync(absoluto)) {
    return { relativo: '', absoluto: '' };
  }
  return { relativo: relativo.replace(/\\/g, '/'), absoluto };
}

/**
 * Gera uma imagem pronta de 1000 x 1500 px (formato 2:3 do Pinterest)
 * combinando layout limpo + foto real do produto sem cortes.
 */
async function gerarImagemPin({
  absolutoImagem,
  destinoArquivo,
  pasta,
  tituloCurto,
}) {
  const linhasTitulo = quebrarLinhas(tituloCurto, 24, 3);
  const fontSize = linhasTitulo.length >= 3 ? 50 : 58;
  const lineHeight = Math.round(fontSize * 1.2);
  const startY = linhasTitulo.length === 1 ? 265 : linhasTitulo.length === 2 ? 235 : 210;

  const badgeTexto = `ACHADO • ${pasta.toUpperCase()}`;
  const badgeWidth = Math.min(880, Math.max(360, badgeTexto.length * 16 + 72));
  const badgeX = Math.round((PIN_WIDTH - badgeWidth) / 2);

  const tituloSvg = linhasTitulo
    .map(
      (linha, i) =>
        `<text x="500" y="${startY + i * lineHeight}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${fontSize}" font-weight="800" fill="#0F172A">${escapeXml(linha)}</text>`
    )
    .join('\n    ');

  const svgOverlay = Buffer.from(`
<svg width="${PIN_WIDTH}" height="${PIN_HEIGHT}" viewBox="0 0 ${PIN_WIDTH} ${PIN_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="32%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#F1F5F9"/>
    </linearGradient>
  </defs>

  <rect width="${PIN_WIDTH}" height="${PIN_HEIGHT}" fill="url(#bgGrad)"/>

  <!-- Faixa superior discreta da marca -->
  <rect x="0" y="0" width="${PIN_WIDTH}" height="16" fill="#EA580C"/>

  <!-- Selo da pasta -->
  <rect x="${badgeX}" y="68" width="${badgeWidth}" height="56" rx="28" fill="#EA580C"/>
  <text x="500" y="104" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="700" letter-spacing="1" fill="#FFFFFF">${escapeXml(badgeTexto)}</text>

  <!-- Título grande legível no celular -->
  ${tituloSvg}

  <!-- Moldura branca para a foto real do produto -->
  <rect x="64" y="428" width="872" height="900" rx="32" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>

  <!-- Rodapé com domínio -->
  <rect x="200" y="1372" width="600" height="68" rx="34" fill="#0F172A"/>
  <text x="500" y="1415" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="700" fill="#FFFFFF">guiadosdescontos.com.br</text>
</svg>
  `);

  const fotoRedimensionada = await sharp(absolutoImagem)
    .resize(800, 820, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    })
    .png()
    .toBuffer();

  fs.mkdirSync(path.dirname(destinoArquivo), { recursive: true });

  await sharp(svgOverlay)
    .composite([
      {
        input: fotoRedimensionada,
        left: 100,
        top: 468,
      },
    ])
    .png({ compressionLevel: 9 })
    .toFile(destinoArquivo);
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
  const args = {
    input: DEFAULT_PRODUTOS_DIR,
    output: DEFAULT_OUTPUT_FILE,
    imagesDir: DEFAULT_IMAGES_DIR,
    batchDir: '',
    historyFile: '',
    ignorarHistorico: false,
    semImagens: false,
  };
  for (let i = 0; i < argv.length; i++) {
    if ((argv[i] === '--input' || argv[i] === '-i') && argv[i + 1]) {
      args.input = path.resolve(argv[++i]);
    } else if ((argv[i] === '--output' || argv[i] === '-o') && argv[i + 1]) {
      args.output = path.resolve(argv[++i]);
    } else if (argv[i] === '--images-dir' && argv[i + 1]) {
      args.imagesDir = path.resolve(argv[++i]);
    } else if (argv[i] === '--batch-dir' && argv[i + 1]) {
      args.batchDir = path.resolve(argv[++i]);
    } else if (argv[i] === '--history-file' && argv[i + 1]) {
      args.historyFile = path.resolve(argv[++i]);
    } else if (argv[i] === '--ignorar-historico') {
      args.ignorarHistorico = true;
    } else if (argv[i] === '--sem-imagens') {
      args.semImagens = true;
    }
  }
  return args;
}

function formatarDataPasta(data = new Date()) {
  const partes = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
    .format(data)
    .replace(' ', '_')
    .replace(/:/g, '-');
  return partes;
}

function carregarHistorico(historyFile) {
  const vistos = new Set();
  if (!historyFile || !fs.existsSync(historyFile)) return vistos;
  const linhas = fs.readFileSync(historyFile, 'utf8').split(/\r?\n/);
  for (const linha of linhas) {
    const limpo = linha.trim();
    if (!limpo || limpo.startsWith('#')) continue;
    vistos.add(limpo);
  }
  return vistos;
}

function salvarNovosNoHistorico(historyFile, slugs) {
  if (!historyFile || slugs.length === 0) return;
  fs.mkdirSync(path.dirname(historyFile), { recursive: true });
  const existe = fs.existsSync(historyFile);
  const cabecalho = existe
    ? ''
    : [
        '# Historico de produtos que ja tiveram Pins gerados (1 slug por linha).',
        '# Para gerar novamente um produto, apague a linha dele ou rode com --ignorar-historico.',
        '',
      ].join('\n');

  const conteudo = fs.existsSync(historyFile) ? fs.readFileSync(historyFile, 'utf8') : '';
  const precisaQuebra = conteudo.length > 0 && !conteudo.endsWith('\n');
  const bloco = `${cabecalho}${precisaQuebra ? '\n' : ''}${slugs.join('\n')}\n`;
  fs.appendFileSync(historyFile, bloco, 'utf8');
}

async function main() {
  const { input, output, imagesDir, batchDir, historyFile, ignorarHistorico, semImagens } = parseArgs(
    process.argv.slice(2)
  );
  if (!fs.existsSync(input)) {
    console.error(`Caminho de entrada não encontrado: ${input}`);
    process.exit(1);
  }

  const todosProdutos = carregarProdutos(input);
  const publicados = todosProdutos.filter(produtoPublicado);
  const historico = !ignorarHistorico && historyFile ? carregarHistorico(historyFile) : new Set();
  const selecionados = publicados.filter((p) => !historico.has(p.slug));

  if (selecionados.length === 0) {
    console.log(
      `Nenhum produto novo para gerar. Todos os ${publicados.length} produtos publicados já estão no histórico (${historyFile}).`
    );
    return;
  }

  let outputFinal = output;
  let imagesDirFinal = imagesDir;
  let pastaLoteCriada = '';

  if (batchDir) {
    pastaLoteCriada = path.join(batchDir, formatarDataPasta());
    outputFinal = path.join(pastaLoteCriada, 'pinterest_pins.txt');
    imagesDirFinal = path.join(pastaLoteCriada, 'imagens_pins');
  }

  const pins = [];
  for (let idx = 0; idx < selecionados.length; idx++) {
    const produto = selecionados[idx];
    const numero = String(idx + 1).padStart(2, '0');
    const pasta = mapearPastaPinterest(produto);
    const utmCampaign = PASTAS_PINTEREST_UTM[pasta] || slugify(pasta);
    const slug = produto.slug;
    const urlComUtm = `${SITE_URL}/produtos/${slug}/?utm_source=pinterest&utm_medium=organico&utm_campaign=${utmCampaign}&utm_content=${slug}`;
    const tituloSeo = montarTituloSEO(produto.title);
    const tituloCurtoArte = montarTituloCurtoArte(produto.title);
    const descricao = montarDescricaoPin(produto);
    const altText = String(produto.imagemAlt || produto.title || '').replace(/\s+/g, ' ').trim();
    const { relativo: imagemLocal, absoluto: imagemAbsoluta } = resolverImagem(produto.imagem);
    const { especificacoes } = extrairResumoEEspecificacoes(produto.description);
    const promptIA = montarPromptImagemIA(pasta, tituloCurtoArte);

    let imagemPinPronta = '(não gerada — imagem de origem ausente)';
    if (!semImagens && imagemAbsoluta) {
      const nomeArquivoPin = `${numero}_${slug}.png`;
      const destinoPin = path.join(imagesDirFinal, nomeArquivoPin);
      await gerarImagemPin({
        absolutoImagem: imagemAbsoluta,
        destinoArquivo: destinoPin,
        pasta,
        tituloCurto: tituloCurtoArte,
      });
      imagemPinPronta = destinoPin;
    }

    pins.push({
      numero,
      slug,
      categoriaSite: produto.categoria || '',
      pasta,
      tituloSeo,
      descricao,
      especificacoes: especificacoes.slice(0, 3),
      urlComUtm,
      altText,
      imagemLocal: imagemLocal || '(imagem local não encontrada)',
      imagemPinPronta,
      promptIA,
    });
  }

  const contagemPorPasta = {};
  for (const pin of pins) {
    contagemPorPasta[pin.pasta] = (contagemPorPasta[pin.pasta] || 0) + 1;
  }

  const linhasSaida = [
    '====================================================================',
    'PACOTE DE PINS DO PINTEREST — GUIA DOS DESCONTOS',
    `Gerado em: ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`,
    `Total de novos Pins neste lote: ${pins.length} (de ${publicados.length} publicados no site)`,
    `Pasta das imagens prontas (1000 x 1500 px): ${semImagens ? '(desativado)' : imagesDirFinal}`,
    '====================================================================',
    '',
    'LEMBRETE RÁPIDO (PARA NÃO ESQUECER):',
    '1. Postou um Pin no Pinterest? Apague logo a imagem .png dele dentro de imagens_pins\\.',
    '2. Depois, dê dois cliques em limpar_ja_postados.bat para tirar o texto daqui.',
    '   (Isso não apaga nada do site nem do historico_pins.txt.)',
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
      `Título SEO: ${pin.tituloSeo}`,
      `Descrição: ${pin.descricao}`,
      `Link com UTM: ${pin.urlComUtm}`,
      `Texto alternativo (alt text): ${pin.altText}`,
      `Imagem pronta Pinterest (1000x1500): ${pin.imagemPinPronta}`,
      `Imagem original de referência: ${pin.imagemLocal}`,
      `Prompt para imagem (IA): ${pin.promptIA}`,
      '--------------------------------------------------------------------',
      ''
    );
  }

  fs.mkdirSync(path.dirname(outputFinal), { recursive: true });
  fs.writeFileSync(outputFinal, linhasSaida.join('\n'), 'utf8');

  if (historyFile && !ignorarHistorico) {
    const novosSlugs = selecionados.map((p) => p.slug).filter((s) => !historico.has(s));
    salvarNovosNoHistorico(historyFile, novosSlugs);
  }

  console.log(`Pacote gerado com sucesso: ${outputFinal}`);
  if (!semImagens) {
    console.log(`Imagens 1000x1500 geradas em: ${imagesDirFinal}`);
  }
  console.log(`Total de Pins gerados: ${pins.length}`);
  for (const [pasta, qtd] of Object.entries(contagemPorPasta).sort((a, b) => b[1] - a[1])) {
    console.log(`  - ${pasta}: ${qtd}`);
  }
  if (pastaLoteCriada) {
    console.log(`LOTE_CRIADO=${pastaLoteCriada}`);
  }
}

main().catch((err) => {
  console.error('Erro ao gerar pacote de Pins:', err);
  process.exit(1);
});
