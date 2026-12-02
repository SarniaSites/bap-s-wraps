/* =====================================================================
   Bap’s & Wraps — small vanilla JS
   header · menu · live open/hot-food status · world route explorer ·
   lightbox · hero parallax · form validation
   ===================================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- hero entrance (once) ---------- */
  requestAnimationFrame(function () { document.documentElement.classList.add('is-loaded'); });

  /* ---------- header shrink + mobile bar + active nav ---------- */
  var hdr = $('#hdr'), mbar = $('#mbar');
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 30);
    if (mbar) mbar.classList.toggle('is-on', y > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var links = $$('nav[aria-label="Main"] .navlink');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['deli', 'shop', 'izzy', 'photos', 'visit'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- mobile menu ---------- */
  var menuBtn = $('#menuBtn'), menu = $('#menu');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    if (open) menu.hidden = false; else menu.hidden = true;
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  /* ---------- live status (Guernsey time) ----------
     Mon–Sat 7:00–17:30, hot food to 14:00, deli to 15:00
     Sun 8:00–13:00, hot food to 13:00 */
  function guernseyNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: days[o.weekday], mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
    } catch (e) { var d = new Date(); return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() }; }
  }
  function sched(day) {
    return day === 0 ? { open: 480, close: 780, hot: 780, deli: 780 } : { open: 420, close: 1050, hot: 840, deli: 900 };
  }
  function fmt(m) {
    var h = Math.floor(m / 60), mm = m % 60, s = (h % 12 || 12) + (mm ? '.' + String(mm).padStart(2, '0') : '');
    return s + (h < 12 ? 'am' : 'pm');
  }
  function updateStatus() {
    var n = guernseyNow(), s = sched(n.day), text, note, hot = false, open = false;
    if (n.mins >= s.open && n.mins < s.close) {
      open = true;
      if (n.mins < s.hot) { hot = true; text = 'Open now · hot food until ' + fmt(s.hot); }
      else if (n.mins < s.deli) { text = 'Open now · deli until ' + fmt(s.deli); }
      else { text = 'Open now · until ' + fmt(s.close); }
    } else {
      var tomorrow = (n.day + 1) % 7, opensAt = n.mins < s.open ? fmt(s.open) + ' today' : fmt(sched(tomorrow).open) + ' tomorrow';
      text = 'Closed now · opens ' + opensAt;
    }
    $('#statusText').textContent = text;
    $('#statusDot').style.background = open ? '#3f7a3a' : '#9a7216';
    $$('.hot-flag, #hotPhoto').forEach(function (el) { el.classList.toggle('is-hot', hot); });

    /* day bar: 7am → 5.30pm scale (Sunday shown on the same scale) */
    var start = 420, end = 1050, span = end - start, pct = function (m) { return Math.max(0, Math.min(100, (m - start) / span * 100)); };
    var dh = $('#dbHot'), dd = $('#dbDeli'), dsh = $('#dbShop'), nd = $('#dbNeedle');
    if (dh) {
      dh.style.left = pct(s.open) + '%'; dh.style.width = (pct(s.hot) - pct(s.open)) + '%';
      dd.style.left = pct(s.hot) + '%'; dd.style.width = (pct(s.deli) - pct(s.hot)) + '%';
      dd.style.display = s.deli > s.hot ? '' : 'none';
      dsh.style.left = pct(s.deli) + '%'; dsh.style.width = (pct(s.close) - pct(s.deli)) + '%';
      dsh.style.display = s.close > s.deli ? '' : 'none';
      if (n.mins >= start && n.mins <= end) { nd.hidden = false; nd.style.left = pct(n.mins) + '%'; } else nd.hidden = true;
    }
    $$('#hours tr').forEach(function (tr) {
      var today = tr.getAttribute('data-days').split(',').indexOf(String(n.day)) > -1;
      tr.classList.toggle('bg-brass-light', today);
      var th = tr.querySelector('th');
      if (today && !th.querySelector('.today')) th.insertAdjacentHTML('beforeend', ' <span class="today font-hand text-accent">(today)</span>');
    });
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- world route explorer ---------- */
  var tabs = $$('[role="tab"]'), bag = $('#bag'), route = $('#route');
  function moveBag(tab) {
    if (!bag || !route) return;
    var r = route.getBoundingClientRect(), d = tab.querySelector('.dot').getBoundingClientRect();
    bag.style.transform = 'translateX(' + (d.left - r.left + d.width / 2 - 18) + 'px)';
  }
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (on) { p.hidden = false; p.classList.remove('panel'); void p.offsetWidth; p.classList.add('panel'); } else p.hidden = true;
    });
    moveBag(tab);
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, j = null;
      if (k === 'ArrowRight') j = (i + 1) % tabs.length;
      if (k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (k === 'Home') j = 0; if (k === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); select(tabs[j], true); }
    });
  });
  function placeBag() { var cur = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]; if (cur) { bag.style.transition = 'none'; moveBag(cur); void bag.offsetWidth; bag.style.transition = ''; } }
  window.addEventListener('resize', placeBag);
  window.addEventListener('load', placeBag);
  placeBag();

  /* ---------- lightbox ---------- */
  var gal = $$('.gal'), lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), idx = 0, lastFocus = null;
  function show(i) {
    idx = (i + gal.length) % gal.length;
    var b = gal[idx];
    lbImg.style.opacity = '0';
    lbImg.onload = function () { lbImg.style.opacity = '1'; };
    lbImg.src = b.getAttribute('data-full');
    lbImg.alt = b.querySelector('img').alt;
    lbCap.textContent = b.getAttribute('data-cap');
  }
  function openLb(i) { lastFocus = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  gal.forEach(function (b, i) { b.addEventListener('click', function () { openLb(i); }); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { show(idx - 1); });
  $('#lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'Tab') { var f = $$('button', lb), first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1)); sx = null; });

  /* ---------- hero parallax (fine pointers only) ---------- */
  if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var layers = $$('[data-parallax]'), hero = $('#top'), raf = null, mx = 0, my = 0;
    hero.addEventListener('pointermove', function (e) {
      mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        layers.forEach(function (l) { var k = parseFloat(l.getAttribute('data-parallax')); l.style.translate = (mx * k) + 'px ' + (my * k) + 'px'; });
        raf = null;
      });
    });
  }

  /* ---------- form ---------- */
  var form = $('#quote');
  if (form) {
    var name = $('#f-name'), phone = $('#f-phone'), email = $('#f-email'), msg = $('#f-msg');
    function setErr(el, bad) { el.setAttribute('aria-invalid', bad ? 'true' : 'false'); var p = el.parentNode.querySelector('.err'); if (p) p.classList.toggle('hidden', !bad); }
    function check() {
      var ok = true, emailOk = !email.value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value);
      setErr(name, !name.value.trim()); ok = ok && !!name.value.trim();
      var reach = phone.value.trim() || email.value.trim();
      setErr(phone, !reach); ok = ok && !!reach;
      setErr(email, !emailOk); ok = ok && emailOk;
      setErr(msg, !msg.value.trim()); ok = ok && !!msg.value.trim();
      return ok;
    }
    [name, phone, email, msg].forEach(function (el) { el.addEventListener('blur', function () { if (el.value) check(); }); });
    form.addEventListener('submit', function (e) {
      if (!check()) { e.preventDefault(); var bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return; }
      form.querySelector('button[type="submit"]').classList.add('sending');
    });
  }
})();
