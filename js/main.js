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

  /* ---------- Copy-email buttons (any element with data-copy) ---------- */
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const label = btn.innerHTML;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.innerHTML = '<i class="bi bi-check2 me-1"></i> Copied';
    } catch {
      btn.innerHTML = '<i class="bi bi-x me-1"></i> Copy blocked';
    }
    setTimeout(() => btn.innerHTML = label, 1800);
  });

  /* ---------- Legal pages: highlight the current section in the index ---------- */
  const toc = document.querySelectorAll('.legal-toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    const byId = new Map([...toc].map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        toc.forEach(a => a.classList.remove('is-active'));
        const link = byId.get(e.target.id);
        if (!link) return;
        link.classList.add('is-active');
        /* keep the current item visible inside the scrolling index */
        const box = link.closest('ol');
        if (box.scrollHeight > box.clientHeight) {
          const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop, bottom = top + link.offsetHeight;
          if (top < box.scrollTop + 40) box.scrollTo({top: top - 40, behavior: 'smooth'});
          else if (bottom > box.scrollTop + box.clientHeight - 40) box.scrollTo({top: bottom - box.clientHeight + 40, behavior: 'smooth'});
        }
      });
    }, {rootMargin: '-90px 0px -70% 0px'});
    document.querySelectorAll('.legal h2[id]').forEach(h => io.observe(h));
  }

  /* ---------- Light / dark theme switch ---------- */
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const root = document.documentElement;
    const sync = () => {
      const light = root.getAttribute('data-bs-theme') === 'light';
      const label = light ? 'Switch to dark theme' : 'Switch to light theme';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    };
    sync();
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-bs-theme', next);
      try { localStorage.setItem('mobtika-theme', next); } catch (e) {}
      sync();
    });
  }
}
