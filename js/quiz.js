// Motor do quiz — NÃO depende do tema. Lê window.PERGUNTAS e window.CONFIG_QUIZ.
const Quiz = (() => {
  const sons = {};
  function tocar(tipo){ const s = CONFIG_QUIZ.sons && CONFIG_QUIZ.sons[tipo]; if(!s) return;
    sons[tipo] ??= new Audio(s); sons[tipo].currentTime = 0; sons[tipo].play().catch(()=>{}); }
  function embaralhar(a){ a = [...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
  function sortear(){
    const n = CONFIG_QUIZ.quantidade;
    if(PERGUNTAS.length < CONFIG_QUIZ.minimoBanco) console.warn(`Banco tem ${PERGUNTAS.length} perguntas; o trabalho exige no mínimo ${CONFIG_QUIZ.minimoBanco}.`);
    return embaralhar(PERGUNTAS).slice(0, n).map(p => {
      const ops = embaralhar(p.opcoes.map((t,i)=>({t, certa:i===p.correta})));
      return {...p, ops};
    });
  }
  function iniciar(el){
    const rodada = sortear(); let i = 0, acertos = 0;
    const mostrar = () => {
      const p = rodada[i];
      el.innerHTML = `<div class="quiz-passos" aria-hidden="true">${rodada.map((r,k)=>`<i class="${r.res||(k===i?'atual':'')}"></i>`).join('')}</div>
        <p class="contexto">Pergunta ${i+1} de ${rodada.length}</p>
        <h2 class="pergunta">${p.pergunta}</h2>
        ${p.midia ? App.midiaHTML(p.midia) : ''}
        <div id="ops">${p.ops.map((o,k)=>`<button class="opcao" data-k="${k}"><span class="letra">${'ABCD'[k]}</span><span>${o.t}</span></button>`).join('')}</div>
        <div class="feedback" id="fb" aria-live="polite"></div>
        <div class="navegacao"><span></span><button class="btn" id="prox" hidden>${i+1<rodada.length?'Próxima pergunta':'Ver resultado'}</button></div>`;
      el.querySelectorAll('.opcao').forEach(b => b.onclick = () => {
        const o = p.ops[b.dataset.k];
        el.querySelectorAll('.opcao').forEach((x,k)=>{ x.disabled = true; if(p.ops[k].certa) x.classList.add('certa'); });
        p.res = o.certa?'certo':'errado';
        if(o.certa){ acertos++; tocar('acerto'); } else { b.classList.add('errada'); tocar('erro'); }
        el.querySelector('#fb').innerHTML = `<strong>${o.certa?'Correto.':'Incorreto.'}</strong> ${p.explicacao||''}`;
        el.querySelector('#prox').hidden = false;
      });
      el.querySelector('#prox').onclick = () => { i++; i < rodada.length ? mostrar() : fim(); };
    };
    const fim = () => {
      const pct = Math.round(acertos / rodada.length * 100);
      tocar(pct >= 60 ? 'aprovado' : 'reprovado');
      el.innerHTML = `<div class="resultado"><div class="quiz-passos" aria-hidden="true">${rodada.map(r=>`<i class="${r.res}"></i>`).join('')}</div>
        <p class="contexto">Seu resultado</p><div class="pct ${pct>=60?'bom':'ruim'}">${pct}%</div>
        <p>Você acertou ${acertos} de ${rodada.length} perguntas.${pct<60?' Revise os módulos e tente de novo.':''}</p>
        <button class="btn" id="denovo">Refazer com novas perguntas</button></div>`;
      el.querySelector('#denovo').onclick = () => iniciar(el);
    };
    mostrar();
  }
  return { iniciar, sortear };
})();
