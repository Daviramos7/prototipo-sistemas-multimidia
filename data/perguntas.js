// Banco do quiz — tema: Animação. correta = índice (0..3) da opção certa em "opcoes".
// O quiz embaralha as alternativas a cada rodada. Mínimo 15 no banco, 5 sorteadas.
window.CONFIG_QUIZ = {
  quantidade: 5,
  minimoBanco: 15,
  sons: { acerto: 'assets/audio/quiz-acerto.mp3', erro: 'assets/audio/quiz-erro.mp3', aprovado: 'assets/audio/quiz-aprovado.mp3', reprovado: 'assets/audio/quiz-reprovado.mp3' }, // ex.: 'assets/audio/acerto.mp3'
};
window.PERGUNTAS = [
  // 1 — O que é animação
  { pergunta: 'Qual é a taxa típica de quadros por segundo da animação em película de cinema?',
    opcoes: ['24 quadros/s', '15 quadros/s', '60 quadros/s', '8 quadros/s'], correta: 0,
    explicacao: 'O cinema usa tipicamente 24 quadros por segundo.' },
  { pergunta: 'Quantas imagens são necessárias para um minuto de animação a 24 quadros por segundo?',
    opcoes: ['1.440', '240', '2.400', '144'], correta: 0,
    explicacao: '24 quadros × 60 segundos = 1.440 imagens.' },
  { pergunta: 'Qual destes exemplos mostra que pode existir animação sem deslocamento?',
    opcoes: ['Um personagem ficando vermelho de raiva', 'Uma bola quicando', 'Um carro atravessando a tela', 'Um personagem correndo'], correta: 0,
    explicacao: 'Mudança de cor, de luz e metamorfose também são animação, mesmo sem o objeto sair do lugar.' },
  { pergunta: 'Para John Halas, qual é a essência da animação?',
    opcoes: ['O movimento', 'O desenho', 'A cor', 'O som'], correta: 0,
    explicacao: 'Halas definiu: "movimento é a essência da animação".' },

  // 2 — Técnicas
  { pergunta: 'O que é rotoscopia?',
    opcoes: ['Desenhar por cima de um vídeo real para reproduzir seus movimentos', 'Fotografar bonecos de massa quadro a quadro', 'Desenhar diretamente na película do filme', 'Fazer desenhos com areia sobre uma mesa de luz'], correta: 0,
    explicacao: 'Na rotoscopia, o animador redesenha quadro a quadro sobre uma filmagem real.' },
  { pergunta: 'Quem foi o pioneiro da rotoscopia, com patente de 1917?',
    opcoes: ['Max Fleischer', 'Walt Disney', 'Norman McLaren', 'John Halas'], correta: 0,
    explicacao: 'Max Fleischer patenteou o rotoscópio em 1917.' },
  { pergunta: 'Pixilation é uma técnica de stop motion que usa:',
    opcoes: ['Atores vivos captados quadro a quadro', 'Bonecos de argila', 'Desenhos em celuloide', 'Areia sobre mesa de luz'], correta: 0,
    explicacao: 'Na pixilation, pessoas reais são fotografadas quadro a quadro, como bonecos.' },
  { pergunta: 'Na animação tradicional, para que serviam as folhas de celuloide transparente?',
    opcoes: ['Redesenhar só o que se move, sobre um cenário fixo', 'Proteger os desenhos prontos', 'Colorir automaticamente os quadros', 'Gravar o som da animação'], correta: 0,
    explicacao: 'O cenário ficava fixo e só as partes que mudavam eram desenhadas no celuloide, em camadas.' },
  { pergunta: 'O que caracteriza a "limited animation"?',
    opcoes: ['Animação simplificada e com poucos recursos', 'Animação feita só em 3D', 'Animação com duração limitada a um minuto', 'Animação feita ao vivo com areia'], correta: 0,
    explicacao: 'Comum nos desenhos de TV dos anos 60 e 70, reduzia movimentos para baratear a produção.' },

  // 3 — Assistida
  { pergunta: 'Na técnica de keyframe, o que o animador desenha?',
    opcoes: ['Apenas os quadros-chave; o computador gera os intermediários', 'Todos os quadros, um a um', 'Apenas o cenário de fundo', 'Apenas os quadros intermediários'], correta: 0,
    explicacao: 'O computador calcula os quadros entre os quadros-chave, acelerando a produção.' },
  { pergunta: 'Em que ano foi feito o primeiro filme em que o computador criava quadros intermediários?',
    opcoes: ['1974', '1917', '1986', '1995'], correta: 0,
    explicacao: 'Em 1974, um marco no aumento da produção em animação.' },
  { pergunta: 'O que permite a edição não-linear?',
    opcoes: ['Guardar trechos no computador e reorganizá-los livremente', 'Editar apenas na ordem em que foi gravado', 'Gerar quadros intermediários automaticamente', 'Captar movimentos de atores reais'], correta: 0,
    explicacao: 'Os clips ficam armazenados e podem ser montados em qualquer ordem, inclusive a trilha de áudio.' },

  // 4 — 2D
  { pergunta: 'Na animação bidimensional por objetos, como as entidades gráficas podem ser transformadas?',
    opcoes: ['Transladadas, giradas ou deformadas', 'Apenas apagadas e redesenhadas', 'Apenas coloridas', 'Apenas modeladas em 3D'], correta: 0,
    explicacao: 'As transformações variam incrementalmente de quadro a quadro, criando a ilusão de movimento.' },
  { pergunta: 'O que são morfos na animação bidimensional?',
    opcoes: ['Interpolações entre setores correspondentes de uma imagem de origem e uma de destino', 'Personagens modelados em 3D', 'Filtros de cor aplicados ao vídeo', 'Quadros desenhados sobre filmagens'], correta: 0,
    explicacao: 'Setores da imagem de origem são capturados e aplicados nos correspondentes da imagem de destino.' },

  // 5 — 3D
  { pergunta: 'Qual é a ordem do ciclo da animação tridimensional?',
    opcoes: ['Modelagem, elaboração, coreografia, pós-produção', 'Coreografia, modelagem, pós-produção, elaboração', 'Elaboração, pós-produção, modelagem, coreografia', 'Pós-produção, coreografia, elaboração, modelagem'], correta: 0,
    explicacao: 'Primeiro se modela, depois se elabora a cena, coreografa os movimentos e finaliza na pós-produção.' },
  { pergunta: 'Por que as trajetórias na coreografia 3D são interpoladas por curvas cúbicas?',
    opcoes: ['Para o movimento ficar mais suave', 'Para diminuir o tamanho do arquivo', 'Para dispensar os quadros-chave', 'Para gerar a iluminação da cena'], correta: 0,
    explicacao: 'Curvas cúbicas evitam mudanças bruscas de direção e velocidade entre os quadros-chave.' },
  { pergunta: 'Na hierarquia de movimentos, o que acontece ao mover o braço de um personagem?',
    opcoes: ['O antebraço e a mão se movem junto', 'Só o braço se move', 'O personagem inteiro se move', 'A cintura se move junto'], correta: 0,
    explicacao: 'Cada parte arrasta as partes abaixo dela na hierarquia.' },
  { pergunta: 'Qual a principal desvantagem do motion capture?',
    opcoes: ['É relativamente caro: exige várias câmeras, software e estúdio', 'Não funciona com personagens humanos', 'Só serve para animação 2D', 'Gera movimentos pouco realistas'], correta: 0,
    explicacao: 'Mocap dá muito realismo, mas exige equipamento e estrutura caros.' },
  { pergunta: 'O que é CGI (Computer Graphic Imagery)?',
    opcoes: ['Imagens geradas pelo computador a partir de modelos 2D ou 3D', 'Qualquer foto editada no computador', 'Um formato de arquivo de vídeo', 'Uma técnica de animação com areia'], correta: 0,
    explicacao: 'CGI é a imagem gerada por modelagem, diferente de imagens apenas tratadas (processamento de imagem).' },

  // 6 — No computador
  { pergunta: 'Qual a taxa mínima para uma animação em tempo real manter a ilusão de movimento contínuo?',
    opcoes: ['15 quadros/s', '5 quadros/s', '100 quadros/s', '1 quadro/s'], correta: 0,
    explicacao: 'Abaixo de cerca de 15 quadros por segundo a ilusão de movimento contínuo não é obtida.' },
  { pergunta: 'Como funciona o frame buffer duplo?',
    opcoes: ['Um buffer exibe o quadro atual enquanto o outro prepara o próximo', 'Os quadros são exibidos duas vezes cada', 'A animação é gravada em dois arquivos', 'Dois monitores exibem a mesma imagem'], correta: 0,
    explicacao: 'Ao fim do tempo do quadro, os buffers trocam de papel quase instantaneamente.' },
  { pergunta: 'Por que a técnica frame-by-frame permite animações mais realistas que o real-time?',
    opcoes: ['Porque os quadros não precisam ser gerados na velocidade de exibição', 'Porque usa menos quadros por segundo', 'Porque não usa computador', 'Porque é sempre em 2D'], correta: 0,
    explicacao: 'Cada quadro pode levar o tempo que for preciso para ser calculado antes de ser gravado em vídeo.' },
];
