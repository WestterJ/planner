'use strict';
/* v2.2.0 — estrutura da base comum: ícones, tema claro/escuro, menu no celular e barra inferior.
   Não mexe na lógica: só reflete o estado que os outros arquivos já controlam. */
(function () {
  const root = document.documentElement;

  /* Ícones da base em todo [data-icon], inclusive nos desenhados depois */
  const fill = () => document.querySelectorAll('[data-icon]:empty').forEach(el => { el.innerHTML = CoreIcons.icon(el.dataset.icon); });
  fill();
  new MutationObserver(fill).observe(document.body, { childList: true, subtree: true });

  /* Tema: claro, escuro ou automático (mesma chave da base comum) */
  const isDark = () => { const t = root.getAttribute('data-theme'); return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
  const paint = () => { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', isDark() ? '#001f3d' : '#003a70'); };
  paint();
  $('#theme-toggle').onclick = () => { const next = isDark() ? 'light' : 'dark'; root.setAttribute('data-theme', next); try { localStorage.setItem('core.theme', next); } catch (e) {} paint(); };

  /* Menu lateral como gaveta no celular */
  const closeSide = () => document.body.classList.remove('side-open');
  $('#menu-btn').onclick = () => document.body.classList.toggle('side-open');
  $('#side-backdrop').onclick = closeSide;
  document.querySelectorAll('#tabs .tab').forEach(b => b.addEventListener('click', closeSide));

  /* Botão + da barra inferior = "Cadastrar" do Início */
  $('#bn-add').onclick = () => $('#add-item').click();

  /* A barra inferior segue as permissões que o app aplica aos botões principais */
  const mirror = () => {
    $('#bn-import').classList.toggle('hidden', $('#tab-import').classList.contains('hidden'));
    $('#bn-add').classList.toggle('hidden', $('#add-item').classList.contains('hidden'));
  };
  mirror();
  const watch = new MutationObserver(mirror);
  ['#tab-import', '#add-item'].forEach(s => watch.observe($(s), { attributes: true, attributeFilter: ['class'] }));
})();
