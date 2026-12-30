/* Página do Painel de Reels. O acesso é por lista de espera: ENVIO é a função que guarda o pedido e manda o e-mail. */
const ENVIO = 'https://zspjpcjrrzxxsfilvdbr.supabase.co/functions/v1/espera';

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), dois = (n) => String(Math.floor(n)).padStart(2, '0');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ver = (e, f, t = .35) => new IntersectionObserver(([x]) => f(x.isIntersecting), { threshold: t }).observe(e);

  /* ---------- Lista de espera ---------- */
  const f = $('#fEspera'), foi = $('.foi'), erro = $('.erro', f), vai = $('.bt', f), rotulo = vai.textContent;
  const ruim = (c) => !c.value.trim() ? 'Preencha este campo para continuar.' : c.name === 'telefone' ? c.value.replace(/\D/g, '').length < 10 && 'Coloque o número com o DDD.' : !c.checkValidity() && 'Confira o e-mail.';
  f.addEventListener('input', () => { erro.textContent = ''; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (vai.disabled) return;
    for (const c of $$('[required]', f)) { const m = ruim(c); if (m) { erro.textContent = m; c.focus(); return; } }
    vai.disabled = true; vai.textContent = 'Enviando…';
    let falha = 'Não consegui enviar. Confira a internet e tente de novo.';
    try {
      const r = await fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      if (r.ok) { f.hidden = true; foi.hidden = false; foi.focus({ preventScroll: true }); $('#espera').scrollIntoView(); return; }
      falha = (await r.json().catch(() => ({}))).erro || 'Não consegui enviar. Tente de novo.';
    } catch (z) { /* sem internet: fica a mensagem de cima */ }
    erro.textContent = falha; vai.disabled = false; vai.textContent = rotulo;
  });

  /* ---------- Fitas, mural e telas ---------- */
  const FITA = 'Lista de espera aberta ✦ Sem abrir editor ✦ Você aprova, a IA posta ✦ Responde o direct por você ✦ ';
  $$('.fitas p').forEach((p) => { p.innerHTML = `<span>${FITA.repeat(12)}</span>`; });
  const MURAL = ['aluguel', 'bombar', 'leis', 'ultron', 'genia', 'youtube', 'concorrente', 'mapas', 'wifi', 'pdf', 'equipe', 'fone'];
  $('.fila').innerHTML = [...MURAL, ...MURAL].map((n, i) => `<video muted loop playsinline preload="none" poster="midia/estilos/${n}.webp" data-src="midia/estilos/${n}.mp4" ${i >= MURAL.length ? 'aria-hidden="true"' : 'aria-label="Vídeo feito com IA"'}></video>`).join('');
  const TELAS = [
    ['referencias', 'Referências', 'Guarde o que você gostou', 'Cole links do Instagram, do TikTok e do YouTube e separe em pastas.'],
    ['criar', 'Criar', 'Peça o vídeo', 'De uma referência ou do zero. Em pé para Reels e TikTok, deitado para YouTube.'],
    ['aprovar', 'Aprovar', 'Nada sai sem o seu ok', 'Veja um por um. Não gostou? Escreva o que mudar.'],
    ['agenda', 'Agenda', 'Cada post no seu horário', 'Aprovou, entra no próximo horário livre. Você escolhe quantos por dia.'],
    ['direct', 'Direct', 'Responda sem estar lá', 'Escolha a palavra, escreva a mensagem e quem comentar recebe.'],
    ['equipe', 'Equipe', '13 especialistas no seu Claude', 'Planejador, roteirista, caçador de virais, analista e outros.'],
    ['jeito', 'Meu jeito', 'Todo vídeo com a sua cara', 'Letra, cores e legenda ficam salvas e valem para todos.']
  ];
  const pista = $('.car-pista');
  pista.innerHTML = TELAS.map(([a, n]) => `<div class="capa"><img src="midia/telas/${a}.webp" width="640" height="992" alt="Tela ${n} do painel" loading="lazy"><p><small>Tela do painel</small>${n}</p></div>`).join('');
  const capas = $$('.capa', pista); let tela = -1;
  const meio = () => { const c = pista.scrollLeft + pista.clientWidth / 2; return capas.reduce((m, e, i) => { const d = Math.abs(e.offsetLeft - pista.offsetLeft + e.offsetWidth / 2 - c); return d < m[0] ? [d, i] : m; }, [1e9, 0])[1]; };
  const marcar = () => { const i = meio(); if (i === tela) return; tela = i; capas.forEach((c, k) => c.classList.toggle('on', k === i)); $('#carN').textContent = `${dois(i + 1)} / ${dois(TELAS.length)}`; $('#carT h3').textContent = TELAS[i][2]; $('#carT p').textContent = TELAS[i][3]; };
  const irTela = (i) => { const c = capas[(i + capas.length) % capas.length]; pista.scrollTo({ left: c.offsetLeft - pista.offsetLeft - (pista.clientWidth - c.offsetWidth) / 2, behavior: calmo ? 'auto' : 'smooth' }); };
  pista.addEventListener('scroll', () => requestAnimationFrame(marcar), { passive: true }); marcar();
  $$('[data-car]').forEach((b) => b.addEventListener('click', () => irTela(tela + +b.dataset.car)));

  /* ---------- Vídeos: só carregam e tocam quando aparecem ---------- */
  const tocar = (v) => { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!calmo) v.play().catch(() => {}); };
  const olho = new IntersectionObserver((l) => l.forEach(({ target: v, isIntersecting: s }) => (s ? tocar(v) : v.pause())), { threshold: .2 });
  $$('.h-video video,.fila video').forEach((v) => olho.observe(v));
  const heroi = $('#vHeroi'), som = $('.som');
  som.addEventListener('click', () => { heroi.muted = !heroi.muted; som.textContent = heroi.muted ? 'Ouvir' : 'Sem som'; som.setAttribute('aria-pressed', !heroi.muted); if (!heroi.muted) { heroi.currentTime = 0; if (!heroi.src) heroi.src = heroi.dataset.src; heroi.play().catch(() => {}); } });

  const par = $$('.ad video'), adP = $('#adP'); let parou = calmo, adVe = false;
  const pares = () => { par.forEach((v) => { if (!adVe || parou) return v.pause(); if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }); $('path', adP).setAttribute('d', parou ? 'M8.500 5.500v13L18.500 12z' : 'M9 6v12M15 6v12'); adP.setAttribute('aria-label', parou ? 'Tocar os dois vídeos' : 'Pausar os dois vídeos'); };
  ver($('.ad-l'), (s) => { adVe = s; pares(); }); adP.addEventListener('click', () => { parou = !parou; pares(); }); pares();

  /* ---------- Edição na prática: gravação e tempos de verdade, em segundos.
     Trocou o vídeo? Troque DUR, CORTES, FRASES, CENAS e ONDA ---------- */
  const DUR = 22.7, CORTES = [[5.47, 9.15], [10.65, 13.98], [18.15, 20.5]], FICA = DUR - CORTES.reduce((a, [i, f]) => a + f - i, 0);
  const FRASES = `0.16 Combina|0.4 tanto > 0.66;0.68 com|0.86 o|0.92 linho, > 1.05;1.06 tanto|1.44 com|1.62 a|1.72 blusa. > 2.12;2.14 Nem|2.54 lembrava > 3.16;3.18 desse|3.54 relógio > 3.94;3.96 do|4.08 meu|4.12 guarda-roupa > 4.74;4.76 e|4.8 ele|4.92 me|5 recomendou. > 5.46;9.2 Pode|9.5 faltar|9.88 o|10.08 skincare. > 10.64;14.04 Protetor|14.44 solar > 14.64;14.66 que|14.8 não|14.92 pode|15.22 faltar > 15.56;15.58 nesse|15.76 Rio|15.92 de|16.02 Janeiro. > 16.6;16.72 Que|17 seca|17.14 rapidinho > 17.56;17.58 na|17.68 minha|17.8 pele. > 18.14;20.55 Tava|20.82 quase|21.06 esquecendo, > 21.68;21.7 não|21.75 pode|21.84 faltar > 22.08;22.1 o|22.2 perfume. > 22.68`
    .split(';').map((l) => { const [ps, f] = l.split(' > '), w = ps.split('|').map((x) => { const k = x.indexOf(' '); return [+x.slice(0, k), x.slice(k + 1)]; }); return { i: w[0][0], f: +f, w }; });
  const CENAS = [[.1, 2.12, 'Roupa'], [2.14, 5.46, 'Relógio'], [14, 18.15, 'Protetor solar'], [20.5, 22.7, 'Perfume']];
  const ONDA = '458683564237654146257989754748957967645546546663555544430000010000100100014389542342011111111100049965532113321154479547666534354533432432333221000013311100000110027794738575785247';
  /* nome, o que aparece no registro, começo na gravação, quanto dura na tela */
  const PASSOS = [['Vendo a gravação', '23 segundos, do jeito que saiu do celular', 0, 4.5], ['Achando os erros', '2 pausas, 1 fala repetida e 1 interrupção', 5.2, 5], ['Cortando', 'Ficaram 13 segundos, só com a fala boa', 3.6, 5], ['Legendando', 'Palavra por palavra, no tempo da fala', 0, 6.5], ['Animando', 'Cada desenho entra quando você fala dele', 0, 13.2]];
  const cortado = (t) => t - CORTES.reduce((a, [i, f]) => a + lim(t - i, 0, f - i), 0);
  const pedacos = [0, ...CORTES.flat(), DUR].slice(0, -1).map((i, k, a) => ({ i, f: a[k + 1] ?? DUR, c: k % 2 ? 'c' : '' }));
  $('.filme').innerHTML = pedacos.map(({ i, f, c }) => `<span class="${c}" style="--d:${f - i};background-size:${DUR / (f - i) * 100}% 100%;background-position:${i / (DUR - f + i) * 100}% 0"></span>`).join('');
  $('.onda').innerHTML = pedacos.map(({ i, f, c }) => `<span class="${c}" style="--d:${f - i}">${[...ONDA.slice(Math.round(i / DUR * 180), Math.round(f / DUR * 180))].map((n) => `<u style="height:${6 + n * 9}%"></u>`).join('')}</span>`).join('');
  const bloco = (i, f, t, k) => `<i style="--x:${cortado(i) / FICA * 100}%;--w:${(cortado(f) - cortado(i)) / FICA * 100}%;--i:${k}">${t}</i>`;
  /* na trilha entra a frase inteira, até o ponto; na tela, o pedaço curto */
  const falas = FRASES.reduce((a, l) => { const t = l.w.map((x) => x[1]).join(' '), u = a.at(-1); if (u && !/[.]$/.test(u.t)) { u.f = l.f; u.t += ' ' + t; } else a.push({ i: l.i, f: l.f, t }); return a; }, []);
  $('.leg').innerHTML = falas.map((l, k) => bloco(l.i, l.f, l.t, k)).join('');
  $('.ani').innerHTML = CENAS.map(([i, f, n], k) => bloco(i, f, n, k)).join('');
  const ed = $('.ed'), vB = $('#vBruto'), vP = $('#vPronto'), leg = $('#legenda'), agulha = $('.agulha i');
  let passo = 0, conta = 0, antes = 0, edVe = false, frase = -1;
  function entrar(n) {
    passo = n; conta = 0; frase = -1; leg.textContent = ''; ed.dataset.p = n;
    $('#edN').textContent = dois(n + 1); $('#edT').textContent = $('#elT').textContent = PASSOS[n][0];
    $('#edLog').innerHTML = PASSOS.slice(0, n + 1).map((p) => `<li>${p[1]}</li>`).join('');
    if (!edVe) return;
    const v = n === 4 ? vP : vB; (n === 4 ? vB : vP).pause(); if (!v.src) v.src = n === 4 ? 'midia/eu/pronto.mp4' : 'midia/eu/bruto.mp4';
    v.currentTime = PASSOS[n][2]; v.play().catch(() => {});
    if (n === 2 && !vP.src) { vP.preload = 'auto'; vP.src = 'midia/eu/pronto.mp4'; }
  }
  function quadro(agora) {
    if (!edVe) return; requestAnimationFrame(quadro);
    const v = passo === 4 ? vP : vB, d = Math.min(.1, (agora - antes) / 1000); antes = agora;
    if (v.readyState > 2) conta += d; /* o passo espera o vídeo carregar */
    if (conta >= PASSOS[passo][3]) return entrar((passo + 1) % 5);
    let t = v.currentTime;
    if (passo > 1 && passo < 4) { const c = CORTES.find(([i, f]) => t >= i - .02 && t < f - .05); if (c && !v.seeking) { v.currentTime = t = c[1]; } }
    const y = passo === 4 ? t : passo > 1 ? cortado(t) : t;
    agulha.style.left = lim(y / (passo > 1 ? FICA : DUR)) * 100 + '%'; $('#elH').textContent = '00:' + dois(y); $('#edB').style.transform = `scaleX(${conta / PASSOS[passo][3]})`;
    if (passo !== 3) return;
    const n = FRASES.findIndex((l) => t >= l.i && t < l.f);
    if (n !== frase) { frase = n; leg.innerHTML = n < 0 ? '' : FRASES[n].w.map(([, p]) => `<b>${p}</b>`).join(' '); }
    if (n >= 0) { const q = FRASES[n].w.findLastIndex(([i]) => t >= i); [...leg.children].forEach((b, i) => b.classList.toggle('on', i === q)); }
  }
  if (calmo) { entrar(4); } else { entrar(0); ver($('.ed-cel .quadro'), (s) => { if (s === edVe) return; edVe = s; if (!s) { vB.pause(); vP.pause(); return; } antes = performance.now(); entrar(passo); requestAnimationFrame(quadro); }); }

  /* ---------- O pedido: link, assunto, produção e aprovação ---------- */
  const pd = $('.pd'), vPd = $('#vPedido'), LINK = 'instagram.com/reel/…', TEMA = 'Meu aluguel vence amanhã e eu não tenho o dinheiro. Em 3D.';
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  let pdVe = false, pdRoda = false;
  const fase = (e, n, t, b) => { pd.dataset.e = e; $('#pdN').textContent = n; $('#pdT').textContent = $('#pdE').textContent = t; $('#pdB').style.transform = `scaleX(${b})`; };
  const digita = async (alvo, t) => { for (let i = 1; i <= t.length; i++) { alvo.textContent = t.slice(0, i); await espera(38); } };
  const fim = () => { $('#pdL').textContent = LINK; $('#pdA').textContent = TEMA; fase(4, 'OK', 'Vídeo pronto', 1); };
  async function pedir() {
    if (pdRoda) return; pdRoda = true;
    while (pdVe) {
      $('#pdL').textContent = $('#pdA').textContent = ''; vPd.pause(); fase(0, '--', 'Esperando o pedido', 0);
      await espera(600); await digita($('#pdL'), LINK); fase(1, '--', 'Esperando o pedido', 0); await espera(300); await digita($('#pdA'), TEMA); await espera(500);
      fase(2, '0%', 'Pedido recebido', 0); if (!vPd.src) { vPd.preload = 'auto'; vPd.src = vPd.dataset.src; } await espera(900);
      for (const [i, t] of ['Vendo a referência', 'Escrevendo o roteiro', 'Gravando a voz', 'Montando as cenas', 'Colocando a legenda'].entries()) { fase(3, `${(i + 1) * 20 - 10}%`, t, (i + .5) / 5); await espera(1150); }
      fim(); vPd.currentTime = 0; vPd.play().catch(() => {}); await espera(9000);
    }
    vPd.pause(); pdRoda = false;
  }
  if (calmo) fim(); else ver($('.pd-cel .quadro'), (s) => { pdVe = s; if (s) { if (pd.dataset.e === '4' && pdRoda) vPd.play().catch(() => {}); pedir(); } }, .25);

  /* ---------- Entrada suave de cada parte ---------- */
  const surge = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('vi'); surge.unobserve(x.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.sec>h2,.sec>.sub,.passos li,.bonus article,.cam article,.lista,.of,.foto').forEach((e) => { e.classList.add('r'); surge.observe(e); });
  /* Celular em economia de bateria só toca depois de um toque */
  addEventListener('pointerdown', () => { if (calmo) return; $$('.h-video video,.fila video').forEach((v) => { const r = v.getBoundingClientRect(); if (v.paused && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) tocar(v); }); if (edVe) (passo === 4 ? vP : vB).play().catch(() => {}); }, { passive: true });
})();
