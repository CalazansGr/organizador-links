/* Cadastro que abre a lista dos repositórios, uma pergunta por vez. Quem guarda é a função "contatos", no Supabase calazans-links.
   Quem já se cadastrou neste aparelho não preenche de novo */
(() => {
  const ENVIO = 'https://zspjpcjrrzxxsfilvdbr.supabase.co/functions/v1/contatos', CHAVE = 'calazans-repos';
  /* Os que aparecem antes do cadastro. Use o "r" de repos.js */
  const AMOSTRA = ['browser-use/video-use', 'gosom/google-maps-scraper', 'debpalash/VoiceStudio', 'microsoft/markitdown'];
  const $ = (s) => document.querySelector(s), porta = $('#porta'), f = $('#entrar'), tudo = $('#tudo'), erro = $('#erro'), vai = $('#vai'), volta = $('#volta'), passos = [...f.querySelectorAll('[data-passo]')];
  const abrir = () => { porta.hidden = true; tudo.hidden = false; };
  try { if (localStorage.getItem(CHAVE)) return abrir(); } catch (e) { /* navegador sem memória: pede de novo */ }

  $('.quantos').textContent = REPOS.length;
  $('.amostra ul').innerHTML = AMOSTRA.map((r) => REPOS.find((x) => x.r === r)).filter(Boolean).map((x) => `<li><h3>${x.n}</h3><p>${x.d}</p></li>`).join('');

  let n = 0, falhas = 0;
  const campo = (i) => passos[i].querySelector('input'), texto = () => (n === passos.length - 1 ? `Abrir os ${REPOS.length} repositórios` : 'Continuar');
  const ruim = (c) => !c.value.trim() ? 'Preencha para continuar.' : c.name === 'telefone' ? c.value.replace(/\D/g, '').length < 10 && 'Coloque o número com o DDD.' : !c.checkValidity() && 'Confira o e-mail.';
  const mostrar = (i, foco = true) => {
    n = i; erro.textContent = '';
    passos.forEach((p, k) => { p.hidden = k !== n; });
    f.querySelectorAll('.anda i').forEach((b, k) => b.classList.toggle('feito', k <= n));
    $('#onde').textContent = `Pergunta ${n + 1} de ${passos.length}`; volta.hidden = !n; vai.textContent = texto();
    if (foco) campo(n).focus({ preventScroll: true });
  };
  volta.addEventListener('click', () => mostrar(n - 1));
  $('#quero').addEventListener('click', () => { f.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); campo(n).focus({ preventScroll: true }); });
  f.addEventListener('input', () => { erro.textContent = ''; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (vai.disabled) return;
    const m = ruim(campo(n)); if (m) { erro.textContent = m; campo(n).focus(); return; }
    if (n < passos.length - 1) return mostrar(n + 1);
    vai.disabled = volta.disabled = true; vai.textContent = 'Abrindo…';
    let r, z = {};
    try {
      r = await fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(f)), origem: 'repositorios' }) });
      if (!r.ok) z = await r.json().catch(() => ({}));
    } catch (x) { /* sem internet ou servidor fora */ }
    vai.disabled = volta.disabled = false; vai.textContent = texto();
    if (r && r.status === 422) { if (/e-mail/i.test(z.erro)) mostrar(1); erro.textContent = z.erro || 'Confira o que você escreveu.'; return; }
    /* Falha nossa não pode barrar a pessoa: na segunda vez, a lista abre assim mesmo */
    if (!(r && (r.ok || r.status === 429)) && ++falhas < 2) { erro.textContent = 'Não consegui enviar. Toque de novo.'; return; }
    if (r && r.ok) try { localStorage.setItem(CHAVE, '1'); } catch (x) { /* segue sem lembrar */ }
    abrir(); scrollTo(0, 0); tudo.focus({ preventScroll: true });
  });
  mostrar(0, matchMedia('(min-width:900px) and (pointer:fine)').matches);
})();
