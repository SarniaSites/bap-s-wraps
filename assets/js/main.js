/* Bap’s & Wraps: menu, header, hero entrance, reveals, hours, shelf tabs, lightbox, map, form */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Hero entrance */
  const hero = $('.hero');
  requestAnimationFrame(() => requestAnimationFrame(() => hero && hero.classList.add('is-in')));

  /* Header + sticky call bar */
  const head = $('.site-head'), bar = $('.callbar');
  const onScroll = () => {
    const y = scrollY;
    head.classList.toggle('is-solid', y > 40);
    bar && bar.classList.toggle('is-on', y > 360);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Active nav link */
  const links = $$('.nav-a');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['deli', 'shop', 'izzy', 'photos', 'find'].forEach(id => { const s = document.getElementById(id); s && secObs.observe(s); });

  /* Mobile menu */
  const menu = $('#menu'), openBtn = $('#menu-open'), closeBtn = $('#menu-close');
  const setMenu = open => {
    menu.classList.toggle('is-open', open); openBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus({ preventScroll: true });
  };
  openBtn && openBtn.addEventListener('click', () => setMenu(true));
  closeBtn && closeBtn.addEventListener('click', () => setMenu(false));
  $$('#menu nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* Reveals */
  const rv = $$('.rv, .draw, .curtain, svg:has(.path-draw)');
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(el => el.classList.add('is-seen'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(el => io.observe(el));
  }

  /* Opening hours: highlight today, live status */
  const list = $('#hours');
  if (list) {
    const tz = list.dataset.tz || 'Europe/London';
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    const get = t => (parts.find(p => p.type === t) || {}).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const mins = (+get('hour') % 24) * 60 + +get('minute');
    const toM = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
    const nice = s => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + (m ? '.' + String(m).padStart(2, '0') : '') + ap; };
    const row = list.querySelector(`[data-day="${day}"]`);
    if (row) {
      row.setAttribute('aria-current', 'true');
      const o = toM(row.dataset.open), c = toM(row.dataset.close);
      const hotEnd = day === 0 ? 13 * 60 : 14 * 60;
      let msg;
      if (mins >= o && mins < c) {
        msg = mins < hotEnd ? `Open now until ${nice(row.dataset.close)}. Hot food until ${day === 0 ? '1pm' : '2pm'}.`
          : `Open now until ${nice(row.dataset.close)}.` + (day !== 0 && mins < 15 * 60 ? ' The deli is open until 3pm.' : '');
      } else if (mins < o) msg = `Closed now. Opens today at ${nice(row.dataset.open)}.`;
      else { const next = list.querySelector(`[data-day="${(day + 1) % 7}"]`); msg = `Closed now. Opens tomorrow at ${nice(next.dataset.open)}.`; }
      const out = $('[data-open-now]'); if (out) { out.textContent = msg; out.hidden = false; }
      const st = $('[data-status]'); if (st) st.textContent = msg;
    }
  }

  /* Shelf tabs */
  const tabs = $$('[role="tab"]');
  const select = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute('aria-controls')); p.hidden = !on;
      if (on) $$('.item', p).forEach(i => { i.style.animation = 'none'; i.offsetHeight; i.style.animation = ''; });
    });
    if (focus) tab.focus(); updateShelfBtns();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const k = e.key; let n = null;
      if (k === 'ArrowRight') n = tabs[(i + 1) % tabs.length]; if (k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (k === 'Home') n = tabs[0]; if (k === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });
  const activeShelf = () => $('[role="tabpanel"]:not([hidden]) .shelf');
  const prev = $('[data-shelf-prev]'), next = $('[data-shelf-next]');
  function updateShelfBtns() {
    const s = activeShelf(); if (!s || !prev) return;
    prev.disabled = s.scrollLeft < 8; next.disabled = s.scrollLeft + s.clientWidth >= s.scrollWidth - 8;
  }
  const step = d => { const s = activeShelf(); s.scrollBy({ left: d * s.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' }); };
  prev && prev.addEventListener('click', () => step(-1));
  next && next.addEventListener('click', () => step(1));
  $$('.shelf').forEach(s => {
    s.addEventListener('scroll', updateShelfBtns, { passive: true });
    let down = false, sx = 0, sl = 0, moved = false;
    s.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = s.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; s.classList.add('is-drag'); } s.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; s.classList.remove('is-drag'); });
  });
  addEventListener('resize', updateShelfBtns); updateShelfBtns();

  /* Lightbox */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  const shots = $$('[data-gallery] button'); let cur = 0, lastFocus = null;
  const show = i => {
    cur = (i + shots.length) % shots.length; const b = shots[cur], im = $('img', b);
    lbImg.src = b.dataset.full; lbImg.alt = im.alt; lbCap.textContent = $('figcaption', b).textContent + `  (${cur + 1} of ${shots.length})`;
  };
  const openLb = i => { lastFocus = document.activeElement; show(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('#lb-close').focus(); };
  const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
  shots.forEach((b, i) => b.addEventListener('click', () => openLb(i)));
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => show(cur - 1));
  $('#lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target.classList.contains('lb-stage')) closeLb(); });
  let tx = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); tx = null; });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (lb.classList.contains('is-open')) closeLb(); else if (menu.classList.contains('is-open')) setMenu(false); }
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'Tab') { const f = $$('button', lb); const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });

  /* Map: loads when it comes near the screen, or on tap */
  const box = $('#map');
  const loadMap = () => {
    if (!box || box.dataset.loaded) return; box.dataset.loaded = '1';
    const f = document.createElement('iframe');
    f.src = box.dataset.src; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.title = 'Map showing Bap’s & Wraps at Grandes Rocques, Guernsey';
    box.appendChild(f);
  };
  $('#load-map') && $('#load-map').addEventListener('click', loadMap);
  if (box && 'IntersectionObserver' in window) {
    const mo = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { loadMap(); mo.disconnect(); } }, { rootMargin: '300px 0px' });
    mo.observe(box);
  }

  /* Form */
  const form = $('#enquiry');
  if (form) {
    const fld = id => $('#' + id).closest('.field');
    const check = () => {
      let ok = true;
      const name = $('#f-name'), phone = $('#f-phone'), email = $('#f-email'), msg = $('#f-msg');
      const bad = (id, cond) => { fld(id).classList.toggle('is-bad', cond); if (cond) ok = false; };
      bad('f-name', !name.value.trim());
      bad('f-email', email.value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
      bad('f-phone', !phone.value.trim() && !email.value.trim());
      bad('f-msg', !msg.value.trim());
      return ok;
    };
    $$('input, textarea', form).forEach(i => i.addEventListener('blur', () => { if (form.dataset.tried) check(); }));
    form.addEventListener('submit', e => {
      form.dataset.tried = '1';
      if (!check()) { e.preventDefault(); const f = $('.is-bad input, .is-bad textarea', form); f && f.focus(); return; }
      const b = $('[data-submit]', form); b.disabled = true; b.style.opacity = '.75'; $('span', b).textContent = 'Sending…';
    });
  }
  $$('[data-year]').forEach(s => s.textContent = new Date().getFullYear());
})();
