# O que o grupo precisa produzir manualmente (tema Áudio digital)

Tudo tem que ser **original, gravado ou feito por vocês**. Guardem o arquivo **cru** em `bruto/`
e o **tratado** em `assets/`. Depois abram `data/conteudo.js`, achem a legenda e preencham o `src`.

| # | Mídia | Arquivo final | Onde aparece (legenda no conteudo.js) | Como fazer |
|---|---|---|---|---|
| 1 | Foto (matricial) | `assets/img/capa-grupo.jpg` | "Foto do grupo gravando..." (início) | Foto de vocês gravando. Tratar no GIMP: corte, brilho, exportar JPG ~1600px |
| 2 | Foto (matricial) | `assets/img/setup-gravacao.jpg` | "Nosso setup de gravação..." (módulo 4) | Foto do celular/microfone com a espuma. Mesmo tratamento |
| 3 | MIDI | `assets/midi/trilha.mid` | "Trilha de abertura..." (início) e módulo 5 | Melodia de 15–30 s no MuseScore ou LMMS → Exportar .mid |
| 4 | Áudio | `assets/audio/melodia.mp3` | "A mesma melodia exportada para MP3" (módulo 5) | Exportar a mesma música do item 3 como MP3 |
| 5 | Áudio | `assets/audio/narracao-bruta.mp3` | "Narração bruta..." (módulo 4) | Gravar 20–30 s lendo um trecho do módulo 1, no celular, SEM tratar |
| 6 | Áudio | `assets/audio/narracao-tratada.mp3` | "A mesma narração depois do tratamento" | No Audacity: Redução de ruído → Normalizar (−1 dB) → Fade in/out |
| 7 | Vídeo | `assets/video/audacity.mp4` | "Vídeo: tratando a narração no Audacity" | Gravar a tela fazendo o item 6 (OBS ou Ctrl+Shift+Alt+R no Ubuntu). 1–2 min, editar no CapCut/Shotcut |
| 8 | Áudio | `assets/audio/trecho-44k.wav` + `assets/audio/trecho-8k.wav` | "...44,1 kHz e reamostrada para 8 kHz" (módulo 2) | Audacity: Faixa → Reamostrar → 8000 Hz, exportar WAV |
| 9 | Áudio | `assets/audio/trecho.wav` + `assets/audio/trecho-32k.mp3` | "Compare: trecho em WAV" / "MP3 a 32 kbps" (módulo 3) | Exportar o mesmo trecho em WAV e em MP3 32 kbps |
| 10 | Áudio | `assets/audio/acerto.mp3`, `erro.mp3`, `aprovado.mp3`, `reprovado.mp3` | `data/perguntas.js` → `CONFIG_QUIZ.sons` | Sons curtos gravados (estalo, palma, "eeeh") — < 1 s |

O item 8 que tem dois arquivos: dá pra usar um bloco de abas ou dois blocos de áudio — peçam pro Claude ajustar.

## Já feito (em código)
- `assets/svg/onda-anatomia.svg` — vetor, módulo 1
- `assets/svg/cadeia-captura.svg` — vetor, módulo 4
- `assets/svg/amostragem-animada.svg` — animação, módulo 2
- Texto dos 5 módulos e 20 perguntas do quiz

## Para o relatório (anotem enquanto fazem)
Equipamento usado (modelo do celular/microfone), programas e versões, prints de antes/depois, problemas encontrados.
