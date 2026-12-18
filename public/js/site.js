(function () {
  var SERVICE_IDS = ['strategy', 'digital-optimization', 'digital-marketing'];
  var GFG_SLUG = {"home": "/", "services": "/services/", "strategy": "/understand/", "digital-optimization": "/plan/", "digital-marketing": "/grow/", "about": "/about/", "pricing": "/pricing/", "contact": "/contact/", "privacy": "/privacy/", "terms": "/terms/", "portfolio": "/portfolio/", "packages": "/packages/"};
  var GFG_ALIAS = { 'consumer-insights': 'strategy', 'marketing-strategy': 'strategy', 'website-optimization': 'digital-optimization', 'web-design': 'digital-optimization' };
  function gfgPath(id) { id = GFG_ALIAS[id] || id; return GFG_SLUG[id] || '/'; }
  GFG_SLUG.intro = '/introphoto/';
  (function () {
    var el = document.getElementById('pricing-list');
    if (!el) return;
    var show = function (k, focus) {
      el.querySelectorAll('[data-pr]').forEach(function (b) {
        var on = b.getAttribute('data-pr') === k;
        b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        document.getElementById('pr-panel-' + b.getAttribute('data-pr')).hidden = !on;
        if (on && focus) b.focus();
      });
    };
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-pr]'); if (b) show(b.getAttribute('data-pr')); });
    el.addEventListener('keydown', function (e) {
      var b = e.target.closest('[data-pr]'); if (!b || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      e.preventDefault(); show(b.getAttribute('data-pr') === 'once' ? 'monthly' : 'once', true);
    });
  })();

  // Question carousel
  (function () {
    var root = document.getElementById('qc');
    if (!root) return;
    var slides = Array.prototype.slice.call(root.querySelectorAll('.qc-slide'));
    var dotsEl = document.getElementById('qc-dots');
    var countEl = document.getElementById('qc-count');
    var live = document.getElementById('qc-slides');
    var tags = slides.map(function (s) { return s.querySelector('.tag').textContent; });
    var i = 0, timer = null, stopped = false;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    dotsEl.innerHTML = slides.map(function (_, n) {
      return '<button type="button" class="qc-dot" data-n="' + n + '" aria-label="Show ' + tags[n] + '"></button>';
    }).join('');
    var dots = dotsEl.querySelectorAll('.qc-dot');
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      countEl.textContent = (i + 1) + ' of ' + slides.length;
    }
    function start() { if (stopped || reduce || timer) return; timer = setInterval(function () { go(i + 1); }, 6000); }
    function pause() { clearInterval(timer); timer = null; }
    function userGo(n) { stopped = true; pause(); live.setAttribute('aria-live', 'polite'); go(n); }
    document.getElementById('qc-prev').addEventListener('click', function () { userGo(i - 1); });
    document.getElementById('qc-next').addEventListener('click', function () { userGo(i + 1); });
    dotsEl.addEventListener('click', function (e) { var d = e.target.closest('.qc-dot'); if (d) userGo(+d.getAttribute('data-n')); });
    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', pause);
    root.addEventListener('focusout', start);
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { userGo(i + 1); } else if (e.key === 'ArrowLeft') { userGo(i - 1); }
    });
    var x0 = null;
    live.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    live.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) userGo(dx < 0 ? i + 1 : i - 1);
    });
    window.gfgShowSlide = function (n) { userGo(n); };
    go(0); start();
  })();


  // Start-here picks: jump to the home contact form with the topic filled in
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.pick');
    if (!b) return;
    var sel = document.getElementById('home-topic');
    var msg = document.getElementById('home-msg');
    if (sel) sel.value = b.getAttribute('data-topic');
    if (msg && !msg.value.trim()) msg.value = b.getAttribute('data-msg');
    var target = document.getElementById('home-contact');
    var form = target.querySelector('form');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    form.classList.add('picked');
    setTimeout(function () { var n = document.getElementById('home-name'); if (n) n.focus({ preventScroll: true }); }, reduce ? 0 : 500);
    setTimeout(function () { form.classList.remove('picked'); }, 1800);
  });

  // Links from service pages to a carousel slide
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-slide]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    if (window.GFG_PAGE !== 'home') { location.href = '/#slide-' + a.getAttribute('data-slide'); return; }
    show('home', false);
    if (window.gfgShowSlide) window.gfgShowSlide(+a.getAttribute('data-slide'));
    var qc = document.getElementById('qc');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    qc.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }, true);

  // Example studies carousel
  (function () {
    var track = document.querySelector('.ex-track');
    if (!track) return;
    var wrap = track.closest('#examples');
    var prev = wrap.querySelector('[data-ex-dir="-1"]'), next = wrap.querySelector('[data-ex-dir="1"]');
    function step() { var c = track.querySelector('.ex-card'); return c ? c.getBoundingClientRect().width + 16 : track.clientWidth * 0.8; }
    function update() { var max = track.scrollWidth - track.clientWidth - 2; prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max; }
    wrap.addEventListener('click', function (e) { var b = e.target.closest('[data-ex-dir]'); if (b) track.scrollBy({ left: step() * +b.getAttribute('data-ex-dir') }); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    setTimeout(update, 50);
  })();

  // In-page jump links on service pages
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-scroll]');
    if (!a) return;
    e.preventDefault();
    var t = document.getElementById(a.getAttribute('data-scroll'));
    if (t) t.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });

  // Lightbox for example studies
  (function () {
    var lb = document.getElementById('lb'), img = document.getElementById('lb-img'), last = null;
    function close() { lb.hidden = true; img.removeAttribute('src'); if (last) last.focus(); }
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lb]');
      if (t) { last = t; img.src = t.getAttribute('data-lb'); img.alt = t.getAttribute('data-lb-alt') || ''; lb.hidden = false; document.getElementById('lb-close').focus(); return; }
      if (!lb.hidden && (e.target === lb || e.target.closest('#lb-close'))) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close(); });
  })();

  // Routing
  var views = Array.prototype.slice.call(document.querySelectorAll('[data-view]'));
  var ids = views.map(function (v) { return v.id; });
  var serviceIds = SERVICE_IDS;
  var navLinks = document.querySelectorAll('nav.main > a[data-go]');
  var nav = document.getElementById('main-nav');
  var menuBtn = document.getElementById('menu-btn');
  var cta = document.getElementById('cta-band');

  var ALIAS = { 'consumer-insights': 'strategy', 'marketing-strategy': 'strategy', 'website-optimization': 'digital-optimization', 'web-design': 'digital-optimization' };
  function show(id, scroll) {
    if (ALIAS[id]) id = ALIAS[id];
    if (ids.indexOf(id) === -1) id = 'home';
    views.forEach(function (v) { v.hidden = v.id !== id; });
    var navKey = serviceIds.indexOf(id) > -1 ? 'services' : id;
    navLinks.forEach(function (a) {
      if (a.getAttribute('data-go') === navKey) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    cta.hidden = (id === 'home' || id === 'contact');
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (scroll) window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (e) {
    var j = e.target.closest('[data-jump]');
    if (j) {
      if (window.GFG_PAGE !== 'home') return;
      e.preventDefault();
      show('home', false);
      var t = document.getElementById(j.getAttribute('data-jump'));
      if (t) t.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      return;
    }
    var a = e.target.closest('[data-go]');
    if (!a) return;
    var id = a.getAttribute('data-go');
    if ((ALIAS[id] || id) !== window.GFG_PAGE) return;
    e.preventDefault();
    show(id, true);
    var anc = a.getAttribute('data-anchor');
    if (anc) { var t = document.getElementById(anc); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 30); }
  });
  var h0 = location.hash.slice(1);
  if (h0 && h0 !== 'home' && window.GFG_PAGE === 'home' && GFG_SLUG[ALIAS[h0] || h0]) location.replace(gfgPath(h0) + location.search);
  show(window.GFG_PAGE, false);
  document.querySelectorAll('a[data-go]').forEach(function (a) {
    var anc = a.getAttribute('data-anchor');
    a.setAttribute('href', gfgPath(a.getAttribute('data-go')) + (anc ? '#' + anc : ''));
  });
  if (window.GFG_PAGE !== 'home') document.querySelectorAll('a[data-jump]').forEach(function (a) { a.setAttribute('href', '/#' + a.getAttribute('data-jump')); });
  var m0 = /^slide-(\d+)$/.exec(h0);
  if (m0 && window.gfgShowSlide) { window.gfgShowSlide(+m0[1]); setTimeout(function () { var q = document.getElementById('qc'); if (q) q.scrollIntoView({ block: 'center' }); }, 60); }
  else if (h0) setTimeout(function () { var t0 = document.getElementById(h0); if (t0) t0.scrollIntoView({ block: 'start' }); }, 60);


  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Copy buttons
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]');
    if (!btn) return;
    var el = document.getElementById(btn.getAttribute('data-copy'));
    var text = el.getAttribute('data-copy-value') || el.textContent.trim();
    function reset() { setTimeout(function () { btn.textContent = 'Copy'; }, 1500); }
    function fallback() {
      var r = document.createRange(); r.selectNodeContents(el);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = 'Selected'; reset();
    }
    try { navigator.clipboard.writeText(text).then(function () { btn.textContent = 'Copied'; reset(); }, fallback); }
    catch (err) { fallback(); }
  });

  // Forms: messages go to a Google Apps Script web app, which saves them to a
  // Google Sheet and emails jason@greatfoldgroup.com.
  var GFG_FORM_URL = 'https://script.google.com/macros/s/AKfycbxhez0U1k-nYSkt8p4gxcAGwDFC9nkx-QjkPmGhOuSWjOnx6B_hO8-4FraDyg-vMXLhWA/exec'; // Paste the Apps Script web app URL (ends in /exec) here
  var pageStart = Date.now();
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var errEl = form.querySelector('.err');
    var sentEl = form.querySelector('.sent');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var problems = [];
      if (!name) problems.push('your name');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problems.push('a valid email address');
      if (problems.length) {
        errEl.textContent = 'Please add ' + problems.join(' and ') + ' so we can reply.';
        errEl.hidden = false; sentEl.hidden = true; return;
      }
      errEl.hidden = true;
      // On the live site the form sends for real; in this preview it only confirms.
      var live = /greatfoldgroup\.com$|netlify\.app$|pages\.dev$/.test(location.hostname);
      if (!live || !GFG_FORM_URL) { sentEl.textContent = 'Preview only: this draft doesn’t send messages. On the live site, this form will deliver to your inbox.'; sentEl.hidden = false; return; }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending…';
      var data = new URLSearchParams(new FormData(form));
      data.set('elapsed', String(Date.now() - pageStart));
      // Google doesn't let the page read its reply, so a network error is the only failure we can see.
      fetch(GFG_FORM_URL, { method: 'POST', mode: 'no-cors', body: data })
        .then(function () {
          form.reset(); sentEl.hidden = false;
          window.dataLayer && window.dataLayer.push({ event: 'generate_lead', form_source: form.getAttribute('data-form') });
        })
        .catch(function () {
          errEl.innerHTML = 'Sorry, that didn’t go through. Please email <a href="mailto:jason@greatfoldgroup.com">jason@greatfoldgroup.com</a> or call (424) 253-5313.';
          errEl.hidden = false;
        })
        .then(function () { btn.disabled = false; btn.textContent = 'Send message'; });
    });
  });

  // Privacy choices on the privacy page
  (function () {
    var st = document.getElementById('choice-status'), b = document.getElementById('choice-btn');
    if (!st || !window.gfgPrivacy) return;
    var p = window.gfgPrivacy;
    if (p.gpc) { st.textContent = 'Your browser is sending a Global Privacy Control signal, so you’re already opted out on this browser.'; return; }
    st.textContent = p.optedOut ? 'You’re opted out of sale or sharing on this browser.' : 'You haven’t opted out on this browser.';
    b.textContent = p.optedOut ? 'Opt back in' : 'Opt out of sale or sharing';
    b.hidden = false;
    b.addEventListener('click', function () { p.set(!p.optedOut); });
  })();

  // "No customer gets lost" ring: a dot travels the loop as you scroll, lighting each step
  (function () {
    var ring = document.querySelector('.loop-ring');
    if (!ring || !window.requestAnimationFrame) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    var items = [ring.querySelector('.lr-u'), ring.querySelector('.lr-p'), ring.querySelector('.lr-g'), ring.querySelector('.lr-c')];
    var at = [0.02, 0.33, 0.67, 0.97];
    ring.classList.add('is-anim');
    var queued = false;
    function update() {
      queued = false;
      var r = ring.getBoundingClientRect(), vh = window.innerHeight || 800;
      // round ring: finish as its middle nears mid-screen; stacked list on phones: finish as its bottom clears the sticky call bar
      var stacked = window.innerWidth <= 860;
      var start = stacked ? vh * 0.95 : vh * 0.9, end = stacked ? vh * 0.82 - r.height : vh * 0.45 - r.height / 2;
      var p = (start - r.top) / (start - end);
      p = p < 0 ? 0 : p > 1 ? 1 : p;
      ring.style.setProperty('--p', p.toFixed(4));
      items.forEach(function (li, i) { if (li) li.classList.toggle('on', p >= at[i]); });
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();
  })();

  /*gfg-social*/
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-social]');
    if (a && window.dataLayer) window.dataLayer.push({ event: 'social_click', social_network: a.getAttribute('data-social'), link_url: a.href });
  });
  /*/gfg-social*/
  // Phone and email clicks, for conversion tracking in Tag Manager
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (a && window.dataLayer) window.dataLayer.push({ event: a.href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click' });
  });
})();
