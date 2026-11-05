// Navegação não-linear + renderização de blocos — NÃO depende do tema.
const App = (() => {
  const vistos = new Set(JSON.parse(sessionStorage.getItem('vistos') || '[]'));
  const $ = s => document.querySelector(s);
  const modulos = CONTEUDO.modulos;

  function midiaHTML(m){
    const leg = m.legenda ? `<figcaption>${m.legenda}</figcaption>` : '';
    if(!m.src) return `<div class="placeholder">📁 [${m.tipo}] ${m.legenda||'mídia pendente'}<br><small>Coloque o arquivo em assets/ e preencha "src"</small></div>`;
    switch(m.tipo){
      case 'imagem': return `<figure class="midia"><img src="${m.src}" alt="${m.alt||''}">${leg}</figure>`;
      case 'vetor':  return `<figure class="midia"><object type="image/svg+xml" data="${m.src}" aria-label="${m.alt||''}"></object>${leg}</figure>`;
      case 'audio':  return `<figure class="midia"><audio controls src="${m.src}"></audio>${leg}</figure>`;
      case 'video':  return `<figure class="midia"><video controls src="${m.src}" ${m.poster?`poster="${m.poster}"`:''}></video>${leg}</figure>`;
      case 'midi':   return `<figure class="midia"><midi-player src="${m.src}" sound-font></midi-player>${leg}</figure>`;
      case 'animacao': return `<figure class="midia"><object type="image/svg+xml" data="${m.src}" aria-label="${m.alt||''}"></object>${leg}</figure>`;
      default: return '';
    }
  }

  function blocoHTML(b, idx){
    switch(b.tipo){
      case 'texto': return `<p>${b.texto}</p>`;
      case 'titulo': return `<h2>${b.texto}</h2>`;
      case 'midia': return midiaHTML(b.m);
      case 'saibaMais': return `<details><summary>💡 ${b.titulo||'Saiba mais'}</summary><p>${b.texto}</p></details>`;
      case 'destaque': return `<div class="cartao" style="border-left:5px solid var(--cor-destaque)">${b.texto}</div>`;
      case 'abas': return `<div class="cartao" data-abas="${idx}"><div class="abas">${b.abas.map((a,k)=>`<button class="${k?'':'ativa'}" data-k="${k}">${a.titulo}</button>`).join('')}</div>
        ${b.abas.map((a,k)=>`<div class="painel" data-k="${k}" ${k?'hidden':''}>${a.blocos.map(blocoHTML).join('')}</div>`).join('')}</div>`;
      default: return '';
    }
  }

  function montarMenu(){
    $('#tituloSite').textContent = CONTEUDO.titulo;
    document.title = CONTEUDO.titulo;
    $('#menu').innerHTML = `<a href="#inicio" data-id="inicio">🏠 Início</a><div class="grupo">Módulos</div>` +
      modulos.map((m,i)=>`<a href="#${m.id}" data-id="${m.id}">${m.icone||'📘'} ${i+1}. ${m.titulo}<span class="ok">${vistos.has(m.id)?'✔':''}</span></a>`).join('') +
      `<div class="grupo">Avaliação</div><a href="#quiz" data-id="quiz">📝 Quiz</a><a href="#creditos" data-id="creditos">👥 Créditos</a>`;
  }

  function progresso(){
    const p = Math.round(vistos.size / modulos.length * 100);
    $('#progTexto').textContent = p + '%'; $('#progBarra').style.width = p + '%';
  }

  function render(){
    const id = location.hash.slice(1) || 'inicio';
    const main = $('#conteudo');
    main.style.animation = 'none'; main.offsetHeight; main.style.animation = '';
    if(id === 'inicio'){
      main.innerHTML = `<h1>${CONTEUDO.titulo}</h1><p class="subtitulo">${CONTEUDO.subtitulo}</p>
        ${CONTEUDO.capa ? midiaHTML(CONTEUDO.capa) : ''}
        ${CONTEUDO.trilha ? midiaHTML(CONTEUDO.trilha) : ''}
        <p>${CONTEUDO.apresentacao}</p><h2>Escolha por onde começar</h2>
        <div class="grade">${modulos.map((m,i)=>`<a class="cartao" href="#${m.id}" style="text-decoration:none;color:inherit">
          <div style="font-size:2rem">${m.icone||'📘'}</div><strong>${i+1}. ${m.titulo}</strong><p class="subtitulo">${m.resumo||''}</p></a>`).join('')}
          <a class="cartao" href="#quiz" style="text-decoration:none;color:inherit"><div style="font-size:2rem">📝</div><strong>Quiz</strong><p class="subtitulo">Teste o que aprendeu</p></a></div>`;
    } else if(id === 'quiz'){
      main.innerHTML = `<h1>Quiz</h1><p class="subtitulo">${CONFIG_QUIZ.quantidade} perguntas sorteadas de um banco de ${PERGUNTAS.length}. Ao final você vê seu percentual de acerto.</p><div id="quizArea"></div>`;
      Quiz.iniciar($('#quizArea'));
    } else if(id === 'creditos'){
      main.innerHTML = `<h1>Créditos</h1><div class="cartao"><p><strong>Disciplina:</strong> ${CONTEUDO.disciplina}</p>
        <ul>${CONTEUDO.integrantes.map(n=>`<li>${n}</li>`).join('')}</ul>
        <p class="subtitulo">Todas as mídias deste protótipo foram produzidas pelo grupo.</p></div>`;
    } else {
      const i = modulos.findIndex(m => m.id === id);
      if(i < 0){ location.hash = 'inicio'; return; }
      const m = modulos[i];
      vistos.add(m.id); sessionStorage.setItem('vistos', JSON.stringify([...vistos]));
      const ant = modulos[i-1], prox = modulos[i+1];
      main.innerHTML = `<p class="subtitulo">Módulo ${i+1} de ${modulos.length}</p><h1>${m.icone||''} ${m.titulo}</h1>
        ${m.blocos.map(blocoHTML).join('')}
        <div class="navegacao">
          ${ant?`<a class="btn sec" href="#${ant.id}">← ${ant.titulo}</a>`:'<a class="btn sec" href="#inicio">← Início</a>'}
          ${prox?`<a class="btn" href="#${prox.id}">${prox.titulo} →</a>`:'<a class="btn" href="#quiz">Ir para o Quiz →</a>'}
        </div>`;
      main.querySelectorAll('[data-abas]').forEach(box => box.querySelectorAll('.abas button').forEach(b => b.onclick = () => {
        box.querySelectorAll('.abas button').forEach(x=>x.classList.toggle('ativa', x===b));
        box.querySelectorAll(':scope > .painel').forEach(p=>p.hidden = p.dataset.k !== b.dataset.k);
      }));
    }
    montarMenu(); progresso();
    document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('ativo', a.dataset.id===id));
    $('#menu').classList.remove('aberto'); main.focus(); window.scrollTo(0,0);
  }

  $('#btnMenu').onclick = () => $('#menu').classList.toggle('aberto');
  window.addEventListener('hashchange', render);
  render();
  return { midiaHTML };
})();
