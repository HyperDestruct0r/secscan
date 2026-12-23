// Progressive enhancement only: every page works without this file.
(() => {
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('DOMContentLoaded', () => {
    const byId = id => document.getElementById(id);
    const year = byId('year');
    if (year) year.textContent = new Date().getFullYear();

    const nav = byId('nav'), menu = byId('menu');
    if (nav && menu) {
      const setMenu = open => {
        nav.classList.toggle('open', open);
        menu.setAttribute('aria-expanded', String(open));
      };
      menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
      nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
      addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
      });
      matchMedia('(min-width: 921px)').addEventListener('change', () => setMenu(false));
    }

    const drops = document.querySelectorAll('nav details');
    const shut = keep => drops.forEach(d => { if (d !== keep) d.open = false; });
    addEventListener('click', e => shut(e.target.closest('nav details')));
    addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });

    const q = byId('q');
    if (q) {
      q.parentElement.hidden = false;
      const items = q.closest('section').querySelectorAll('.cats > div');
      q.addEventListener('input', () => {
        items.forEach(i => { i.hidden = !i.textContent.toLowerCase().includes(q.value.trim().toLowerCase()); });
        byId('none').hidden = [...items].some(i => !i.hidden);
      });
    }

    const word = byId('word'), pause = byId('pause');
    if (!word || !pause || reduce.matches) return;
    const words = ['Vulnerability Analysis', 'Code Security', 'Threat Detection', 'Security Insights', 'Remediation Guidance'];
    let i = 0, paused = false;
    pause.hidden = false;
    pause.addEventListener('click', () => {
      paused = !paused;
      pause.textContent = paused ? 'Resume rotation' : 'Pause rotation';
      pause.setAttribute('aria-pressed', String(paused));
    });
    setInterval(() => {
      if (paused || document.hidden || reduce.matches) return;
      word.classList.add('out');
      setTimeout(() => {
        word.textContent = words[i = (i + 1) % words.length];
        word.classList.replace('out', 'in');
        void word.offsetWidth;
        word.classList.remove('in');
      }, 560);
    }, 3800);
  });
})();
