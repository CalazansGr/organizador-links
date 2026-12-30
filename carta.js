/* "Me mande um e-mail": quem envia é a função "mensagem", no Supabase calazans-links */
(() => {
  const f = document.getElementById('carta'), erro = f.querySelector('.erro'), vai = document.getElementById('vai');
  f.addEventListener('input', () => { erro.textContent = ''; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (vai.disabled) return;
    for (const c of f.querySelectorAll('[required]')) if (!c.value.trim() || !c.checkValidity()) { erro.textContent = c.value.trim() ? 'Confira o e-mail.' : 'Preencha este campo para enviar.'; c.focus(); return; }
    vai.disabled = true; vai.textContent = 'Mandando…';
    try {
      const r = await fetch('https://zspjpcjrrzxxsfilvdbr.supabase.co/functions/v1/mensagem', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erro);
      f.hidden = true; const p = document.querySelector('.foi'); p.hidden = false; p.focus();
    } catch (z) {
      erro.textContent = (z.message && !/fetch|network|load/i.test(z.message) && z.message !== 'undefined' ? z.message : 'Não consegui mandar.') + ' O que você escreveu continua aqui. Tente de novo ou me chame no WhatsApp.';
    } finally { vai.disabled = false; vai.textContent = 'Mandar e-mail'; }
  });
})();
