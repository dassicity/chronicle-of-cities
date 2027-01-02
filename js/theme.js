/* The Day / Night button (any element with data-theme-button). It is labelled with the theme it switches to.
   Night is the default and the device setting is not followed; the choice is kept in localStorage.
   A line in each page's <head> applies it before the first paint. */
(() => {
  const root = document.documentElement, buttons = [...document.querySelectorAll('[data-theme-button]')];
  const label = () => { const to = root.dataset.theme === 'day' ? 'Night' : 'Day'; for (const b of buttons) { b.textContent = to; b.setAttribute('aria-label', `${to} theme`); } };
  for (const b of buttons) b.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'day' ? 'night' : 'day';
    try { localStorage.setItem('coc-theme', root.dataset.theme); } catch (e) {}
    label();
  });
  label();
})();
