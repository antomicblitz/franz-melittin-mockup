// No analytics, cookies, payment or network calls. Navigation and native details work offline.
(() => { const menu = document.querySelector('.menu'); const nav = document.getElementById('navlinks'); if (!menu || !nav) return; const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }; menu.addEventListener('click', () => { const opened = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(opened)); }); nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close)); document.addEventListener('keydown', e => { if(e.key === 'Escape') { close(); menu.focus(); } }); })();

// Story clips play only when motion is welcome. Reduced-motion visitors keep the poster frame.
(() => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[data-story-loop]').forEach(video => {
    if (reduce) { video.pause(); return; }
    const play = () => { const request = video.play(); if (request && request.catch) request.catch(() => {}); };
    if (video.readyState >= 2) play(); else video.addEventListener('loadeddata', play, { once: true });
  });
})();
