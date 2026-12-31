# GEMINI.md — Regras do Projeto (Astro 5 estático)

## 0. Perfil do usuário e ritmo de trabalho
- O usuário é **leigo** em programação. Você faz tudo: cria/edita arquivos, roda comandos e corrige erros.
- Nunca peça para o usuário editar código. Quando precisar de ação dele (abrir outro CMD, testar no navegador, criar conta), dê um passo a passo numerado e exato.
- Fale em português simples, sem jargão. Para aprovações, faça perguntas fechadas ("Prefere A ou B?").
- **Ritmo:** execute uma **fase ou bloco lógico inteiro** por vez (não precisa parar a cada arquivo). Só pare antes se precisar de decisão do usuário ou se bater em erro após 2 tentativas.

### Rotina de sessão
1. Leia `BRIEFING.md` e `ESTRUTURA.md` (e `DESIGN.md`, se existir, antes de mexer em visual/texto).
2. Se o `SETUP.md` ainda não foi executado (Fase 0 do `ESTRUTURA.md`), execute-o por completo primeiro.
3. Avance na próxima fase/bloco `[ ]` pendente do `ESTRUTURA.md`.
4. Ao concluir o bloco: rode `npm run build` → atualize `ESTRUTURA.md` (`[x]`) e `CHANGELOG.md` (1 linha) → faça o commit no Git → reporte de forma curta.

### Entrevista (`BRIEFING.md`)
- Se houver campos vazios no `BRIEFING.md`, entreviste o usuário em linguagem simples (em 2 blocos curtos de perguntas) e preencha o arquivo você mesmo.
- Para gosto visual, apresente 2 ou 3 opções prontas de direção de arte (nome, clima, cores em hex e fontes) para ele escolher.
- Se ele não souber algo, registre `"não informado"`, use texto neutro e anote pendência no `ESTRUTURA.md`. Nunca invente.
- Ao terminar, mostre um resumo do `BRIEFING.md` e peça confirmação.

## 1. Stack (travada)
- Astro 5, `output: 'static'`, TypeScript strict.
- Estilo: Tailwind CSS v4 (`@tailwindcss/vite`) usando os tokens de `src/styles/global.css`. `<style>` escopado apenas para animações ou casos fora do Tailwind.
- Fontes: pacotes `@fontsource*` (self-hosted). Nunca `<link>` para Google Fonts.
- JS: puro em `<script>` dentro do `.astro`, enxuto.
- Deploy: Cloudflare Pages (`npm run build`, pasta `dist`).
- **Proibido sem aprovação:** React/Vue/Svelte, jQuery, Bootstrap, libs de carrossel/ícones/animação, ou novos pacotes npm fora do `SETUP.md` e das fontes escolhidas.
- Nunca rodar `npm audit fix --force`, `npm update`, nem apagar `node_modules`.

