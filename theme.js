(() => {
  const storageKey = 'botcraft-site-theme';
  const root = document.documentElement;
  let theme = 'dark';
  try {
    if (localStorage.getItem(storageKey) === 'light') theme = 'light';
  } catch {
    // The theme switch still works for this page when storage is unavailable.
  }
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    function updateToggle() {
      toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    }

    toggle.hidden = false;
    updateToggle();
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateToggle();
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Preserve the current page's choice.
      }
    });
  });
})();
