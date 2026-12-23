// Progressive enhancement: content stays visible if this file fails.
document.addEventListener('DOMContentLoaded', () => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window)) return;
  if (!reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main section:not(.hero,.page) :is(h2,.pillars li,.road li,.topic,.flow li,.chain li,.cats>div)').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); io.observe(el); }
    });
  }
  const v = document.querySelector('.show video'), b = document.querySelector('.vctl');
  if (!v) return;
  let loaded = false, userPaused = reduce || !!navigator.connection?.saveData, visible = false;
  const sync = () => {
    if (visible && !userPaused) {
      if (!loaded) { v.querySelectorAll('source').forEach(s => s.src = s.dataset.src); v.load(); loaded = true; }
      v.play().catch(() => {});
    } else v.pause();
    b.textContent = userPaused ? 'Play demo' : 'Pause demo';
  };
  b.hidden = false;
  b.addEventListener('click', () => { userPaused = !userPaused; sync(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(v);
});
