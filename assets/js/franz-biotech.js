// F4 enhancement for the biotechnology / research partial.
// Vanilla JS, bio- namespaced. The sections and native <details> work without it.
(() => {
  'use strict';

  // Reveal the progressive-enhancement control only when this script runs.
  document.documentElement.classList.add('bio-js');

  const toggle = document.querySelector('[data-bio-expand-all]');
  const details = Array.prototype.slice.call(document.querySelectorAll('.bio-tech'));
  if (!toggle || details.length === 0) return;

  const label = toggle.querySelector('[data-bio-expand-label]');

  const allOpen = () => details.every((panel) => panel.open);

  const sync = () => {
    const open = allOpen();
    toggle.setAttribute('aria-pressed', String(open));
    if (label) {
      label.textContent = open ? 'Collapse technical details' : 'Expand technical details';
    }
  };

  sync();

  toggle.addEventListener('click', () => {
    const open = !allOpen();
    details.forEach((panel) => {
      panel.open = open;
    });
    sync();
  });

  details.forEach((panel) => panel.addEventListener('toggle', sync));
})();
