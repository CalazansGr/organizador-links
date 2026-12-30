/* Formulário da mentoria: uma pergunta por vez. Quem guarda e manda os e-mails é a função "mentoria", no Supabase calazans-links */
(() => {
  const ENVIO = 'https://zspjpcjrrzxxsfilvdbr.supabase.co/functions/v1/mentoria';
  const $ = (s) => document.querySelector(s), f = $('#f'), passos = [...f.querySelectorAll('[data-passo]')], erro = f.querySelector('.erro'), volta = $('#volta'), vai = $('#vai');
  let n = 0, enviando = false;
  const falta = () => {
    for (const c of passos[n].querySelectorAll('[required]')) {
      if (c.type === 'radio' ? f.elements[c.name].value : c.value.trim() && c.checkValidity()) { if (c.name !== 'telefone' || c.value.replace(/\D/g, '').length >= 10) continue; }
      return [c, c.type === 'radio' ? 'Escolha uma opção.' : c.name === 'email' && c.value ? 'Confira o e-mail.' : c.name === 'telefone' && c.value ? 'Coloque o número com o DDD.' : 'Preencha este campo para continuar.'];
    }
  };
  const mostrar = (i, foco = true) => {
    n = i; erro.textContent = '';
    passos.forEach((p, k) => { p.hidden = k !== n; });
    volta.hidden = !n; vai.textContent = n === passos.length - 1 ? 'Enviar' : 'Continuar';
    f.querySelector('.anda i').style.width = `${((n + 1) / passos.length) * 100}%`;
    if (foco) { scrollTo(0, 0); const c = passos[n].querySelector('input:checked, textarea, input'); c && c.focus({ preventScroll: true }); }
  };
  volta.addEventListener('click', () => mostrar(n - 1));
  f.addEventListener('input', () => { erro.textContent = ''; });
  /* Tocou numa opção, já vai para a próxima. Quem usa o teclado confirma no botão */
  f.addEventListener('click', (e) => { if (e.detail && e.target.matches('input[type=radio]')) { const i = n; setTimeout(() => n === i && mostrar(i + 1), 220); } });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (enviando) return;
    const x = falta();
    if (x) { erro.textContent = x[1]; x[0].focus(); return; }
    if (n < passos.length - 1) return mostrar(n + 1);
    enviando = true; vai.disabled = volta.disabled = true; vai.textContent = 'Enviando…';
    try {
      const d = Object.fromEntries(new FormData(f)); d.novidades = !!d.novidades;
      const r = await fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erro);
      if (d.novidades) fetch(ENVIO.replace(/mentoria$/, 'contatos'), { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: d.nome, email: d.email, telefone: d.telefone, origem: 'mentoria' }) }).catch(() => {});
      f.hidden = true; const p = document.querySelector('.pronto'); p.hidden = false; scrollTo(0, 0); p.focus();
    } catch (z) {
      erro.textContent = (z.message && !/fetch/i.test(z.message) && z.message !== 'undefined' ? z.message : 'Não consegui enviar.') + ' O que você escreveu continua aqui. Tente de novo ou me chame no WhatsApp.';
    } finally { enviando = false; vai.disabled = volta.disabled = false; vai.textContent = 'Enviar'; }
  });
  mostrar(0, false);
})();
