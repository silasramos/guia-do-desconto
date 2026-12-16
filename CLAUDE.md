# REGRAS OPERACIONAIS (PROJETO DE SITE COM ASTRO)

Projeto de site estático em Astro rodando no Claude Code CLI via FreeLLMApi.
Os modelos gratuitos têm latência alta, então a velocidade vem de poucas chamadas, cada uma
com uma etapa lógica completa e bem verificada. O risco principal é apagar ou reescrever
código, estilos ou conteúdo que não foram pedidos.

## 1. UNIDADE DE TRABALHO
- Trabalhe por **etapa lógica completa** definida em `PLANO_ETAPAS.md` (ex.: "página Home completa
  com Hero, Serviços e Contato"), com várias edições e arquivos no mesmo turno.
- Sem limite fixo de linhas. Referência: até ~10 arquivos e ~300 linhas alteradas por etapa.
  Se passar muito disso, divida a etapa em duas partes coesas.
- Nunca reescreva um arquivo existente inteiro. Use edições localizadas (`str_replace` ou patch).
  Arquivos NOVOS podem ser criados por completo.
- Localize pontos com `grep` e listagem de pastas. Não releia o projeto todo: leia só os arquivos
  que vai tocar.
- Antes de editar, liste em poucas linhas quais arquivos serão criados e quais serão alterados.

## 2. ESTRUTURA E CONVENÇÕES ASTRO
- Páginas em `src/pages/`, layouts em `src/layouts/`, componentes em `src/components/`,
  conteúdo em `src/content/` (content collections), arquivos estáticos em `public/`,
  imagens otimizadas em `src/assets/`.
- Um componente por arquivo `.astro`, com nome em PascalCase. Reaproveite componentes em vez de
  copiar blocos de HTML.
- Prefira HTML + CSS com zero JavaScript no cliente. Use ilhas (`client:load`, `client:visible`,
  `client:idle`) apenas quando houver interatividade real, e diga qual diretiva e por quê.
- Estilos: siga o padrão já adotado no projeto (CSS escopado no `<style>` do componente,
  variáveis CSS globais ou Tailwind). Não misture abordagens novas sem ordem explícita.
- Imagens com o componente de imagem do Astro (`astro:assets`) e sempre com `alt`.
- Cada página precisa de `<title>` e meta descrição, via layout base.
- Não invente APIs do Astro. Se tiver dúvida sobre a versão instalada ou uma sintaxe,
  confira `package.json` e a documentação em docs.astro.build antes de escrever.

## 3. PROTEÇÃO
- Início da sessão: confirme que é um repositório git e faça um commit (ou crie o branch da etapa).
  Se não houver git, copie `src/` para `backup_src_AAAAMMDD/` e avise o usuário.
- É PROIBIDO apagar, encurtar ou alterar trechos, estilos ou textos fora do pedido sem ordem
  explícita. É PROIBIDO instalar dependências novas ou mudar versões sem avisar e pedir aprovação.
- Classifique cada etapa por risco:
  - **A (aditivo):** páginas, componentes, seções e estilos novos. Lote grande.
  - **B (alterar existente):** mudar componente, layout ou estilo já pronto. Lote médio, diff revisado.
  - **C (estrutural):** `astro.config.mjs`, `package.json`, esquema de content collections,
    rotas/`base`/`site`, integrações, deploy. Lote pequeno, diff obrigatório e aprovação do usuário.

## 4. VERIFICAÇÃO OBRIGATÓRIA (com comando, não com declaração)
Ao fim de cada etapa, execute e mostre o resultado real:
1. `git diff --stat` e a lista de arquivos criados e alterados.
2. Linhas removidas fora do escopo da etapa: reverter o trecho e refazer.
3. `npx astro check` (se estiver instalado) para erros de tipo e de componentes.
4. `npm run build`. A etapa só está concluída se o build passar sem erros.
   Não deixe `npm run dev` rodando em primeiro plano; prefira o build.
5. Se algo falhar, corrigir antes de seguir. Não avançar com erro pendente.
6. Checklist rápido da etapa: links internos funcionam, imagens têm `alt`, página tem título e
   meta descrição, layout não quebra em tela estreita (mobile).

## 5. ESTADO E /clear
- Ao concluir a etapa, **REESCREVA** (não acrescente) `ESTADO_PROJETO.md`, com no máximo 30 linhas:
  etapa atual, pronto, falta, arquivos criados/alterados, decisões de design. Sem números de linha.
- Sugira `/clear` somente quando:
  - uma etapa inteira foi concluída; ou
  - o modelo começar a se repetir, esquecer regras ou o contexto estiver pesado (acima de ~50%).
- Após `/clear`: leia `ESTADO_PROJETO.md`, `PLANO_ETAPAS.md` (só a etapa atual) e apenas os
  arquivos da próxima etapa.

## 6. FECHAMENTO DE CADA ETAPA
Finalize sempre com:
- **Entregue:** [resumo da etapa] — arquivos criados: [...] | alterados: [...]
- **Verificação:** [resultado de `git diff --stat`, `astro check` e `npm run build`]
- **Proteção:** [confirmar que nada fora do escopo foi removido]
- **Próximo passo:** [próxima etapa] (e `/clear` apenas se aplicável)
