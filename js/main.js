/* Shared behaviour for all Mobtika pages */
{
  const $ = s => document.querySelector(s);
  /* ---------- Navbar on scroll ---------- */
  // Two thresholds (hysteresis) so small scrolls around one point don't flip the state back and forth;
  // checks run once per frame; the first check is applied without a transition (e.g. reload mid-page).
  const nav = $('#nav');
  let ticking = false;
  const update = () => {
    ticking = false;
    const on = nav.classList.contains('scrolled');
    if (!on && scrollY > 40) nav.classList.add('scrolled');
    else if (on && scrollY < 10) nav.classList.remove('scrolled');
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, {passive:true});
  nav.classList.add('no-anim');
  update();
  requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove('no-anim')));

  /* Close mobile menu after picking a link */
  document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => {
    const m = $('#menu');
    if (m.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(m).hide();
  }));

  /* ---------- Count-up ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (n, el) => (el.dataset.sep ? n.toLocaleString('en-US') : n) + (el.dataset.suffix || '');
  const countUp = el => {
    const end = +el.dataset.count;
    if (reduce) { el.textContent = fmt(end, el); return; }
    const t0 = performance.now(), dur = 1600;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3;
      el.textContent = fmt(Math.round(end * e), el);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      el.querySelectorAll('[data-count]').forEach(countUp);
      el.querySelectorAll('.bar span').forEach(s => s.style.width = s.dataset.w + '%');
      io.unobserve(el);
    });
  }, {threshold:.15});
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
    io.observe(el);
  });
  document.querySelectorAll('.glass [data-count]').forEach(countUp);

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
}
