// Banco do quiz. correta = índice (0, 1, 2...) da opção certa em "opcoes".
// Regra do trabalho: mínimo 15 no banco, 5 sorteadas por rodada.
window.CONFIG_QUIZ = {
  quantidade: 5,
  minimoBanco: 15,
  sons: { acerto: '', erro: '', aprovado: '', reprovado: '' }, // ex.: 'assets/audio/acerto.mp3'
};
window.PERGUNTAS = Array.from({ length: 15 }, (_, i) => ({
  pergunta: `Pergunta de exemplo ${i + 1}?`,
  opcoes: ['Opção certa', 'Opção errada A', 'Opção errada B', 'Opção errada C'],
  correta: 0,
  explicacao: 'Explicação curta mostrada após responder.',
}));
