// Navegação não-linear + renderização de blocos — NÃO depende do tema.
const App = (() => {
  const vistos = new Set(JSON.parse(sessionStorage.getItem('vistos') || '[]'));
  const $ = s => document.querySelector(s);
  const modulos = CONTEUDO.modulos;

  function midiaHTML(m){
    const leg = m.legenda ? `<figcaption>${m.legenda}</figcaption>` : '';
    const NOMES={imagem:'Imagem',vetor:'Vetor',audio:'Áudio',midi:'MIDI',video:'Vídeo',animacao:'Animação'};
    if(!m.src) return `<div class="placeholder midia"><span class="tipo">${NOMES[m.tipo]||m.tipo}</span><span><b>${m.legenda||'Mídia pendente'}</b><br>Arquivo ainda não adicionado em assets/</span></div>`;
    switch(m.tipo){
      case 'imagem': return `<figure class="midia"><img src="${m.src}" alt="${m.alt||''}">${leg}</figure>`;
      case 'vetor':  return `<figure class="midia"><object type="image/svg+xml" data="${m.src}" aria-label="${m.alt||''}"></object>${leg}</figure>`;
      case 'audio':  return `<figure class="midia"><audio controls src="${m.src}"></audio>${leg}</figure>`;
      case 'video':  return `<figure class="midia"><video controls src="${m.src}" ${m.poster?`poster="${m.poster}"`:''}></video>${leg}</figure>`;
      case 'midi':   return `<figure class="midia"><midi-player src="${m.src}" sound-font></midi-player>${leg}</figure>`;
      case 'animacao':
        if(/\.(mp4|webm)$/i.test(m.src)){
          const fontes = [m.webm && `<source src="${m.webm}" type="video/webm">`, `<source src="${m.src}" type="video/${m.src.toLowerCase().endsWith('.webm')?'webm':'mp4'}">`].filter(Boolean).join('');
          return `<figure class="midia"><video autoplay loop muted playsinline controls aria-label="${m.alt||''}">${fontes}</video>${leg}</figure>`;
        }
        return `<figure class="midia"><object type="image/svg+xml" data="${m.src}" aria-label="${m.alt||''}"></object>${leg}</figure>`;
      default: return '';
    }
  }

  function blocoHTML(b, idx){
    switch(b.tipo){
      case 'texto': return `<p>${b.texto}</p>`;
      case 'titulo': return `<h2>${b.texto}</h2>`;
      case 'midia': return midiaHTML(b.m);
      case 'saibaMais': return `<details><summary>${b.titulo||'Saiba mais'}</summary><p>${b.texto}</p></details>`;
      case 'destaque': return `<div class="destaque">${b.texto}</div>`;
      case 'abas': return `<div class="abas-box" data-abas="${idx}"><div class="abas">${b.abas.map((a,k)=>`<button class="${k?'':'ativa'}" data-k="${k}">${a.titulo}</button>`).join('')}</div>
        ${b.abas.map((a,k)=>`<div class="painel" data-k="${k}" ${k?'hidden':''}>${a.blocos.map(blocoHTML).join('')}</div>`).join('')}</div>`;
      default: return '';
    }
  }

  function montarMenu(){
    $('#tituloSite').textContent = CONTEUDO.titulo;
    document.title = CONTEUDO.titulo;
    $('#menu').innerHTML = `<a class="solto" href="#inicio" data-id="inicio">Início</a><div class="grupo">Módulos</div>` +
      modulos.map((m,i)=>`<a href="#${m.id}" data-id="${m.id}" class="${vistos.has(m.id)?'visto':''}"><span class="num">${i+1}</span>${m.titulo}</a>`).join('') +
      `<div class="grupo">Avaliação</div><a class="solto" href="#quiz" data-id="quiz">Quiz</a><a class="solto" href="#creditos" data-id="creditos">Créditos</a>`;
  }

  const progressoAtual = () => Math.round(vistos.size / modulos.length * 100);
  function progresso(){
    const p = Math.round(vistos.size / modulos.length * 100);
    $('#progTexto').textContent = p + '%'; $('#progBarra').style.width = p + '%';
  }

  function render(){
    const id = location.hash.slice(1) || 'inicio';
    const main = $('#conteudo');
        if(id === 'inicio'){
      const barras = Array.from({length:96},(_,k)=>{const h=8+Math.abs(Math.sin(k*.37)*Math.cos(k*.11))*92+((k*7)%13);const v=Math.min(h,110);
        return `<rect x="${k*10.4}" y="${60-v/2}" width="6" height="${v}" rx="3" style="--i:${k}" class="${k/96*100<progressoAtual()?'on':''}"/>`;}).join('');
      main.innerHTML = `<section class="hero"><p class="contexto">${CONTEUDO.subtitulo}</p><h1>${CONTEUDO.titulo}</h1><p>${CONTEUDO.apresentacao}</p>
        <svg class="onda" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">${barras}</svg></section>
        ${CONTEUDO.capa ? midiaHTML(CONTEUDO.capa) : ''}
        ${CONTEUDO.trilha ? midiaHTML(CONTEUDO.trilha) : ''}
        <h2>Escolha por onde começar</h2>
        <ol class="faixas">${modulos.map((m,i)=>`<li><a href="#${m.id}" class="${vistos.has(m.id)?'visto':''}"><span class="num">${i+1}</span>
          <span class="nome">${m.titulo}<span class="resumo">${m.resumo||''}</span></span><span class="estado">${vistos.has(m.id)?'Concluído':'Não visto'}</span></a></li>`).join('')}
          <li><a href="#quiz"><span class="num">?</span><span class="nome">Quiz<span class="resumo">${CONFIG_QUIZ.quantidade} perguntas sorteadas para testar o que você aprendeu</span></span><span class="estado"></span></a></li></ol>`;
    } else if(id === 'quiz'){
      main.innerHTML = `<p class="contexto">Avaliação</p><h1>Quiz</h1><p class="subtitulo">${CONFIG_QUIZ.quantidade} perguntas sorteadas de um banco de ${PERGUNTAS.length}. Ao final você vê seu percentual de acerto.</p><div id="quizArea"></div>`;
      Quiz.iniciar($('#quizArea'));
    } else if(id === 'creditos'){
      main.innerHTML = `<h1>Créditos</h1><div><p><strong>Disciplina:</strong> ${CONTEUDO.disciplina}</p>
        <ul>${CONTEUDO.integrantes.map(n=>`<li>${n}</li>`).join('')}</ul>
        <p class="subtitulo">Todas as mídias deste protótipo foram produzidas pelo grupo.</p></div>`;
    } else {
      const i = modulos.findIndex(m => m.id === id);
      if(i < 0){ location.hash = 'inicio'; return; }
      const m = modulos[i];
      vistos.add(m.id); sessionStorage.setItem('vistos', JSON.stringify([...vistos]));
      const ant = modulos[i-1], prox = modulos[i+1];
      main.innerHTML = `<p class="contexto">Módulo ${i+1} de ${modulos.length}</p><h1>${m.titulo}</h1>
        ${m.blocos.map(blocoHTML).join('')}
        <div class="navegacao">
          ${ant?`<a class="btn sec" href="#${ant.id}">Voltar: ${ant.titulo}</a>`:'<a class="btn sec" href="#inicio">Voltar ao início</a>'}
          ${prox?`<a class="btn" href="#${prox.id}">Próximo: ${prox.titulo}</a>`:'<a class="btn" href="#quiz">Fazer o quiz</a>'}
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
