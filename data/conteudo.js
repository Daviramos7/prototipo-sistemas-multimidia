// ============================================================
// CONTEÚDO DO SITE — é este arquivo que muda de tema para tema.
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
  apresentacao: 'Um material interativo para entender como o tema funciona na prática. Escolha qualquer módulo para começar, na ordem que preferir.',
  capa:   { tipo: 'imagem', src: '', alt: '', legenda: 'Imagem de capa (matricial, original do grupo)' },
  trilha: { tipo: 'midi', src: '', legenda: 'Trilha de fundo em MIDI composta pelo grupo' },
  modulos: [
    { id: 'modulo-1', icone: '📘', titulo: 'Módulo exemplo', resumo: 'Mostra todos os tipos de bloco',
      blocos: [
        { tipo: 'texto', texto: 'Parágrafo de conteúdo.' },
        { tipo: 'midia', m: { tipo: 'vetor', src: '', legenda: 'Ilustração vetorial (SVG)' } },
        { tipo: 'abas', abas: [
          { titulo: 'Aba A', blocos: [{ tipo: 'midia', m: { tipo: 'audio', src: '', legenda: 'Áudio gravado' } }] },
          { titulo: 'Aba B', blocos: [{ tipo: 'midia', m: { tipo: 'video', src: '', legenda: 'Vídeo do grupo' } }] },
        ] },
        { tipo: 'midia', m: { tipo: 'animacao', src: '', legenda: 'Animação' } },
        { tipo: 'destaque', texto: '<strong>Importante:</strong> texto em destaque.' },
        { tipo: 'saibaMais', titulo: 'Saiba mais', texto: 'Curiosidade sobre o tema.' },
      ] },
  ],
};
