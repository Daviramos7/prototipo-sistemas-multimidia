// Banco do quiz — tema: Áudio digital. correta = índice (0..3) da opção certa em "opcoes".
// Regra do trabalho: mínimo 15 no banco, 5 sorteadas por rodada.
window.CONFIG_QUIZ = {
  quantidade: 5,
  minimoBanco: 15,
  sons: { acerto: '', erro: '', aprovado: '', reprovado: '' }, // ex.: 'assets/audio/acerto.mp3'
};
window.PERGUNTAS = [
  // Módulo 1 — O que é som
  { pergunta: 'Por que não existe som no vácuo?',
    opcoes: ['Porque o som é uma onda mecânica e precisa de um meio para se propagar', 'Porque no vácuo o som fica rápido demais para ser ouvido', 'Porque o vácuo absorve todas as frequências agudas', 'Porque o som depende da luz para se propagar'],
    correta: 0, explicacao: 'O som é a vibração de um meio (ar, água, metal). Sem partículas para vibrar, não há som.' },
  { pergunta: 'Qual característica da onda define se um som é grave ou agudo?',
    opcoes: ['Frequência', 'Amplitude', 'Timbre', 'Duração'],
    correta: 0, explicacao: 'Frequência baixa soa grave; frequência alta soa aguda. A amplitude define o volume.' },
  { pergunta: 'Qual é, em média, a faixa de frequências que o ouvido humano percebe?',
    opcoes: ['De 20 Hz a 20 kHz', 'De 200 Hz a 2 kHz', 'De 2 Hz a 200 kHz', 'De 20 kHz a 200 kHz'],
    correta: 0, explicacao: 'A audição humana vai de cerca de 20 Hz a 20.000 Hz, e o limite agudo diminui com a idade.' },
  { pergunta: 'Um violão e um piano tocam a mesma nota no mesmo volume, mas soam diferentes. Isso se deve:',
    opcoes: ['Ao timbre, a mistura de harmônicos de cada instrumento', 'À amplitude da onda', 'À taxa de amostragem', 'À frequência fundamental'],
    correta: 0, explicacao: 'A frequência fundamental é a mesma; o que muda são os harmônicos, que formam o timbre.' },

  // Módulo 2 — Do analógico ao digital
  { pergunta: 'O que é a taxa de amostragem?',
    opcoes: ['Quantas medidas da onda são feitas por segundo', 'Quantos níveis de amplitude cada medida pode ter', 'A quantidade de canais de um arquivo', 'O volume máximo da gravação'],
    correta: 0, explicacao: 'A taxa de amostragem, em Hz, indica quantas amostras por segundo são guardadas.' },
  { pergunta: 'Segundo o teorema de Nyquist, para representar um som de até 20 kHz a taxa de amostragem deve ser de pelo menos:',
    opcoes: ['40 kHz', '20 kHz', '10 kHz', '80 kHz'],
    correta: 0, explicacao: 'A taxa precisa ser pelo menos o dobro da maior frequência. Por isso o CD usa 44,1 kHz.' },
  { pergunta: 'Quantos níveis de amplitude existem em um áudio de 16 bits?',
    opcoes: ['65.536', '16', '256', '1.024'],
    correta: 0, explicacao: 'Com n bits há 2ⁿ níveis: 2¹⁶ = 65.536.' },
  { pergunta: 'O que é aliasing?',
    opcoes: ['Frequências falsas que surgem quando a taxa de amostragem é baixa demais', 'O chiado causado por poucos bits de quantização', 'A distorção de quando o volume ultrapassa 0 dBFS', 'A perda de agudos na compressão MP3'],
    correta: 0, explicacao: 'Amostrar abaixo do dobro da frequência faz o sinal ser reconstruído como uma frequência diferente da original.' },
  { pergunta: 'Qual a taxa de bits de um áudio sem compressão em qualidade de CD (44,1 kHz, 16 bits, estéreo)?',
    opcoes: ['Cerca de 1.411 kbps', 'Cerca de 128 kbps', 'Cerca de 320 kbps', 'Cerca de 44 kbps'],
    correta: 0, explicacao: '44.100 × 16 × 2 = 1.411.200 bits por segundo.' },
  { pergunta: 'Qual componente converte o sinal do microfone em números?',
    opcoes: ['ADC (conversor analógico-digital)', 'DAC (conversor digital-analógico)', 'Codec MP3', 'Alto-falante'],
    correta: 0, explicacao: 'O ADC faz a amostragem e a quantização. O DAC faz o caminho inverso, na reprodução.' },

  // Módulo 3 — Formatos e compressão
  { pergunta: 'Qual destes formatos usa compressão SEM perdas?',
    opcoes: ['FLAC', 'MP3', 'AAC', 'Ogg Vorbis'],
    correta: 0, explicacao: 'O FLAC reduz o tamanho e devolve o áudio bit a bit idêntico. MP3, AAC e Vorbis descartam informação.' },
  { pergunta: 'Em que se baseia a compressão com perdas do MP3?',
    opcoes: ['Na psicoacústica: descarta o que o ouvido provavelmente não percebe', 'Em apagar os silêncios do arquivo', 'Em reduzir a gravação para mono', 'Em diminuir a taxa de amostragem para 8 kHz'],
    correta: 0, explicacao: 'Efeitos como o mascaramento permitem remover sons que seriam encobertos por outros mais fortes.' },
  { pergunta: 'Qual formato guarda o áudio PCM puro, sem compressão?',
    opcoes: ['WAV', 'MP3', 'FLAC', 'MIDI'],
    correta: 0, explicacao: 'WAV e AIFF guardam as amostras PCM diretamente, por isso são grandes.' },
  { pergunta: 'Em um MP3, o que acontece ao aumentar o bitrate de 128 para 320 kbps?',
    opcoes: ['O arquivo fica maior e mais fiel ao original', 'O arquivo fica menor e com mais qualidade', 'A taxa de amostragem dobra', 'O áudio passa a ser sem perdas'],
    correta: 0, explicacao: 'Mais bits por segundo permitem descartar menos informação, ao custo de um arquivo maior.' },

  // Módulo 4 — Captura e edição
  { pergunta: 'O que é clipping em uma gravação?',
    opcoes: ['Distorção causada quando o sinal ultrapassa o nível máximo digital', 'O corte de silêncio no começo e no fim', 'A remoção automática de ruído', 'A troca de mono para estéreo'],
    correta: 0, explicacao: 'Acima de 0 dBFS a onda é cortada e a informação se perde; não dá para recuperar depois.' },
  { pergunta: 'Para que serve a normalização em um editor de áudio?',
    opcoes: ['Ajustar o volume para que o pico atinja um valor-alvo', 'Remover o chiado de fundo', 'Converter WAV em MP3', 'Aumentar a taxa de amostragem'],
    correta: 0, explicacao: 'A normalização aplica um ganho uniforme ao arquivo todo até o pico chegar ao nível escolhido.' },
  { pergunta: 'Na redução de ruído do Audacity, por que se seleciona primeiro um trecho de silêncio?',
    opcoes: ['Para o programa aprender o perfil do ruído e removê-lo do resto', 'Para apagar esse trecho do arquivo', 'Para medir a taxa de amostragem', 'Para normalizar o volume'],
    correta: 0, explicacao: 'O trecho com apenas ruído serve de amostra; o efeito subtrai esse perfil do áudio todo.' },

  // Módulo 5 — MIDI
  { pergunta: 'O que um arquivo MIDI armazena?',
    opcoes: ['Instruções musicais, como nota, força e duração', 'A gravação do som em amostras PCM', 'O som comprimido com perdas', 'Uma partitura em imagem'],
    correta: 0, explicacao: 'MIDI guarda mensagens (Note On, Note Off, velocity...). O som é gerado por um sintetizador.' },
  { pergunta: 'Por que o mesmo arquivo MIDI pode soar diferente em dois computadores?',
    opcoes: ['Porque o som depende do sintetizador ou soundfont de cada um', 'Porque o MIDI perde qualidade a cada cópia', 'Porque cada computador usa uma taxa de amostragem', 'Porque o MIDI é comprimido com perdas'],
    correta: 0, explicacao: 'O arquivo só diz quais notas tocar; quem transforma isso em som é o sintetizador de cada máquina.' },
  { pergunta: 'Quantos canais um cabo MIDI transporta?',
    opcoes: ['16', '2', '8', '128'],
    correta: 0, explicacao: 'O MIDI 1.0 tem 16 canais, e cada um pode tocar um instrumento diferente.' },
];