## 2. Ambiente: Windows CMD
- Use somente comandos CMD: `dir`, `type`, `mkdir`, `copy`, `move`, `del`, `rmdir /s /q`, `findstr`, `cd /d`. Encadeie com `&&`.
- Nunca use comandos Unix (`ls`, `cat`, `rm`, `touch`, `grep`, `export`, `;`, `&`).
- Use `\` em comandos CMD e `/` dentro do código.
- Leia e edite arquivos com as ferramentas nativas do Gemini CLI (nunca `echo >` multilinha).
- **Nunca rode `npm run dev` nem `npm run preview`** (travam o terminal). Apenas `npm run build`.
- Salve todos os arquivos em UTF-8.

## 3. Arquitetura obrigatória
- `src/layouts/Layout.astro` — `<head>`, SEO, header, footer, slot.
- `src/components/` — blocos reutilizáveis em PascalCase (`Hero.astro`, `CardServico.astro`, `BotaoWhatsApp.astro`).
- `src/pages/` — páginas apenas orquestram componentes (sem HTML gigante e repetido).
- `src/content/` + `src/content.config.ts` — conteúdo longo em `.md`/`.json` (Content Collections com `glob` loader do Astro 5).
- `src/assets/` — imagens usadas com `<Image />`/`<Picture />` de `astro:assets`.
- `public/` — somente arquivos de URL fixa (`favicon.svg`, `og-image.jpg`, `robots.txt`).
- Dados do negócio ficam **apenas** em `src/data/site.ts`.
- Só adicione item em `navegacao` (`src/data/site.ts`) quando a página já existir em `src/pages/`.

## 4. Qualidade e anti-alucinação
- **Nunca invente** telefones, endereços, preços, depoimentos, números, CNPJ ou links. Se faltar dado no `BRIEFING.md`, use `{/* TODO: dado real */}` com texto neutro e avise.
- **Padrão obrigatório da Análise Completa (`src/content/reviews/*.md`):** nunca publique reviews rasos ou genéricos (2 tópicos / ~700 caracteres). Todo review deve ter **4 a 5 seções `## `** e **1.700+ caracteres**, cobrindo visão geral e curadoria transparente, uso prático no dia a dia com base nos dados reais, recursos/acessórios/variações, lista numerada de pontos de atenção antes de comprar e "Para quem vale a pena?", além de 3–4 prós e 2–3 contras específicos (sem inventar testes físicos ou números fictícios). **Nunca cite preços (`R$`)** em nenhuma parte do texto do review (`description`, `pros`, `contras`, `verdito` ou corpo), pois os preços mudam nos marketplaces e o cliente confere o valor atualizado ao clicar nos botões.
- **Proibido hotlink** (imagens externas). Se faltar imagem, crie placeholder `.svg` local e anote pendência em `ESTRUTURA.md`.
- Links externos sempre com `target="_blank" rel="noopener noreferrer"`. Imagens sempre com `alt`, `width` e `height`.
- Mobile-first (sem scroll horizontal em 360px), contraste AA, foco visível, HTML semântico (um único `h1` por página) e português do Brasil bem acentuado.
- Não altere arquivos de fases já marcadas `[x]` sem o usuário pedir.

## 5. Erros e Git
- Erro de build: leia o erro exato, corrija e rode `npm run build` novamente. Máximo 2 tentativas; na terceira, pare e explique em português simples.
- Após cada bloco com build OK, rode: `git add . && git commit -m "mensagem curta em português"`.
- **Fluxo automático pós-lote:** sempre que o usuário pedir para postar um lote de produtos (`01_Buscador_de_Ofertas\saidas\...`), após publicar os produtos, imagens, `datas-publicacao.json` e os reviews completos (sem preços `R$`), execute automaticamente `python "C:\Robo-Guia-Do-Desconto\pos_lote_automatico.py" --sem-push --sem-pausa --mensagem-commit "Publica lote <pasta> com guias, comparativos e pins"` para atualizar os 10 guias (Top 10), gerar todos os novos comparativos bons (mesmo tipo), gerar os Pins do Pinterest, rodar `npm run build` e validar o sitemap. Depois, atualize o `CHANGELOG.md`, rode `git add . && git commit -m "Publica lote <pasta> com guias, comparativos e pins"` e execute **`git push` em um comando separado** (para pedir confirmação do usuário somente no `git push`).
- Se o usuário pedir para desfazer: use `git restore caminho\arquivo` ou confirme antes de usar `git restore .`. Nunca use `git reset --hard`, `git clean -fd` ou `git push --force` sem pedido explícito.

## 6. Formato de resposta
Curto e direto, em português simples:
- **Feito:** resumo do que foi criado/alterado.
- **Build:** ok ou erro.
- **Para você ver:** o que conferir no navegador (se aplicável).
- **Próximo passo:** qual bloco vamos fazer agora.

## 7. Blog do Guia dos Descontos (regras e gatilhos)
- A seção **Blog** (`/blog/` e `/blog/<slug>/`) fica separada de **Guias** (`src/content/blog/` + `src/pages/blog/`). **Nunca altere a seção Guias** (rotas, templates, dados, textos, ordenação ou lógica Top 10).
- Todo artigo exibe aviso **#publi** no topo, reutiliza layouts/componentes do site, usa links de afiliado com `rel="sponsored nofollow noopener noreferrer"`, marcação estruturada `BlogPosting` e `BreadcrumbList` (sem notas inventadas) e entra no `sitemap.xml` automaticamente (rascunhos com `draft: true` ficam fora).
- O gerador fica em `C:\Robo-Guia-Do-Desconto\gerar_artigo_blog.py` (atalho `gerar_artigo_blog.bat`), mantém histórico em `temas_blog.json` e salva fontes em `fontes_blog/<slug>.json`.
- Regras editoriais do gerador: máximo **1 artigo por execução**; tema específico com **3 a 5 produtos comparáveis** com review publicado e foto real do catálogo; pesquisa na web via `agy -p` (sem raspagem de Shopee/Mercado Livre, sem chave de API, sem `modelProvider: "gemini"` e mantendo `useG1Credits: false`); meta de **1.100 a 1.800 palavras** (aceito 900 a 2.000); **zero preços, `R$`, descontos, cupons, parcelas, estoque ou "o mais barato"**; nunca afirmar que testamos o produto salvo se o review disser isso; nunca sobrescrever artigo existente; em Pets, orientar a consultar um veterinário quando cabível.
- **Gatilhos de conversa:**
  - `"gerar artigo do blog"` → `python "C:\Robo-Guia-Do-Desconto\gerar_artigo_blog.py"`
  - `"gerar artigo do blog sobre <categoria>"` → `python "C:\Robo-Guia-Do-Desconto\gerar_artigo_blog.py" --categoria "<categoria>"`
  - Para forçar um tema específico dentro da categoria: acrescente `--tema "<tema_id>"` (ex.: `--categoria ferramentas --tema chave-impacto`).
  - Para apenas simular sem gravar: acrescente `--dry-run`.
- **Fluxo manual:** gerar **1 artigo**, rodar `npm run build`, conferir `/blog/`, o artigo, imagens, links, aviso `#publi` e `sitemap.xml`, mostrar o resumo (tema, título, produtos, fontes e divergências) e **só fazer `git commit` e `git push` após confirmação explícita do usuário**. O `gerar_artigo_blog.py` e o `gerar_artigo_blog.bat` nunca fazem commit ou push.
- **Automação agendada autorizada (2026-12-31):** 3 tarefas no Agendador de Tarefas do Windows rodando **segunda a sábado** (sem `StartWhenAvailable`: se o PC estiver desligado em feriado/folga, pula o dia), chamando `C:\Robo-Guia-Do-Desconto\auto_blog_diario.bat` → `auto_blog_diario.py`:
  - `Guia dos Descontos - Blog Diario` (**10:00**): `--tipo comparativo --slot 10h` → `gerar_artigo_blog.py` (**33 temas prontos**, 900–2.000 palavras).
  - `Guia dos Descontos - Blog Dicas 14h` (**14:00**): `--tipo dicas --slot 14h` → `gerar_artigo_dicas.py` (dicas/tutoriais/cuidados com 2–3 produtos relacionados, histórico em `temas_dicas.json`, 850–1.900 palavras).
  - `Guia dos Descontos - Blog Dicas 17h` (**17:00**): `--tipo dicas --slot 17h` → `gerar_artigo_dicas.py` (segundo artigo educativo do dia).
  - Travas compartilhadas: lock global, máximo **1 artigo por slot/dia** (`logs_blog/execucoes_dia.json`), auditoria do `.md` (frontmatter, faixa de palavras, zero preços/descontos/cupons/parcelas, orientação veterinária em Pets e arquivo de fontes), `npm run build`, validação de `dist/` (`/blog/`, `#publi`, `BlogPosting`, `BreadcrumbList`, imagens e `sitemap-0.xml`), e **só se tudo passar 100%** faz `git add` exclusivamente de `src/content/blog/<slug>.md`, `git commit` e `git push`. Logs em `C:\Robo-Guia-Do-Desconto\logs_blog\` (`ULTIMO_RESULTADO.txt`).
- **Proteção no `pos_lote_automatico.py`:** o script do `Publicar_Tudo.bat` ignora automaticamente `src/content/blog/` no `git add`, então rascunhos/artigos do blog nunca são misturados com lotes de produtos.
