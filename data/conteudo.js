// ============================================================
// CONTEÚDO DO SITE — tema: Animação como recurso para Sistemas Multimídia
// Baseado no material do prof. Leopoldo França: "Animação Assistida por Computador" (artigo),
// "Animação Digital" e "SM 07 — A Animação" (slides).
// Blocos: {tipo:'texto'|'titulo'|'destaque', texto}
//         {tipo:'saibaMais', titulo, texto}
//         {tipo:'midia', m:{tipo, src, alt, legenda, poster}}
//         {tipo:'abas', abas:[{titulo, blocos:[...]}]}
// Tipos de mídia (m.tipo): imagem (matricial), vetor (SVG), audio, midi, video, animacao
// src vazio ('') = mostra placeholder até a mídia ficar pronta.
// ============================================================
window.CONTEUDO = {
  titulo: 'Animação como Recurso para Sistemas Multimídia',
  subtitulo: 'Material didático interativo — Sistemas Multimídia',
  disciplina: 'Sistemas Multimídia — Uninassau',
  integrantes: [
    'Davi Ramos Ferreira — 01702924',
    'Gabriel Pinheiro Moneta — 01675595',
    'Igor Fonseca Ferreira Santos — 01714081',
    'João Mariano Leite Valadares — 01744166',
    'Luiz Fellipe Lima De Araujo — 01681710',
  ],
  apresentacao: 'Da prancheta da Disney aos jogos em tempo real: como a ilusão de movimento é criada e como o computador mudou a forma de animar. Escolha um módulo para começar, na ordem que preferir.',
  capa:   { tipo: 'animacao', src: 'assets/animacao/rotoscopia.mp4', webm: 'assets/animacao/rotoscopia.webm', alt: 'Animação rotoscopiada desenhada pelo grupo na mesa digitalizadora', legenda: 'Nossa rotoscopia: um colega filmado e redesenhado quadro a quadro na mesa digitalizadora' },
  trilha: { tipo: 'midi', src: 'assets/midi/trilha.mid', legenda: 'Trilha de abertura composta pelo grupo em MIDI. Aperte play para ouvir enquanto navega' },
  modulos: [

    // ---------------------------------------------------------- 1
    { id: 'o-que-e-animacao', titulo: 'O que é animação', resumo: 'Ilusão de movimento, quadros por segundo e animação sem movimento',
      blocos: [
        { tipo: 'texto', texto: 'Para o animador John Halas, <strong>"movimento é a essência da animação"</strong>. Outra definição popular é "arte em movimento". Duas definições mais precisas ajudam a entender o que acontece por trás:' },
        { tipo: 'abas', abas: [
          { titulo: 'Definição 1', blocos: [
            { tipo: 'texto', texto: 'Animação é a técnica em que a <strong>ilusão de movimento</strong> é criada por uma série de fotografias de desenhos em quadros sucessivos de um filme, projetado a uma certa taxa de quadros por segundo — tipicamente <strong>24 quadros/segundo</strong>.' },
          ] },
          { titulo: 'Definição 2', blocos: [
            { tipo: 'texto', texto: 'Animação é o processo de geração dinâmica de uma série de quadros de um conjunto de objetos, em que <strong>cada quadro tem uma alteração em relação ao anterior</strong>.' },
          ] },
        ] },
        { tipo: 'destaque', texto: 'A 24 quadros por segundo, <strong>um minuto de animação exige 1.440 imagens</strong> (24 × 60). Por isso a animação convencional sempre foi cara e trabalhosa.' },
        { tipo: 'midia', m: { tipo: 'vetor', src: 'assets/svg/keyframes-intermediarios.svg', alt: 'Bola em arco: três quadros-chave em vermelho e quadros intermediários em cinza', legenda: 'Cada quadro muda um pouco em relação ao anterior. Exibidos em sequência, viram movimento' } },
        { tipo: 'titulo', texto: 'Animação sem movimento' },
        { tipo: 'texto', texto: 'Essas definições têm mais de 90 anos e ainda valem na maioria dos casos. Mas animação nem sempre é deslocamento. Também é animação:' },
        { tipo: 'texto', texto: '<strong>Metamorfose</strong>, quando um objeto se transforma em outro; <strong>mudança de cor</strong>, como um personagem que fica vermelho de raiva; e <strong>mudança de luz</strong>, como o sol mudando de posição ao longo do dia.' },
        { tipo: 'saibaMais', titulo: 'E os jogos?', texto: 'Em jogos, a animação é gerada em tempo real, enquanto a pessoa joga. A primeira definição (fotografias em filme) não se aplica a eles, e por isso a animação por computador precisa de conceitos novos, que aparecem no módulo 6.' },
      ] },

    // ---------------------------------------------------------- 2
    { id: 'tecnicas', titulo: 'Técnicas de animação', resumo: 'Tradicional, pixilation, areia, rotoscopia, stop motion e outras',
      blocos: [
        { tipo: 'texto', texto: 'Não dá para resumir animação a desenho animado. Ao longo do século XX surgiram várias técnicas, algumas manuais e outras já com máquinas.' },
        { tipo: 'abas', abas: [
          { titulo: 'Tradicional', blocos: [
            { tipo: 'texto', texto: 'Quadro a quadro, desenhado à mão — processo lento e trabalhoso, marca de estúdios como Disney, Max Fleischer e Hanna-Barbera. O cenário é um desenho grande e fixo; só o que se move é redesenhado em folhas de <strong>celuloide</strong> transparente, empilhadas sobre o cenário. Várias camadas dão profundidade e permitem efeitos de aproximação (zoom). Cada composição é fotografada por uma câmera que registra quadro a quadro.' },
          ] },
          { titulo: 'Stop motion', blocos: [
            { tipo: 'texto', texto: 'Faz <strong>coisas estáticas ganharem movimento</strong>: grava, para, movimenta, grava de novo. Muito usada com bonecos de massa de modelar ou argila.' },
            { tipo: 'texto', texto: 'A <strong>pixilation</strong> é um tipo de stop motion com <strong>atores vivos</strong> fotografados quadro a quadro — como no clipe <em>Sledgehammer</em>, de Peter Gabriel.' },
          ] },
          { titulo: 'Rotoscopia', blocos: [
            { tipo: 'texto', texto: 'Desenhar ou animar <strong>por cima de um vídeo real</strong>, para reproduzir movimentos naturais. Max Fleischer foi o pioneiro e patenteou o rotoscópio em 1917. O jogo <em>Prince of Persia</em> (1989) usou a técnica para animar o personagem.' },
          ] },
          { titulo: 'Outras', blocos: [
            { tipo: 'texto', texto: '<strong>Na película:</strong> desenhar ou riscar direto no filme, como fazia Norman McLaren. <strong>Areia:</strong> performance ao vivo sobre uma mesa de luz, como as de Ilana Yahav. <strong>Scanimate:</strong> computador analógico que gerava gráficos em movimento para TV. <strong>Limited animation:</strong> animação simplificada e econômica, comum nos desenhos de TV dos anos 60 e 70.' },
          ] },
        ] },
        { tipo: 'midia', m: { tipo: 'video', src: 'assets/video/antes-depois.mp4', legenda: 'Antes e depois: à esquerda, o vídeo do colega filmado pelo grupo; à direita, o mesmo movimento redesenhado quadro a quadro na mesa digitalizadora (21 quadros, 12 por segundo)' } },
        { tipo: 'midia', m: { tipo: 'animacao', src: 'assets/animacao/rotoscopia.mp4', webm: 'assets/animacao/rotoscopia.webm', alt: 'Desenho em traço preto de um rapaz dando joinha com as duas mãos, em loop', legenda: 'Resultado: o movimento real redesenhado quadro a quadro' } },
        { tipo: 'saibaMais', titulo: 'Por que fizemos rotoscopia?', texto: 'Porque ela junta o tradicional e o digital: o vídeo é captado com câmera digital, e o desenho quadro a quadro é feito com mesa digitalizadora em vez de papel. É exatamente a ideia da animação assistida por computador, do próximo módulo.' },
      ] },

    // ---------------------------------------------------------- 3
    { id: 'assistida', titulo: 'Animação assistida por computador', resumo: 'Pintura, keyframe, edição não-linear e distribuição digital',
      blocos: [
        { tipo: 'texto', texto: 'No início, o computador não fazia a animação: ele <strong>ajudava o animador</strong> nas etapas mais repetitivas. Em <strong>1974</strong> saiu o primeiro filme em que o computador criava os quadros intermediários entre os quadros-chave, um marco para a produção.' },
        { tipo: 'midia', m: { tipo: 'animacao', src: 'assets/svg/interpolacao-animada.svg', alt: 'Animação: três quadros-chave, o computador calcula os intermediários e a bola percorre o arco', legenda: 'Keyframe: o animador desenha os quadros principais e o computador gera os demais' } },
        { tipo: 'abas', abas: [
          { titulo: 'Pintura', blocos: [
            { tipo: 'texto', texto: 'O desenho pode ser feito no papel, digitalizado com scanner ou câmera e finalizado num software de pintura, com efeitos de iluminação e textura. Hoje a mesa digitalizadora permite desenhar direto no computador.' },
          ] },
          { titulo: 'Keyframe', blocos: [
            { tipo: 'texto', texto: 'O animador fornece só os <strong>quadros-chave</strong> e o sistema elabora os <strong>quadros intermediários</strong> (in-betweens). A produção fica muito mais rápida.' },
          ] },
          { titulo: 'Edição', blocos: [
            { tipo: 'texto', texto: 'Editores <strong>não-lineares</strong> guardam trechos (clips) no computador e permitem reorganizá-los livremente. Como um clip pode ter um único quadro, servem para montar a animação inteira, inclusive a trilha de áudio.' },
          ] },
          { titulo: 'Autoria e captura', blocos: [
            { tipo: 'texto', texto: '<strong>Ferramentas de autoria</strong> criam animações controladas e exibidas pelo próprio computador, em tempo real. <strong>Câmeras digitais</strong> captam desenhos, cenários e imagens reais a baixo custo, inclusive para stop motion.' },
          ] },
          { titulo: 'Distribuição', blocos: [
            { tipo: 'texto', texto: 'Em formato de vídeo digital, a animação pode ser distribuída de forma simples e barata — em mídia física ou pela internet.' },
          ] },
        ] },
        { tipo: 'midia', m: { tipo: 'imagem', src: 'assets/img/mesa-krita.jpg', alt: 'Monitor vertical com o Krita aberto mostrando a rotoscopia sobre o vídeo, e a mesa digitalizadora com a caneta em primeiro plano', legenda: 'Nosso "sistema de pintura": mesa digitalizadora e Krita, com a camada do vídeo por baixo do desenho' } },
        { tipo: 'midia', m: { tipo: 'video', src: 'assets/video/timelapse-krita.mp4', legenda: 'Timelapse (10x): desenhando o primeiro quadro da nossa rotoscopia no Krita, com a mesa digitalizadora, por cima da camada do vídeo de referência' } },
        { tipo: 'saibaMais', titulo: 'Lei de Moore e o barateamento', texto: 'Gordon Moore, fundador da Intel, observou que a densidade de transistores nos processadores dobrava periodicamente. Com computadores e periféricos (scanners, câmeras, mesas) cada vez mais baratos, produzir animação deixou de ser privilégio de grandes estúdios.' },
      ] },

    // ---------------------------------------------------------- 4
    { id: 'animacao-2d', titulo: 'Animação bidimensional', resumo: 'Objetos, transformações, interpolação e morfos',
      blocos: [
        { tipo: 'texto', texto: 'Existem três tipos de animação por computador: a <strong>convencional assistida</strong> (módulo anterior), a <strong>bidimensional</strong> e a <strong>tridimensional</strong>.' },
        { tipo: 'texto', texto: 'Na animação bidimensional, as cenas são construídas por <strong>objetos</strong>: entidades gráficas simples ou compostas. Esses objetos podem se mover e se deformar — as entidades que os compõem são <strong>transladadas, giradas ou deformadas</strong>.' },
        { tipo: 'destaque', texto: 'As transformações <strong>variam um pouco a cada quadro</strong> (de forma incremental). É essa pequena diferença entre quadros que transmite a ilusão de movimento.' },
        { tipo: 'abas', abas: [
          { titulo: 'Quadro a quadro', blocos: [
            { tipo: 'texto', texto: 'Cada quadro é construído individualmente, como na animação tradicional — só que no computador.' },
          ] },
          { titulo: 'Interpolação', blocos: [
            { tipo: 'texto', texto: 'Define-se o estado inicial e final de um objeto (posição, tamanho, rotação, cor) e o computador calcula os estados entre eles.' },
          ] },
          { titulo: 'Morfos', blocos: [
            { tipo: 'texto', texto: 'São <strong>interpolações bidimensionais entre imagens</strong>: setores da imagem de origem são capturados e aplicados nos setores correspondentes da imagem de destino. Na edição, o animador marca quais pontos de uma imagem correspondem a quais pontos da outra.' },
          ] },
        ] },
        { tipo: 'midia', m: { tipo: 'audio', src: 'assets/audio/narracao-2d.mp3', legenda: 'Narração: um integrante explica a diferença entre quadro a quadro e interpolação' } },
        { tipo: 'saibaMais', titulo: 'Onde você vê animação 2D por objetos?', texto: 'Em vinhetas de TV, animações de interface (botões, menus, transições), infográficos e jogos 2D. Os próprios diagramas animados deste site são objetos vetoriais interpolados pelo navegador.' },
      ] },

    // ---------------------------------------------------------- 5
    { id: 'animacao-3d', titulo: 'Animação 3D (CGI) e Mocap', resumo: 'Ciclo de produção, coreografia, hierarquia e captura de movimento',
      blocos: [
        { tipo: 'texto', texto: '<strong>CGI</strong> (Computer Graphic Imagery) é a produção de imagens <strong>geradas</strong> pelo computador a partir de modelos 2D ou 3D — não imagens apenas tratadas nele, que é processamento de imagem.' },
        { tipo: 'texto', texto: 'A animação tridimensional procura <strong>simular filmagens do mundo real</strong> e permite ver os objetos por todos os ângulos. Em troca, a modelagem exige técnicas avançadas e gerar as imagens exige processamento muito intensivo.' },
        { tipo: 'titulo', texto: 'O ciclo da animação 3D' },
        { tipo: 'abas', abas: [
          { titulo: 'Modelagem', blocos: [{ tipo: 'texto', texto: 'Construir os objetos e personagens em três dimensões.' }] },
          { titulo: 'Elaboração', blocos: [{ tipo: 'texto', texto: 'Definir materiais, texturas, iluminação e câmera da cena.' }] },
          { titulo: 'Coreografia', blocos: [
            { tipo: 'texto', texto: 'Definir os movimentos. A técnica básica é a <strong>interpolação entre quadros-chave</strong> modelados manualmente. As trajetórias são interpoladas por <strong>curvas cúbicas</strong>, para o movimento ficar suave, e os quadros-chave devem captar os movimentos essenciais.' },
          ] },
          { titulo: 'Pós-produção', blocos: [{ tipo: 'texto', texto: 'Montagem, efeitos, correção de cor e trilha sonora.' }] },
        ] },
        { tipo: 'titulo', texto: 'Hierarquia de movimentos' },
        { tipo: 'texto', texto: 'Um personagem é uma árvore de partes. Quando a cintura gira, tudo que depende dela gira junto; quando o braço se move, o antebraço e a mão acompanham.' },
        { tipo: 'midia', m: { tipo: 'vetor', src: 'assets/svg/hierarquia-movimentos.svg', alt: 'Árvore: cintura, torso superior, braços, antebraços e mãos', legenda: 'Hierarquia de movimentos de um personagem' } },
        { tipo: 'destaque', texto: '<strong>Metamorfose em 3D:</strong> interpolação entre os vértices de objetos diferentes. Geralmente o objeto inicial é construído a partir do final, aplicando a transformação inversa da metamorfose.' },
        { tipo: 'titulo', texto: 'Motion capture (Mocap)' },
        { tipo: 'texto', texto: 'Captura os movimentos de um ator real para aplicá-los num personagem 3D. Exige várias câmeras, software e estúdio — um processo relativamente caro, muito usado em <strong>videogames</strong> para dar realismo aos personagens. É, de certa forma, a rotoscopia da era 3D.' },
        { tipo: 'saibaMais', titulo: 'Luxo Jr. (Pixar, 1986)', texto: 'O curta da luminária que pula foi um marco da animação 3D: mostrou que um personagem gerado por computador podia ter emoção e personalidade. A luminária virou o símbolo da Pixar.' },
      ] },

    // ---------------------------------------------------------- 6
    { id: 'no-computador', titulo: 'Animação no computador', resumo: 'Tempo real, quadro a quadro, frame buffer e aplicações',
      blocos: [
        { tipo: 'texto', texto: 'Quando a animação é executada pelo próprio computador, três conceitos aparecem:' },
        { tipo: 'abas', abas: [
          { titulo: 'Real-time', blocos: [
            { tipo: 'texto', texto: 'A animação é gerada <strong>à medida que é mostrada</strong> — jogos, simuladores e programas educativos. Precisa de pelo menos <strong>15 quadros por segundo</strong>: abaixo disso a ilusão de movimento contínuo falha. É limitada pelo hardware (processador, memória, placa de vídeo).' },
          ] },
          { titulo: 'Frame-by-frame', blocos: [
            { tipo: 'texto', texto: 'Cada quadro é gerado com calma e gravado depois em vídeo. Como não precisa ser calculado na velocidade de exibição, permite animações muito mais complexas e realistas — é assim que se fazem os filmes de animação.' },
          ] },
          { titulo: 'Frame buffer', blocos: [
            { tipo: 'texto', texto: 'Usa <strong>dois buffers</strong>: um exibe o quadro atual enquanto o outro prepara o próximo. Quando o tempo do quadro termina, eles trocam de papel quase instantaneamente, sem a pessoa perceber. Assim cada quadro fica na tela o tempo necessário e a taxa é mantida.' },
          ] },
        ] },
        { tipo: 'midia', m: { tipo: 'vetor', src: 'assets/svg/frame-buffer.svg', alt: 'Diagrama: buffer A exibindo na tela, buffer B preparando o próximo quadro, e a troca entre eles', legenda: 'Frame buffer duplo' } },
        { tipo: 'titulo', texto: 'Onde a animação por computador é usada' },
        { tipo: 'texto', texto: '<strong>Televisão:</strong> títulos, logotipos, vinhetas e comerciais. <strong>Cinema:</strong> filmes de animação, efeitos especiais e pós-produção. <strong>Software educativo:</strong> é mais fácil ensinar com efeitos visuais e movimento, simulando situações de medicina, física, matemática. <strong>Jogos:</strong> grandes usuários de animação em tempo real. <strong>Engenharia:</strong> simulações que mostram experimentos que muitas vezes não poderiam ser feitos de verdade.' },
        { tipo: 'saibaMais', titulo: 'Este site é um exemplo', texto: 'Um software educativo com animações em tempo real: o navegador calcula os diagramas animados enquanto você assiste, e o quiz anima a sua barra de progresso.' },
      ] },
  ],
};
