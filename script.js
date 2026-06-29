// Theme toggle: cycles through dark -> light -> focus
(function(){
  const btn = document.getElementById('themeToggle');
  const body = document.body;
  const themes = ['dark','light','focus'];
  let idx = themes.indexOf(body.getAttribute('data-theme') || 'dark');

  btn.addEventListener('click', () => {
    idx = (idx + 1) % themes.length;
    body.setAttribute('data-theme', themes[idx]);
    btn.setAttribute('aria-label', `Switch theme (${themes[idx]})`);
  });

  // Simple keyboard shortcut: "/" focuses the search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      const q = document.getElementById('q');
      if (q) { q.focus(); e.preventDefault(); }
    }
  });
})();