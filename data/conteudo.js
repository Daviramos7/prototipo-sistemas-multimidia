// ============================================================
// CONTEÚDO DO SITE — tema: Áudio digital para Sistemas Multimídia
// Blocos: {tipo:'texto'|'titulo'|'destaque', texto}
//         {tipo:'saibaMais', titulo, texto}
//         {tipo:'midia', m:{tipo, src, alt, legenda, poster}}
//         {tipo:'abas', abas:[{titulo, blocos:[...]}]}
// Tipos de mídia (m.tipo): imagem (matricial), vetor (SVG), audio, midi, video, animacao
// src vazio ('') = mostra placeholder até a mídia ficar pronta.
// ============================================================
window.CONTEUDO = {
  titulo: 'Áudio Digital para Sistemas Multimídia',
  subtitulo: 'Material didático interativo — Sistemas Multimídia',
  disciplina: 'Sistemas Multimídia — Uninassau',
  integrantes: [
    'Davi Ramos Ferreira — 01702924',
    'Gabriel Pinheiro Moneta — 01675595',
    'Igor Fonseca Ferreira Santos — 01714081',
    'João Mariano Leite Valadares — 01744166',
    'Luiz Fellipe Lima De Araujo — 01681710',
  ],
  apresentacao: 'Como o som sai do ar e vira um arquivo no computador, e por que isso importa em qualquer sistema multimídia. Escolha um módulo para começar, na ordem que preferir.',
  capa:   { tipo: 'imagem', src: '', alt: 'Integrantes do grupo gravando áudio com celular e microfone', legenda: 'Foto do grupo gravando o material deste protótipo' },
  trilha: { tipo: 'midi', src: '', legenda: 'Trilha de abertura composta pelo grupo em MIDI. Aperte play para ouvir enquanto navega' },
  modulos: [

    // ---------------------------------------------------------- 1
    { id: 'o-que-e-som', titulo: 'O que é som', resumo: 'Onda, frequência, amplitude e timbre',
      blocos: [
        { tipo: 'texto', texto: 'Som é uma <strong>onda mecânica</strong>: uma vibração que se espalha comprimindo e expandindo o ar (ou outro meio, como água ou metal). Sem meio não há som, por isso não existe som no vácuo.' },
        { tipo: 'midia', m: { tipo: 'vetor', src: 'assets/svg/onda-anatomia.svg', alt: 'Diagrama de uma onda senoidal indicando amplitude e período', legenda: 'As duas medidas que definem uma onda sonora simples' } },
        { tipo: 'abas', abas: [
          { titulo: 'Frequência', blocos: [
            { tipo: 'texto', texto: 'É quantos ciclos a onda completa por segundo, medida em <strong>hertz (Hz)</strong>. Frequência baixa soa grave; frequência alta soa aguda.' },
            { tipo: 'texto', texto: 'O ouvido humano percebe, em média, de <strong>20 Hz a 20.000 Hz (20 kHz)</strong>. Com a idade, o limite agudo cai.' },
          ] },
          { titulo: 'Amplitude', blocos: [
            { tipo: 'texto', texto: 'É o tamanho da variação de pressão. Quanto maior a amplitude, mais forte (alto) percebemos o som.' },
            { tipo: 'texto', texto: 'A intensidade costuma ser medida em <strong>decibéis (dB)</strong>, uma escala logarítmica: cada +10 dB é percebido aproximadamente como o dobro do volume.' },
          ] },
          { titulo: 'Timbre', blocos: [
            { tipo: 'texto', texto: 'É o que faz um violão e um piano tocando a mesma nota soarem diferentes. Sons reais não são ondas simples: misturam uma frequência fundamental com vários <strong>harmônicos</strong>, e essa mistura é o timbre.' },
          ] },
        ] },
        { tipo: 'saibaMais', titulo: 'Por que a escala é logarítmica?', texto: 'O ouvido percebe proporções, não diferenças absolutas. Um som 10 vezes mais intenso em energia não parece 10 vezes mais alto. A escala em decibéis imita esse comportamento, por isso é usada em todos os editores de áudio.' },
      ] },

    // ---------------------------------------------------------- 2
    { id: 'analogico-digital', titulo: 'Do analógico ao digital', resumo: 'Amostragem, quantização e o teorema de Nyquist',
      blocos: [
        { tipo: 'texto', texto: 'O som no ar é <strong>contínuo</strong>: tem um valor em cada instante. O computador só guarda números, então precisa converter a onda em uma sequência de medidas. Essa conversão é feita pelo <strong>ADC</strong> (conversor analógico-digital) em duas etapas.' },
        { tipo: 'midia', m: { tipo: 'animacao', src: 'assets/svg/amostragem-animada.svg', alt: 'Animação mostrando uma onda sendo amostrada em pontos e depois arredondada para níveis', legenda: 'Animação: amostragem (medir no tempo) e quantização (arredondar a amplitude)' } },
        { tipo: 'abas', abas: [
          { titulo: 'Amostragem', blocos: [
            { tipo: 'texto', texto: 'É medir a onda em intervalos de tempo fixos. A <strong>taxa de amostragem</strong> diz quantas medidas por segundo são feitas, também em Hz.' },
            { tipo: 'texto', texto: 'Valores comuns: <strong>44,1 kHz</strong> (CD de áudio e música) e <strong>48 kHz</strong> (vídeo e cinema). Telefonia usa 8 kHz, por isso a voz no telefone soa abafada.' },
          ] },
          { titulo: 'Quantização', blocos: [
            { tipo: 'texto', texto: 'Cada medida é arredondada para um dos níveis disponíveis. A <strong>profundidade de bits</strong> define quantos níveis existem: com <em>n</em> bits há 2<sup>n</sup> níveis.' },
            { tipo: 'texto', texto: '<strong>16 bits</strong> (CD) = 65.536 níveis. <strong>24 bits</strong> (estúdio) = mais de 16 milhões. Cada bit a mais acrescenta cerca de 6 dB de faixa dinâmica, então 16 bits dão aproximadamente 96 dB.' },
            { tipo: 'texto', texto: 'A diferença entre o valor real e o valor arredondado é o <strong>erro de quantização</strong>, ouvido como um chiado quando há poucos bits.' },
          ] },
          { titulo: 'Canais', blocos: [
            { tipo: 'texto', texto: '<strong>Mono</strong> grava um canal; <strong>estéreo</strong> grava dois (esquerdo e direito), o que dá sensação de espaço. Cada canal dobra a quantidade de dados.' },
          ] },
        ] },
        { tipo: 'destaque', texto: '<strong>Teorema de Nyquist:</strong> para representar uma frequência, a taxa de amostragem precisa ser <strong>pelo menos o dobro</strong> dela. Como ouvimos até cerca de 20 kHz, 44,1 kHz é suficiente. Amostrar abaixo disso gera <strong>aliasing</strong>: frequências falsas que não existiam no som original.' },
        { tipo: 'titulo', texto: 'Quanto espaço ocupa?' },
        { tipo: 'texto', texto: 'Sem compressão (formato PCM), o tamanho é <strong>taxa × bits × canais × duração</strong>. Para qualidade de CD: 44.100 × 16 × 2 = 1.411.200 bits por segundo (cerca de 1.411 kbps). Um minuto de música ocupa aproximadamente <strong>10 MB</strong>.' },
        { tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'Ouça a mesma gravação em 44,1 kHz e reamostrada para 8 kHz (qualidade de telefone)' } },
        { tipo: 'saibaMais', titulo: 'O que é PCM?', texto: 'Pulse Code Modulation é a forma mais direta de guardar áudio digital: a lista de amostras, uma após a outra, sem compressão. É o que existe dentro de um arquivo WAV e de um CD.' },
      ] },

    // ---------------------------------------------------------- 3
    { id: 'formatos-compressao', titulo: 'Formatos e compressão', resumo: 'WAV, FLAC, MP3 e AAC: o que se perde e o que se ganha',
      blocos: [
        { tipo: 'texto', texto: 'Dez megabytes por minuto é muito para streaming, jogos e páginas web. Por isso o áudio quase sempre é <strong>comprimido</strong>. Existem dois tipos de compressão, e a diferença é se o original pode ou não ser recuperado.' },
        { tipo: 'abas', abas: [
          { titulo: 'Sem compressão', blocos: [
            { tipo: 'texto', texto: '<strong>WAV</strong> (Windows) e <strong>AIFF</strong> (Apple) guardam o PCM puro. Qualidade máxima, arquivos grandes. São usados na gravação e na edição, antes da versão final.' },
          ] },
          { titulo: 'Sem perdas', blocos: [
            { tipo: 'texto', texto: '<strong>FLAC</strong> e <strong>ALAC</strong> compactam como um ZIP: o arquivo fica, em geral, com 50% a 70% do tamanho original, e ao tocar o áudio é reconstruído <strong>bit a bit idêntico</strong>.' },
          ] },
          { titulo: 'Com perdas', blocos: [
            { tipo: 'texto', texto: '<strong>MP3</strong>, <strong>AAC</strong> e <strong>Ogg Vorbis/Opus</strong> descartam informação que o ouvido provavelmente não vai perceber. Um MP3 a 128 kbps ocupa cerca de 1/11 do WAV de CD.' },
            { tipo: 'texto', texto: 'A qualidade é controlada pelo <strong>bitrate</strong> (kbps): quanto maior, mais fiel e maior o arquivo. Comprimir de novo um arquivo já comprimido acumula perdas.' },
          ] },
        ] },
        { tipo: 'destaque', texto: '<strong>Psicoacústica:</strong> a compressão com perdas se baseia em como o ouvido funciona. No <strong>mascaramento</strong>, um som forte esconde sons mais fracos de frequência próxima; o codificador simplesmente não gasta bits com o que seria mascarado.' },
        { tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'Compare: trecho em WAV (original)' } },
        { tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'O mesmo trecho em MP3 a 32 kbps — repare nos agudos "metálicos"' } },
        { tipo: 'saibaMais', titulo: 'Qual formato usar em um sistema multimídia?', texto: 'Grave e edite em WAV. Arquive em FLAC se quiser guardar sem perder nada. Publique em MP3 ou AAC (máxima compatibilidade) ou Opus (melhor qualidade em bitrates baixos, muito usado em chamadas de voz e na web).' },
      ] },

    // ---------------------------------------------------------- 4
    { id: 'captura-edicao', titulo: 'Captura e edição', resumo: 'Microfone, ganho, ruído e tratamento no Audacity',
      blocos: [
        { tipo: 'texto', texto: 'Todo áudio digital passa pelo mesmo caminho: o microfone transforma a pressão do ar em sinal elétrico, o conversor digitaliza, o arquivo é salvo e, na reprodução, o <strong>DAC</strong> (conversor digital-analógico) faz o caminho inverso.' },
        { tipo: 'midia', m: { tipo: 'vetor', src: 'assets/svg/cadeia-captura.svg', alt: 'Diagrama: som, microfone, conversor ADC, arquivo, DAC e alto-falante', legenda: 'A cadeia de captura e reprodução' } },
        { tipo: 'midia', m: { tipo: 'imagem', src: '', alt: 'Celular apoiado gravando, com uma espuma improvisada no microfone', legenda: 'Nosso setup de gravação: celular, espuma no microfone e um cômodo com cortinas para reduzir eco' } },
        { tipo: 'abas', abas: [
          { titulo: 'Microfones', blocos: [
            { tipo: 'texto', texto: '<strong>Dinâmico:</strong> resistente, capta menos o ambiente; comum em shows. <strong>Condensador:</strong> mais sensível e detalhado, ideal em estúdio, mas capta mais ruído. Celulares usam microfones MEMS, minúsculos e do tipo condensador.' },
          ] },
          { titulo: 'Ganho e clipping', blocos: [
            { tipo: 'texto', texto: 'O ganho é o volume de entrada. Se for alto demais, a onda ultrapassa o máximo digital (<strong>0 dBFS</strong>) e é cortada: isso é o <strong>clipping</strong>, uma distorção que não tem conserto depois. Grave com picos em torno de −12 a −6 dB.' },
          ] },
          { titulo: 'Tratamento', blocos: [
            { tipo: 'texto', texto: '<strong>Redução de ruído:</strong> o programa aprende o "perfil" do chiado num trecho de silêncio e o remove do resto. <strong>Normalização:</strong> ajusta o volume para que o pico fique num valor-alvo. <strong>Compressor de dinâmica:</strong> diminui a diferença entre partes altas e baixas. <strong>Fade in/out:</strong> entrada e saída suaves.' },
          ] },
        ] },
        { tipo: 'midia', m: { tipo: 'video', src: '', legenda: 'Vídeo: tratando a narração no Audacity (redução de ruído, normalização e fade)' } },
        { tipo: 'titulo', texto: 'Antes e depois' },
        { tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'Narração bruta, como saiu do celular' } },
        { tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'A mesma narração depois do tratamento' } },
        { tipo: 'saibaMais', titulo: 'Compressão de dados × compressor de dinâmica', texto: 'São coisas diferentes com nomes parecidos. Compressão de dados (MP3, FLAC) diminui o tamanho do arquivo. O compressor de dinâmica é um efeito que mexe no volume, deixando o som mais uniforme.' },
      ] },

    // ---------------------------------------------------------- 5
    { id: 'midi', titulo: 'MIDI e áudio digitalizado', resumo: 'Partitura para máquinas × gravação do som',
      blocos: [
        { tipo: 'texto', texto: 'Tudo até aqui foi <strong>áudio digitalizado</strong>: a gravação do som em si. O <strong>MIDI</strong> (Musical Instrument Digital Interface, de 1983) é outra coisa: um protocolo que guarda <strong>instruções</strong>, como "tocar a nota Dó, com esta força, por este tempo".' },
        { tipo: 'destaque', texto: 'Um arquivo MIDI <strong>não contém som</strong>. Quem gera o som é um sintetizador ou um banco de timbres (<em>soundfont</em>). Por isso o mesmo arquivo pode soar diferente em cada computador.' },
        { tipo: 'abas', abas: [
          { titulo: 'O que tem dentro', blocos: [
            { tipo: 'texto', texto: 'Mensagens como <strong>Note On</strong> e <strong>Note Off</strong> (início e fim da nota), <strong>velocity</strong> (força, de 0 a 127), troca de instrumento e controles como sustain. Um cabo MIDI transporta até <strong>16 canais</strong>, cada um com um instrumento.' },
          ] },
          { titulo: 'Vantagens', blocos: [
            { tipo: 'texto', texto: 'Arquivos minúsculos (poucos KB para uma música inteira), fáceis de editar nota por nota, trocar instrumento ou mudar o andamento sem perder qualidade.' },
          ] },
          { titulo: 'Limitações', blocos: [
            { tipo: 'texto', texto: 'Não grava voz nem sons do mundo real. A qualidade final depende do sintetizador de quem ouve.' },
          ] },
        ] },
        { tipo: 'midia', m: { tipo: 'midi', src: '', legenda: 'A melodia composta pelo grupo, em MIDI (tocada por um sintetizador no navegador)' } },
        { tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'A mesma melodia exportada para MP3 — agora é áudio digitalizado' } },
        { tipo: 'saibaMais', titulo: 'Onde o MIDI aparece hoje?', texto: 'Em teclados controladores ligados ao computador, em programas de produção musical (DAWs), em trilhas de jogos antigos e em sistemas de iluminação de shows. A versão MIDI 2.0, de 2020, aumentou a resolução das mensagens.' },
      ] },
  ],
};
