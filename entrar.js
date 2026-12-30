/* Cadastro que abre a lista dos repositórios. Quem guarda é a função "contatos", no Supabase calazans-links.
   Quem já se cadastrou neste aparelho não preenche de novo */
(() => {
  const ENVIO = 'https://zspjpcjrrzxxsfilvdbr.supabase.co/functions/v1/contatos', CHAVE = 'calazans-repos';
  const f = document.getElementById('entrar'), tudo = document.getElementById('tudo'), erro = f.querySelector('.erro'), vai = document.getElementById('vai');
  const abrir = () => { f.hidden = true; tudo.hidden = false; };
  try { if (localStorage.getItem(CHAVE)) return abrir(); } catch (e) { /* navegador sem memória: pede de novo */ }
  const ruim = (c) => !c.value.trim() ? 'Preencha este campo para continuar.' : c.name === 'telefone' ? c.value.replace(/\D/g, '').length < 10 && 'Coloque o número com o DDD.' : !c.checkValidity() && 'Confira o e-mail.';
  f.addEventListener('input', () => { erro.textContent = ''; });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (vai.disabled) return;
    for (const c of f.querySelectorAll('[required]')) { const m = ruim(c); if (m) { erro.textContent = m; c.focus(); return; } }
    vai.disabled = true; vai.textContent = 'Abrindo…';
    try {
      const r = await fetch(ENVIO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(f)), origem: 'repositorios' }) });
      if (!r.ok && r.status !== 429) throw new Error((await r.json().catch(() => ({}))).erro);
      if (r.ok) try { localStorage.setItem(CHAVE, '1'); } catch (z) { /* segue sem lembrar */ }
      abrir(); scrollTo(0, 0); tudo.focus({ preventScroll: true });
    } catch (z) {
      erro.textContent = z.message && !/fetch|network|load/i.test(z.message) && z.message !== 'undefined' ? z.message : 'Não consegui enviar. Confira a internet e tente de novo.';
    } finally { vai.disabled = false; vai.textContent = 'Ver os repositórios'; }
  });
})();
