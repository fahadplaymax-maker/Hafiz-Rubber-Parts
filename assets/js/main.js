/* ==========================================================================
   HAFIZ RUBBER PARTS — interactions
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state ---------- */
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var mobileNav = document.getElementById('mobileNav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      mobileNav.classList.toggle('is-open', !open);
    });

    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        mobileNav.classList.remove('is-open');
      }
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el, i) {
      el.style.setProperty('--d', Math.min(i % 4, 3) * 70 + 'ms');
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Product filter ---------- */
  var filters = document.querySelectorAll('.filter');
  var products = document.querySelectorAll('#prodGrid .prod');
  var countEl = document.getElementById('prodCount');

  if (filters.length && products.length) {
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.dataset.filter;

        filters.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        var shown = 0;
        products.forEach(function (card) {
          var match = cat === 'all' || card.dataset.cat === cat;
          card.hidden = !match;
          if (match) shown++;
        });

        if (countEl) countEl.textContent = String(shown);
      });
    });
  }

  /* ---------- Size finder → WhatsApp enquiry ---------- */
  var form = document.getElementById('sizeForm');
  var result = document.getElementById('sizeResult');
  var WHATSAPP = '923000000000';

  var related = {
    'Oil seal': ['Oil Seals (LYO / SBT)', 'Hydraulic Seals'],
    'Hydraulic seal': ['Hydraulic Seals — UN, ID, OD, DHS, KMEF', 'Compact Set Seals'],
    'O-ring': ['NBR / Silicone / Viton O-Rings', 'Rubber &amp; Silicone Cord'],
    'Gasket / moulded': ['Silicone P &amp; U Gaskets', 'Rubber &amp; PTFE Diaphragm'],
    'Not sure': ['Oil Seals', 'Hydraulic Seals', 'O-Rings']
  };

  if (form && result) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var idEl = document.getElementById('idMm');
      var odEl = document.getElementById('odMm');
      var thEl = document.getElementById('thMm');
      var qtyEl = document.getElementById('qty');
      var typeEl = document.getElementById('partType');

      var id = (idEl.value || '').trim();
      var od = (odEl.value || '').trim();
      var th = (thEl.value || '').trim();
      var qty = (qtyEl.value || '').trim();
      var type = typeEl.value;

      if (!id) {
        idEl.focus();
        idEl.style.borderColor = '#E4193A';
        result.className = 'finder__result is-live';
        result.innerHTML = 'Please enter at least the <b>inner diameter</b> — that is the one number we cannot guess.';
        return;
      }
      idEl.style.borderColor = '';

      var size = [id, od, th].filter(Boolean).join(' × ') + ' mm';
      var msg = 'Hello Hafiz Rubber Parts, I would like to confirm availability and price.\n\n'
        + 'Part: ' + type + '\n'
        + 'Size: ' + size + '\n'
        + (qty ? 'Quantity: ' + qty + '\n' : '')
        + '\nPlease confirm stock, brand and lead time.';

      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
      var list = (related[type] || []).map(function (r) { return '<li>' + r + '</li>'; }).join('');

      result.className = 'finder__result is-live';
      result.innerHTML =
        '<p>Enquiry ready: <b>' + size + '</b>' + (qty ? ' · Qty ' + qty : '') + ' · ' + type + '</p>'
        + '<p style="margin-top:.55rem"><a href="' + url + '" target="_blank" rel="noopener">Send it on WhatsApp &rarr;</a></p>'
        + (list ? '<ul>' + list + '</ul>' : '');
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
