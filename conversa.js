/* Página inicial: o que entra de fora da tela e a conversa. Quem guarda e manda os e-mails são as funções do Supabase calazans-links */
(() => {
  const $ = (s) => document.querySelector(s), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- Entra ao rolar para baixo; ao voltar para cima, sai e pode entrar de novo ---------- */
  const olho = new IntersectionObserver((l) => l.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('veio');
    else if (e.boundingClientRect.top > innerHeight) e.target.classList.remove('veio');
  }), { rootMargin: '0px 0px -7% 0px' });
  document.querySelectorAll('[data-vem]').forEach((e) => olho.observe(e));
  /* No fim da página nada pode ficar escondido na faixa de baixo */
  addEventListener('scroll', () => { if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) document.querySelectorAll('[data-vem]').forEach((e) => e.classList.add('veio')); }, { passive: true });

  /* ---------- As perguntas. Mude os textos aqui ----------
     falas: o que eu digo. botoes: [valor, texto]. Sem botoes, a pessoa escreve. {nome} vira o primeiro nome */
  const FUNCAO = 'https://zspjpcjrrzxxsfilvdbr.supabase.co/functions/v1/', ZAP = 'https://wa.me/5521976352321';
  const EMAIL = { campo: 'email', tipo: 'email', max: 200, dica: 'voce@email.com' };
  const PROJETO = {
    site: 'Boa. Me conte sobre o site ou sistema: para que serve e quem vai usar?',
    automacao: 'Boa. Me conte do seu negócio: o que você faz hoje na mão e queria que a IA fizesse?',
    acompanhamento: 'Boa. Me conte em que ponto você está e o que quer conseguir fazer com IA.',
    instalar: 'Certo. O que você quer instalar e onde travou?',
    outro: 'Certo. Me conte o que você tem em mente.'
  };
  const ROTEIROS = {
    mentoria: {
      envio: 'mentoria', capa: true, /* capa: a tela "Pronto para começarmos?" */
      passos: [
        { campo: 'comeco', falas: ['Olá! Responda algumas perguntas rápidas e eu vou te dizer como posso ajudar o seu negócio.'], botoes: [['sim', 'Bora começar 😊']] },
        { campo: 'nome', falas: ['Qual é o seu nome?'], max: 120, dica: 'Seu nome', auto: 'name' },
        { campo: 'precisa', falas: ['Prazer, {nome}! O que você precisa?'], botoes: [['site', 'Site ou sistema'], ['automacao', 'Automação com IA'], ['acompanhamento', 'Acompanhamento comigo'], ['instalar', 'Ajuda para instalar algo'], ['outro', 'Outra coisa']] },
        { campo: 'projeto', falas: (r) => [PROJETO[r.precisa]], max: 3000, dica: 'Escreva do seu jeito' },
        { campo: 'resultado', falas: ['Qual o resultado que você espera obter?'], max: 1500, dica: 'Escreva do seu jeito' },
        { campo: 'investimento', falas: ['Quanto você pensa em investir?'], botoes: [['ate-1', 'Até R$ 1 mil'], ['1-3', 'R$ 1 a 3 mil'], ['3-7', 'R$ 3 a 7 mil'], ['7-15', 'R$ 7 a 15 mil'], ['15-25', 'R$ 15 a 25 mil'], ['nao-sei', 'Ainda não sei']] },
        { campo: 'telefone', falas: ['Estamos acabando, {nome}. Qual é o seu WhatsApp, com DDD?'], tipo: 'tel', max: 30, dica: '(21) 90000-0000', auto: 'tel' },
        { ...EMAIL, falas: ['E o seu e-mail? Mando uma confirmação para lá.', 'Uso os seus dados só para responder sobre o seu projeto.'] },
        { campo: 'novidades', falas: ['Última: quer receber novidades minhas por e-mail?'], botoes: [['sim', 'Quero'], ['nao', 'Agora não']] }
      ],
      fim: ['Recebi tudo, {nome}!', 'Vou ler com calma e te chamo no WhatsApp ou no e-mail.']
    },
    carta: {
      envio: 'mensagem',
      passos: [
        { campo: 'nome', falas: ['Oi! O que você escrever aqui chega no meu e-mail.', 'Qual é o seu nome?'], max: 120, dica: 'Seu nome', auto: 'name' },
        { campo: 'mensagem', falas: ['Prazer, {nome}! Pode escrever a sua mensagem.'], max: 4000, dica: 'Sua mensagem' },
        { ...EMAIL, falas: ['Qual é o seu e-mail? Respondo por lá.'] }
      ],
      fim: ['Mensagem enviada, {nome}!', 'Vou responder no seu e-mail.']
    }
  };

  /* ---------- A conversa ---------- */
  const janela = $('#conversa'), falas = $('#falas'), form = $('#escreve'), campo = $('#resposta'), manda = $('#escreve>button'), erro = $('#escreve .erro');
  const guardadas = {}; let c; /* c: conversa aberta agora. Fechar não apaga: ao abrir de novo, continua */
  const espera = (ms) => new Promise((ok) => setTimeout(ok, calmo ? 0 : ms));
  const desce = () => { falas.scrollTo({ top: falas.scrollHeight, behavior: calmo ? 'auto' : 'smooth' }); };
  const cria = (tag, classe, texto) => { const e = document.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; };
  const poe = (v, e) => { v.tela.append(e); if (v === c) { falas.append(e); desce(); } return e; };
  const tira = (v, ...x) => { x.forEach((e) => e?.remove()); v.nos = v.nos.filter((e) => !x.includes(e)); };
  const com = (v, t) => t.replaceAll('{nome}', (v.r.nome || '').split(' ')[0]);
  const digita = (v, p) => {
    if (v !== c) return;
    const pode = !!p && !p.botoes;
    campo.disabled = manda.disabled = !pode; erro.textContent = '';
    campo.placeholder = pode ? p.dica : p ? 'Escolha uma opção' : '';
    campo.value = pode ? v.rascunho || '' : '';
    if (pode) { campo.maxLength = p.max; campo.inputMode = p.tipo || 'text'; campo.autocomplete = p.auto || p.tipo || 'off'; campo.autocapitalize = p.tipo ? 'none' : 'sentences'; campo.focus({ preventScroll: true }); }
    cresce();
  };
  const cresce = () => { campo.style.height = 'auto'; campo.style.height = `${Math.min(campo.scrollHeight, 150)}px`; };
  const diz = async (v, textos) => {
    for (const t of textos) {
      const pontos = poe(v, cria('div', 'fala pontos')); pontos.setAttribute('aria-hidden', 'true'); pontos.append(cria('i'), cria('i'), cria('i'));
      await espera(450 + Math.min(t.length * 9, 650));
      tira(v, pontos); poe(v, cria('p', 'fala', com(v, t)));
    }
  };
  const opcoes = (v, lista) => { const d = cria('div', 'botoes'); lista.forEach(([t, faz]) => { const b = cria(typeof faz === 'string' ? 'a' : 'button', '', t); if (typeof faz === 'string') b.href = faz; else { b.type = 'button'; b.onclick = faz; } d.append(b); }); return poe(v, d); };
  const escolhas = (v, lista) => { const d = opcoes(v, lista); d.classList.add('lista'); d.prepend(cria('p', '', 'Escolha uma opção 👇')); return d; };

  const pergunta = async (v) => {
    const p = v.rot.passos[v.n];
    digita(v, null);
    v.marcas[v.n] = v.nos.length;
    await diz(v, typeof p.falas === 'function' ? p.falas(v.r) : p.falas);
    v.vez = true;
    if (v.n && v.rot.passos[v.n - 1].campo !== 'comeco') { const b = cria('button', 'corrige', 'Corrigir a resposta anterior'); b.type = 'button'; b.onclick = () => volta(v); v.corrige = poe(v, b); }
    if (p.botoes) { v.lista = escolhas(v, p.botoes.map(([valor, t]) => [t, () => responde(v, valor, t)])); if (v === c && janela.open) falas.focus({ preventScroll: true }); }
    digita(v, p); if (v === c) desce();
  };
  const responde = (v, valor, texto) => {
    if (!v.vez) return;
    v.vez = false; v.rascunho = ''; tira(v, v.corrige, v.lista); v.corrige = v.lista = null;
    v.r[v.rot.passos[v.n].campo] = valor; poe(v, cria('p', 'fala eu', texto)); v.n++;
    v.n < v.rot.passos.length ? pergunta(v) : envia(v);
  };
  /* Volta uma pergunta e deixa o que ela tinha escrito pronto para arrumar */
  const volta = (v) => {
    if (!v.vez) return;
    v.vez = false; v.n--;
    v.nos.splice(v.marcas[v.n]).forEach((n) => n.remove());
    const p = v.rot.passos[v.n]; v.rascunho = p.botoes ? '' : v.r[p.campo]; pergunta(v);
  };
  const post = (f, d) => fetch(FUNCAO + f, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
  const envia = async (v) => {
    digita(v, null);
    const d = { ...v.r, site: $('#site').value }; delete d.comeco; if ('novidades' in d) d.novidades = d.novidades === 'sim';
    const marca = v.nos.length, pontos = poe(v, cria('div', 'fala pontos')); pontos.append(cria('i'), cria('i'), cria('i'));
    let falha = '';
    try {
      const r = await post(v.rot.envio, d);
      if (!r.ok) falha = (await r.json().catch(() => ({}))).erro || 'Não consegui enviar.';
    } catch { falha = 'Não consegui enviar.'; }
    tira(v, pontos);
    if (!falha) {
      if (d.novidades) post('contatos', { nome: d.nome, email: d.email, telefone: d.telefone, origem: 'mentoria' }).then((r) => { if (r.ok) localStorage.setItem('calazans-repos', '1'); }).catch(() => {}); /* já deixou o contato: os repositórios abrem direto */
      await diz(v, v.rot.fim); v.fim = true; opcoes(v, [['Voltar para a página', () => janela.close()]]); return;
    }
    await diz(v, [`${falha} O que você escreveu continua aqui.`]); v.vez = true;
    opcoes(v, [
      ['Tentar de novo', () => { if (!v.vez) return; v.vez = false; v.nos.splice(marca).forEach((n) => n.remove()); envia(v); }],
      ['Corrigir', () => { if (!v.vez) return; v.nos.splice(marca).forEach((n) => n.remove()); volta(v); }],
      ['Chamar no WhatsApp', ZAP]
    ]);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!c?.vez || campo.disabled) return;
    const p = c.rot.passos[c.n]; let t = campo.value.replace(/\r\n/g, '\n').trim();
    if (p.max <= 200) t = t.replace(/\s+/g, ' ');
    const x = !t ? 'Escreva a sua resposta.' : p.tipo === 'email' && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(t) ? 'Confira o e-mail.' : p.tipo === 'tel' && t.replace(/\D/g, '').length < 10 ? 'Coloque o número com o DDD.' : '';
    if (x) { erro.textContent = x; campo.focus(); desce(); return; }
    responde(c, t, t);
  });
  campo.addEventListener('input', () => { erro.textContent = ''; if (c) c.rascunho = campo.value; cresce(); });
  campo.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });

  const capa = (v) => {
    const d = cria('div', 'capa'), f = cria('img'), b = cria('button', '', 'Iniciar conversa');
    f.src = 'midia/calazans.webp?v=2'; f.alt = ''; b.type = 'button'; v.capa = true;
    b.onclick = () => { v.capa = false; tira(v, d); janela.classList.remove('na-capa'); pergunta(v); };
    d.append(f, cria('h3', '', 'Pronto para começarmos?'), cria('p', '', 'É um bate-papo rápido e natural.'), b); poe(v, d); b.focus({ preventScroll: true });
  };
  const abre = (qual) => {
    let v = guardadas[qual]; const nova = !v || !!v.fim; /* sempre true ou false: com undefined, o toggle abaixo inverteria a cada abertura e sumiria com o campo de escrever */
    if (nova) v = guardadas[qual] = { rot: ROTEIROS[qual], n: 0, r: {}, nos: [], marcas: [], tela: { append: (e) => v.nos.push(e) } };
    c = v; falas.replaceChildren(...v.nos); janela.classList.toggle('na-capa', !!v.capa || (nova && !!v.rot.capa));
    if (!janela.open) janela.showModal();
    if (nova && v.rot.capa) capa(v); else if (nova) pergunta(v); else if (v.capa) return; else { digita(v, v.vez ? v.rot.passos[v.n] || null : null); falas.scrollTop = falas.scrollHeight; }
  };
  document.querySelectorAll('[data-conversa]').forEach((b) => b.addEventListener('click', () => abre(b.dataset.conversa)));
  $('#fecha').addEventListener('click', () => janela.close());
  janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });
  /* calazans.pro/#mentoria já abre a conversa */
  const pelaBarra = () => { if (location.hash === '#mentoria') { history.replaceState(null, '', location.pathname); abre('mentoria'); } };
  addEventListener('hashchange', pelaBarra); pelaBarra();

  /* Com o teclado do celular aberto, a conversa ocupa só o pedaço que sobra */
  const vv = window.visualViewport;
  if (vv) { const mede = () => { janela.style.setProperty('--alt', `${vv.height}px`); janela.style.setProperty('--topo', `${vv.offsetTop}px`); if (janela.open) falas.scrollTop = falas.scrollHeight; }; vv.addEventListener('resize', mede); vv.addEventListener('scroll', mede); mede(); }
})();
