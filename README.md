# Protótipo Multimídia — Sistemas Multimídia (Uninassau)

Software educacional web com navegação não-linear, 6 tipos de mídia e quiz (5 perguntas sorteadas de 15+).

## Rodar
```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Estrutura
| Caminho | O que é | Muda por tema? |
|---|---|---|
| `index.html`, `css/`, `js/` | Base: layout, navegação, quiz, player de mídia | Não |
| `data/conteudo.js` | Textos, módulos, mídias | **Sim** |
| `data/perguntas.js` | Banco do quiz | **Sim** |
| `assets/` | Mídias finais usadas no site | **Sim** |
| `bruto/` | Mídias originais sem edição (pro relatório) | **Sim** |

## Branches
- `main` — base
- `tema/audio-digital` — Áudio digital
- `tema/animacao` — Animação

Quando o professor definir o tema: `git checkout main && git merge tema/<escolhido>`.

## Ferramentas
HTML/CSS/JS · GIMP · Inkscape · Audacity · MuseScore/LMMS · DaVinci Resolve/CapCut · html-midi-player (Tone.js)
