(function () {
  var KEY = 'skills-agentic-workflows-that-read-the-room:theme';
  function preferred() {
    try {
      var saved = window.localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) { /* storage unavailable, fall through */ }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.textContent = theme === 'dark' ? 'Light theme' : 'Dark theme';
    }
  }
  apply(preferred());
  document.addEventListener('DOMContentLoaded', function () {
    apply(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { window.localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
      apply(next);
    });
  });
})();
