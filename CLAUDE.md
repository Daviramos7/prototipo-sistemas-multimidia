# Instruções para o Claude (e qualquer IA) neste repositório

Protótipo de sistema multimídia (software educacional) da disciplina **Sistemas Multimídia — Uninassau**, Unidade 2.
Grupo: Davi, Gabriel, Igor, João Mariano, Luiz Fellipe. O dono da base é o **Davi**.

## REGRA Nº 1 — você não decide sozinho
Este projeto já tem arquitetura e design definidos. Seu papel é **preencher conteúdo dentro da estrutura**,
não redesenhar nada. Na dúvida, **pare e pergunte ao humano** antes de agir. Isso vale principalmente para:
- qualquer coisa visual (cores, fontes, espaçamento, layout, animações de interface, ícones novos);
- mudar a estrutura de pastas, nomes de arquivos ou o formato dos dados;
- adicionar biblioteca, framework, build step, npm ou qualquer dependência;
- apagar ou reescrever conteúdo que outra pessoa escreveu.

Se o humano pedir algo vago tipo "deixa mais bonito", **não invente**: pergunte o que exatamente, com opções concretas,
e espere a resposta.

## Identidade visual (fixa)
Conceito: **mesa de edição**. O menu é uma timeline de faixas, a home abre com uma forma de onda e a barra de progresso é uma agulha de reprodução.
- Cores: papel `#E9ECF1`, tinta `#16213A`, branco, cinza `#5A6478`, linha `#C5CCD8`, sinal `#E8452C`.
- Fontes: Bricolage Grotesque (títulos) e Atkinson Hyperlegible (texto).
- Proibido: emojis como ícone, rótulos em CAIXA ALTA, cards com sombra, gradientes, animação de entrada em cada seção, `→` em botão.
- Por tema, o máximo permitido é trocar `--sinal`/`--sinal-fundo` no `:root` — e só se o humano pedir, com o valor.

## O que você PODE editar sem perguntar
- `data/conteudo.js` — textos, módulos, blocos e caminhos de mídia do tema.
- `data/perguntas.js` — banco do quiz (manter **≥ 15** perguntas; `quantidade` fica **5**).
- `assets/**` — colocar arquivos de mídia que o grupo produziu.

## O que você NÃO edita sem autorização explícita
- `index.html`, `css/style.css`, `js/app.js`, `js/quiz.js` — são a base compartilhada pelos dois temas.
  Se achar um bug nelas, **descreva o bug e a correção proposta e peça permissão**. Correção aprovada vai para a
  branch `main` (não só para a branch do tema), para os dois temas receberem.
- `CLAUDE.md` e `README.md`.

## Branches
- `main` → base sem tema. Só recebe correções da base.
- `tema/audio-digital` → tema "Áudio digital para Sistemas Multimídia" (Davi).
- `tema/animacao` → tema "Animação como recurso para Sistemas Multimídia".
Trabalhe **só** na branch do seu tema. Nunca faça merge entre branches de tema. Nunca `push --force`.
Antes de começar: `git checkout tema/<seu-tema> && git pull && git merge main`.

## Regras do trabalho (do professor) — não podem ser quebradas
1. Usar as **6 mídias**: imagem matricial, imagem vetorial, áudio digitalizado, música MIDI, vídeo, animação.
   No `conteudo.js` cada uma tem que aparecer pelo menos uma vez (`m.tipo`: imagem, vetor, audio, midi, video, animacao).
2. **Todas as mídias são originais, feitas pelo grupo.** Nunca baixe imagem/vídeo/som da internet, nunca use banco
   de imagens, nunca gere imagem por IA para colocar no site. Se faltar mídia, deixe `src: ''` (vira placeholder)
   e avise o humano o que precisa ser produzido.
3. Navegação **não-linear** (já implementada: menu + cartões na home). Não transforme em fluxo linear.
4. Quiz: banco ≥ 15, sorteia 5, mostra % de acerto (já implementado em `js/quiz.js`).
5. Guardar as versões **brutas** das mídias (antes da edição) em `bruto/` — o relatório pede antes/depois.
   `bruto/` não é carregado pelo site.

## Conteúdo
- Português do Brasil, tom didático, frases curtas. Nível: aluno de graduação vendo o assunto pela primeira vez.
- Só fatos técnicos corretos e verificáveis. Se não tiver certeza de um número/definição, pergunte ou marque com
  `[CONFERIR]` no texto para o humano revisar.
- Alternativas erradas do quiz devem ser plausíveis; `explicacao` em 1–2 frases.

## Formato dos dados (resumo)
```js
{ tipo:'texto', texto:'...' }            // aceita HTML simples (<strong>, <em>)
{ tipo:'titulo', texto:'...' }
{ tipo:'destaque', texto:'...' }
{ tipo:'saibaMais', titulo:'...', texto:'...' }
{ tipo:'midia', m:{ tipo:'imagem'|'vetor'|'audio'|'midi'|'video'|'animacao', src:'assets/...', alt:'', legenda:'' } }
{ tipo:'abas', abas:[ { titulo:'...', blocos:[ ...blocos... ] } ] }
```
Pergunta: `{ pergunta, opcoes:[4 textos], correta: índice, explicacao, midia?: {tipo, src} }`.

## Como testar
Precisa de servidor local (o player de MIDI e os SVG não funcionam abrindo o arquivo direto):
`python3 -m http.server 8000` na raiz e abrir http://localhost:8000.
Checklist antes de commit: todos os módulos abrem pelo menu; quiz roda até o fim e mostra %; console do navegador
sem erros; as 6 mídias presentes.

## Commits
Mensagens curtas em português: `conteudo: módulo 2 sobre amostragem`, `midia: adiciona narração do módulo 1`.
