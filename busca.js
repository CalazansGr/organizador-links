/* Busca e filtro dos repositórios (a lista está em repos.js) */
(() => {
  const TEMAS = [['', 'Todos'], ['video', 'Edição de vídeo'], ['redes', 'Instagram e YouTube'], ['tokens', 'Gastar menos tokens'], ['produtividade', 'Produtividade'], ['equipe', 'Equipe de IA'], ['vender', 'Vender e atender'], ['sites', 'Sites e design'], ['programar', 'Programar']];
  const $ = (s) => document.querySelector(s), q = $('#q'), temas = $('.temas'), lista = $('.repos'), conta = $('.conta');
  const limpo = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const VAZIAS = new Set('a o as os um uma de do da dos das e em no na para pra por com que eu meu minha quero queria fazer como achar ter usar algo coisa ia claude github skill skills'.split(' '));
  const nomeTema = Object.fromEntries(TEMAS);
  const itens = REPOS.map((x) => ({ ...x, onde: limpo([x.n, x.r, x.d, x.b, ...x.t.map((t) => nomeTema[t])].join(' ')) }));
  let tema = new URLSearchParams(location.search).get('tema') || ''; if (!(tema in nomeTema)) tema = '';

  temas.innerHTML = TEMAS.map(([id, n]) => `<button type="button" data-t="${id}">${n}</button>`).join('');
  const cartao = (x) => `<li><h2>${x.n}</h2><p>${x.d}</p><p class="de">${x.r.split('/')[0]} · ★ ${x.e}</p><div><a class="bt bt-claro" href="https://github.com/${x.r}" aria-label="Abrir ${x.n} no GitHub">Abrir no GitHub</a><a class="elo" href="https://www.instagram.com/reel/${x.v}/" aria-label="Ver o vídeo sobre ${x.n}">Ver o vídeo</a></div></li>`;
  /* "videos" também acha "vídeo": cada palavra vale sem o s do fim */
  function pintar() {
    const p = limpo(q.value).split(/[^a-z0-9.]+/).filter((w) => w && !VAZIAS.has(w)).map((w) => (w.length > 4 ? w.replace(/(oes|ao)$/, '').replace(/s$/, '') : w));
    const doTema = itens.filter((x) => !tema || x.t.includes(tema)), acertos = (x) => p.filter((w) => x.onde.includes(w)).length;
    let l = doTema.filter((x) => acertos(x) === p.length);
    if (!l.length) l = doTema.filter(acertos).sort((a, b) => acertos(b) - acertos(a)); /* nenhum tem tudo: mostra os mais perto */
    temas.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === tema));
    conta.textContent = l.length ? `${l.length} ${l.length === 1 ? 'repositório' : 'repositórios'}` : 'Nada com essas palavras. Tente uma só, como “vídeo” ou “clientes”.';
    lista.innerHTML = l.map(cartao).join('');
  }
  q.addEventListener('input', pintar);
  temas.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { tema = b.dataset.t; pintar(); } });
  pintar();
})();
