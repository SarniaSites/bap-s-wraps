/* Bap’s & Wraps: menu, hero entrance, header, reveals, world-food tabs, lightbox, hours, form. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hero entrance */
  const hero = $('.hero');
  if (hero) requestAnimationFrame(() => hero.classList.add('is-in'));

  /* Header shadow + sticky call bar */
  const head = $('.site-head'), bar = $('[data-callbar]');
  const onScroll = () => {
    const y = scrollY;
    head && head.classList.toggle('is-scrolled', y > 12);
    bar && bar.classList.toggle('show', y > 420);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Active nav link */
  const links = $$('.nav a.navlink');
  if ('IntersectionObserver' in window && links.length) {
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { links.forEach(a => a.removeAttribute('aria-current')); map.get(e.target.id)?.setAttribute('aria-current', 'true'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
  }

  /* Scroll reveals */
  const revealEls = $$('.rv, .curtain, .divider');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));
  } else revealEls.forEach(el => el.classList.add('is-in'));

  /* Pause the slow ring when it is off screen */
  const ticks = $('.ticks');
  if (ticks && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { ticks.style.animationPlayState = e.isIntersecting ? 'running' : 'paused'; }).observe(ticks);
  }

  /* Mobile menu */
  const menu = $('#menu'), openBtn = $('[data-menu-open]'), closeBtn = $('[data-menu-close]');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  };
  openBtn?.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  $$('#menu nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* World food tabs */
  const tabs = $$('[role="tab"]');
  const select = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      panel.hidden = !on; panel.classList.remove('show');
      if (on) { void panel.offsetWidth; panel.classList.add('show'); }
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  // replay the first shelf when it scrolls into view
  const firstPanel = $('.panel.show');
  if (firstPanel && 'IntersectionObserver' in window && !reduce) {
    firstPanel.classList.remove('show');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { firstPanel.classList.add('show'); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(firstPanel);
  }

  /* Lightbox */
  const lb = $('[data-lightbox]');
  if (lb) {
    const items = $$('.gal button'), img = $('[data-lb-img]'), cap = $('[data-lb-cap]');
    let idx = 0, last = null;
    const show = i => {
      idx = (i + items.length) % items.length;
      const b = items[idx];
      img.src = b.dataset.full; img.alt = b.dataset.cap; cap.textContent = b.dataset.cap;
    };
    const open = i => { last = document.activeElement; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('[data-lb-close]').focus(); };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; last?.focus(); };
    items.forEach((b, i) => b.addEventListener('click', () => open(i)));
    $('[data-lb-close]').addEventListener('click', close);
    $('[data-lb-prev]').addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null;
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (lb.classList.contains('open')) close(); else if (menu?.classList.contains('open')) setMenu(false); }
      if (!lb.classList.contains('open')) return;
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }

  /* Hours: today's row, open now, top bar */
  const list = $('#hours');
  if (list) {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    const day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
    const now = (+get('hour') % 24) * 60 + +get('minute');
    const mins = s => { const [h, m] = s.split(':'); return +h * 60 + +m; };
    const fmt = s => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return m ? `${h}.${String(m).padStart(2, '0')}${ap}` : `${h}${ap}`; };
    const row = $(`[data-day="${day}"]`, list);
    row?.setAttribute('aria-current', 'date');
    const hotUntil = day === 0 ? '13:00' : '14:00';
    let msg;
    if (row && now >= mins(row.dataset.open) && now < mins(row.dataset.close)) {
      msg = `Open now until ${fmt(row.dataset.close)}.` + (now < mins(hotUntil) ? ` Hot food until ${fmt(hotUntil)}.` : '');
    } else if (row && now < mins(row.dataset.open)) {
      msg = `Opens today at ${fmt(row.dataset.open)}. Hot food until ${fmt(hotUntil)}.`;
    } else {
      const next = $(`[data-day="${(day + 1) % 7}"]`, list);
      msg = `Closed now. Open tomorrow from ${fmt(next.dataset.open)}.`;
    }
    const out = $('[data-open-now]'); if (out) { out.textContent = msg; out.hidden = false; }
    const heroLine = $('[data-open-line]'); if (heroLine) heroLine.textContent = msg;
  }

  /* Form: inline validation + sending state */
  const form = $('[data-form]');
  if (form) {
    const name = $('#f-name'), phone = $('#f-phone'), email = $('#f-email'), msg = $('#f-msg');
    const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const check = () => {
      const bad = [];
      const mark = (el, wrong) => { el.closest('.field').classList.toggle('invalid', wrong); el.setAttribute('aria-invalid', String(wrong)); if (wrong) bad.push(el); };
      mark(name, !name.value.trim());
      const e = email.value.trim(), p = phone.value.trim();
      mark(email, !!e && !emailOk(e));
      mark(phone, !p && !e);
      mark(msg, !msg.value.trim());
      return bad;
    };
    [name, phone, email, msg].forEach(el => el.addEventListener('blur', () => { if (el.closest('.field').classList.contains('invalid')) check(); }));
    form.addEventListener('submit', e => {
      const bad = check();
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      const btn = $('[data-submit]'); btn.disabled = true; btn.textContent = 'Sending…';
    });
  }
})();
