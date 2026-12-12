/* ============================================================
   Adjustly — shared site config + helpers (loaded on every page).
   Exposes window.ADJUSTLY so nav/IA, brand assets, CTA, license,
   and the lead-form handler live in ONE place.
   ============================================================ */
/* ---- Lead credit: special links like /cullen or ?ref=cullen ----
   Runs immediately on every page. Stores up to 5 link visits (code + time + landing path, nothing personal)
   in this browser for 180 days. The backend gives credit to the FIRST active code; no code = Website - Direct.
   ?ref_check=1 shows what this browser is credited to. ?ref_reset=1 clears it (test site only). */
window.ADJUSTLY_REF = (function () {
  var KEY = 'adj_ref_v1', DAYS = 180, MAX = 5, CODE_RE = /^[a-z0-9][a-z0-9-]{1,39}$/;
  var isTest = /\.github\.io$/.test(location.hostname) || location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  function readCookie() {
    var m = document.cookie.match(/(?:^|;\s*)adj_ref_v1=([^;]*)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function parse(raw) { try { var v = JSON.parse(raw || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function fresh(list) {
    var now = Date.now();
    return list.filter(function (v) {
      var t = Date.parse(v && v.t);
      return v && CODE_RE.test(String(v.c || '')) && !isNaN(t) && now - t < DAYS * 86400000;
    }).slice(0, MAX);
  }
  function read() {
    var raw = '';
    try { raw = localStorage.getItem(KEY) || ''; } catch (e) {}
    if (!raw) { try { raw = sessionStorage.getItem(KEY) || ''; } catch (e) {} }
    if (!raw) raw = readCookie();
    return fresh(parse(raw));
  }
  function write(list) {
    var raw = JSON.stringify(list);
    try { localStorage.setItem(KEY, raw); } catch (e) {}
    try { sessionStorage.setItem(KEY, raw); } catch (e) {}
    try {
      var first = list.length ? Date.parse(list[0].t) : Date.now();
      var left = Math.max(0, Math.floor((first + DAYS * 86400000 - Date.now()) / 1000));
      document.cookie = KEY + '=' + encodeURIComponent(raw) + '; max-age=' + left + '; path=/; SameSite=Lax' +
        (location.protocol === 'https:' ? '; Secure' : '');
    } catch (e) {}
  }
  function clear() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    try { document.cookie = KEY + '=; max-age=0; path=/'; } catch (e) {}
  }
  function strip(names) {
    try {
      var u = new URL(location.href);
      names.forEach(function (n) { u.searchParams.delete(n); });
      history.replaceState(history.state, '', u.pathname + (u.search ? u.search : '') + u.hash);
    } catch (e) {}
  }

  // Capture (synchronously, before the page renders).
  try {
    var qs = new URLSearchParams(location.search);
    var onLeadPage = /lead-intake(\.html)?$/.test(location.pathname); // advocate's own page: never store
    if (qs.get('ref_reset') === '1') {
      if (isTest) clear();
      strip(['ref_reset', 'ref']); // never store a new code on the same visit as a reset
    } else if (!onLeadPage) {
      var code = String(qs.get('ref') || '').trim().toLowerCase();
      if (code && CODE_RE.test(code)) {
        var list = read();
        if (!list.some(function (v) { return v.c === code; }) && list.length < MAX) {
          list.push({ c: code, t: new Date().toISOString(), p: location.pathname });
          write(list);
        }
        strip(['ref']);
      }
    }
  } catch (e) {}

  // ?ref_check=1 : small banner showing this browser's credit (for testing).
  try {
    if (new URLSearchParams(location.search).get('ref_check') === '1') {
      document.addEventListener('DOMContentLoaded', function () {
        var l = read(), b = document.createElement('div');
        var fmt = function (ms) { return new Date(ms).toLocaleDateString(); };
        b.textContent = l.length
          ? 'Link credit in this browser: "' + l[0].c + '" since ' + fmt(Date.parse(l[0].t)) + ' (until ' +
            fmt(Date.parse(l[0].t) + DAYS * 86400000) + ')' + (l.length > 1 ? ' — later links: ' + l.slice(1).map(function (v) { return v.c; }).join(', ') : '')
          : 'No link credit in this browser — forms here count as Website - Direct.';
        b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;background:#0B2545;color:#fff;padding:10px 14px;border-radius:8px;font:14px/1.4 Arial,sans-serif;max-width:92vw;box-shadow:0 4px 16px rgba(0,0,0,.25)';
        document.body.appendChild(b);
      });
    }
  } catch (e) {}

  return { visits: read, clear: clear };
})();

/* ---- Spam trap: add a hidden "website" field to every lead form that doesn't already have one.
   Real people never see or fill it; bots that fill every field are silently ignored by the backend. ---- */
(function () {
  function addTrap(form) {
    if (!form || form.querySelector('[name="website"]')) return;
    var wrap = document.createElement('div');
    wrap.className = 'adj-hp';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText = 'position:absolute!important;left:-10000px;width:1px;height:1px;overflow:hidden';
    var input = document.createElement('input');
    input.type = 'text'; input.name = 'website'; input.tabIndex = -1; input.autocomplete = 'off';
    wrap.appendChild(input);
    form.appendChild(wrap);
  }
  function scan() { Array.prototype.forEach.call(document.querySelectorAll('form.adj-leadform'), addTrap); }
  try {
    document.addEventListener('DOMContentLoaded', function () {
      scan();
      if (window.MutationObserver) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    });
  } catch (e) {}
})();

// ---- UI depth layer (2026-12-12): shared depth/motion stylesheet, scroll reveal, card light, sticky offset ----
(function () {
  try {
    var d = document, root = d.documentElement;
    if (!d.querySelector('link[data-ud]')) {
      // Parser-inserted while the page is loading, so it blocks first paint (no layout jump) and still lands after
      // the component CSS the bundle injected. Falls back to appending when the document is already parsed.
      if (d.readyState === 'loading') d.write('<link rel="stylesheet" href="./ui-depth.css?v=6" data-ud>');
      if (!d.querySelector('link[data-ud]')) {
        var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = './ui-depth.css?v=6'; l.setAttribute('data-ud', '');
        d.head.appendChild(l);
      }
    }
    var mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
    var IO = window.IntersectionObserver;
    var motion = !!IO && !mm('(prefers-reduced-motion: reduce)');
    if (motion) root.classList.add('ud-motion');

    var REVEAL = ['.section .shead', '.section .grid > *', '.section .steps > *', '.section .split > *', '.section .ways > *', '.section .callfirst > *',
      '.section .services-grid > *', '.section .articles > *', '.section .discstack > *', '.section .checklist', '.section .prose',
      '.section .pills', '.section .adj-faq', '.section .mapgrid', '.section .calc', '.ctaband__inner > *', '.section .leadcta > *'].join(',');
    var CARDS = '.adj-scard,.adj-acard,.adj-spec,.way,.pcard,.audcard,.advcard,.freecard,.rescard,.statetile,.five__item';
    var revealIO = motion ? new IO(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); revealIO.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 }) : null;
    function reveal(el) {
      if (el.classList.contains('ud-in')) return;
      el.classList.add('ud-going'); el.classList.add('ud-in');
      var ms = 900 + (parseInt(el.style.getPropertyValue('--ud-d'), 10) || 0);
      setTimeout(function () { el.classList.remove('ud-going'); }, ms);
    }
    var planeIO = IO ? new IO(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('ud-paused', !e.isIntersecting); });
    }) : null;

    function scan() {
      if (revealIO) {
        var vh = window.innerHeight || 800, n = 0;
        // anything already scrolled past (fast scroll, anchor jump) is shown at once
        Array.prototype.forEach.call(d.querySelectorAll('.ud-rv:not(.ud-in)'), function (el) {
          if (el.getBoundingClientRect().top < vh) reveal(el);
        });
        Array.prototype.forEach.call(d.querySelectorAll(REVEAL), function (el) {
          if (el.__ud) return; el.__ud = 1;
          if (el.closest('.phero, .hero, .lhero, .adj-header, .adj-footer, form')) return;
          if (el.parentElement && el.parentElement.closest('.ud-rv')) return; // one level of reveal only
          if (el.getBoundingClientRect().top < vh * 0.94) return; // never hide what is already on screen
          var sib = 0, p = el.previousElementSibling;
          while (p && sib < 4) { if (p.classList.contains('ud-rv')) sib++; else break; p = p.previousElementSibling; }
          el.style.setProperty('--ud-d', (sib % 4) * 80 + 'ms');
          el.classList.add('ud-rv'); revealIO.observe(el); n++;
        });
      }
      if (planeIO) Array.prototype.forEach.call(d.querySelectorAll('.phero, .hero, .lhero, .section, .ctaband'), function (el) {
        if (el.__udp) return; el.__udp = 1; planeIO.observe(el);
      });
      Array.prototype.forEach.call(d.querySelectorAll('.shead__num:not([aria-hidden])'), function (n) { n.setAttribute('aria-hidden', 'true'); });
      stick();
    }
    var lastStick = '';
    function stick() {
      var h = d.querySelector('.adj-header'); if (!h) return;
      var v = Math.round(h.getBoundingClientRect().height) + 'px';
      if (v !== lastStick) { lastStick = v; root.style.setProperty('--ud-stick', v); }
    }
    var sq = false;
    function catchUp() { // reveal anything an instant jump scrolled past (scroll restore, scrollbar drag, slow device)
      var vh = window.innerHeight || 800;
      Array.prototype.forEach.call(d.querySelectorAll('.ud-rv:not(.ud-in)'), function (el) {
        if (el.getBoundingClientRect().top < vh) reveal(el);
      });
    }
    var st = 0;
    window.addEventListener('scroll', function () {
      if (!sq) { sq = true; requestAnimationFrame(function () { sq = false; stick(); }); }
      clearTimeout(st); st = setTimeout(catchUp, 140);
    }, { passive: true });
    var queued = false;
    function queue() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; scan(); }); }
    d.addEventListener('DOMContentLoaded', function () {
      queue();
      if (window.MutationObserver) new MutationObserver(queue).observe(d.body, { childList: true, subtree: true });
    });
    window.addEventListener('resize', queue, { passive: true });
    window.addEventListener('beforeprint', function () {
      Array.prototype.forEach.call(d.querySelectorAll('.ud-rv'), function (el) { el.classList.add('ud-in'); el.classList.remove('ud-going'); });
    });

    // Soft light that follows the pointer across cards (mouse/trackpad only)
    if (mm('(hover: hover) and (pointer: fine)')) {
      var raf = 0, last = null;
      d.addEventListener('pointermove', function (e) {
        last = e; if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0; var t = last.target, c = t && t.closest ? t.closest(CARDS) : null; if (!c) return;
          var r = c.getBoundingClientRect();
          c.style.setProperty('--ud-mx', (last.clientX - r.left).toFixed(0) + 'px');
          c.style.setProperty('--ud-my', (last.clientY - r.top).toFixed(0) + 'px');
        });
      }, { passive: true });
    }
  } catch (e) {}
})();

window.ADJUSTLY = (function () {
  // Commercial theme: set html[data-audience] before first paint (header component keeps it in step).
  try {
    var pg = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var aud = pg === 'commercial.html' ? 'commercial' : pg === 'residential.html' ? 'residential' : localStorage.getItem('adj_audience_v1');
    if (aud === 'commercial' || aud === 'residential') document.documentElement.setAttribute('data-audience', aud);
  } catch (e) {}

  var L = './assets/logo/';

  // ---- Information architecture (CLAUDE.md §5), header v2 (2026-12-12). ----
  // Top bar keeps 4 menus. The logo goes home. "Who We Serve" is the Residential / Commercial switch
  // in the navy bar above. About / FAQ / Contact live in the footer and the mobile menu (SECONDARY_NAV).
  // children[].audience = 'residential' | 'commercial' puts that item first (tagged "For you") for that visitor.
  var NAV = [
    { label: 'Free Reviews', href: 'risk-assessment.html', cols: 1, children: [
      { label: 'Free Property Risk Assessment', href: 'risk-assessment.html', icon: 'shield-check',
        desc: 'Spot property risks and list questions for your insurance agent before a loss.' },
      { label: 'Free Claim Settlement Audit', href: 'settlement-audit.html', icon: 'file-search',
        desc: 'A licensed firm takes a second look at a claim your insurer already paid.' },
      { label: 'Do I Have a Claim?', href: 'claim-quiz.html', icon: 'circle-help',
        desc: 'A two-minute quiz to see where you stand.' },
    ],
      feature: { eyebrow: 'Free · No obligation', title: 'Get a free claim review', copy: 'Tell us what happened and we\u2019ll connect you with a licensed public adjusting firm. No cost, no obligation.', cta: 'Start my review', href: 'contact.html#start' },
      featureByAudience: {
        residential: { eyebrow: 'Homeowners · Free', title: 'Free home claim review', copy: 'Storm, water or fire damage at home? Tell us what happened and we\u2019ll connect you with a licensed firm.', cta: 'Start my review', href: 'contact.html#start' },
        commercial: { eyebrow: 'Businesses · Free', title: 'Free business claim review', copy: 'Property, inventory or lost income? Tell us what happened and we\u2019ll connect you with a licensed firm.', cta: 'Start my review', href: 'contact.html#start' } } },
    { label: 'Services', href: 'services.html', cols: 2, children: [
      { label: 'Public Adjusting Firms', href: 'services-public-adjusting.html', icon: 'shield', desc: 'What a licensed public adjusting firm does, and how we connect you.' },
      { label: 'Settlement Review', href: 'services-claim-review.html', icon: 'clipboard-check', desc: 'A licensed firm in our network reviews a claim that was already paid.' },
      { label: 'The Appraisal Process', href: 'services-damage-appraisal.html', icon: 'scale', desc: 'How appraisal works when you and your insurer disagree on the amount.' },
      { label: 'Property Damage Consultation', href: 'services-consultation.html', icon: 'messages-square', desc: 'Talk through what happened and find the right help.' },
      { label: 'Commercial Claims', href: 'services-commercial.html', icon: 'building-2', audience: 'commercial', desc: 'Licensed firms for business property and inventory claims.' },
      { label: 'Business Interruption', href: 'business-interruption.html', icon: 'briefcase', audience: 'commercial', desc: 'Help understanding lost-income claims while your business is closed or slowed.' },
    ],
      feature: { eyebrow: 'Who we serve', title: 'Homes and businesses', copy: 'We connect property owners with licensed firms and vetted contractors. Never insurers.', cta: 'See who we serve', href: 'who-we-serve.html' },
      featureByAudience: {
        residential: { eyebrow: 'For homeowners', title: 'Help with home damage', copy: 'Fire, water, wind and storm claims on your home.', cta: 'Homeowner help', href: 'residential.html' },
        commercial: { eyebrow: 'For businesses', title: 'Help with business losses', copy: 'Property, inventory and lost-income claims.', cta: 'Business help', href: 'commercial.html' } },
      overview: { note: 'Not sure which service fits?', label: 'See all services', href: 'services.html' } },
    { label: 'Learn', href: 'education.html', cols: 1, children: [
      { label: 'Education Center', href: 'education.html', icon: 'book-open', desc: 'Plain-English guides to the claims process.' },
      { label: 'Types of Losses', href: 'types-of-losses.html', icon: 'flame', desc: 'Fire, water, wind, hail, theft and more.' },
      { label: 'Emergency Checklist', href: 'resource-emergency-checklist.html', icon: 'list-checks', audience: 'residential', desc: 'What to do in the first 48 hours after damage.' },
      { label: 'Settlement Calculator', href: 'settlement-calculator.html', icon: 'calculator', desc: 'An illustrative look at how a claim adds up.' },
      { label: 'Coverage Map', href: 'coverage-map.html', icon: 'map', desc: 'Where help is available.' },
    ] },
    { label: 'Contractors', href: 'home-services-partners.html', cols: 1, children: [
      { label: 'Find a Vetted Contractor', href: 'home-services-partners.html', icon: 'handshake', desc: 'Vetted, insured contractors in our Advocate network.' },
      { label: 'Become an Advocate', href: 'become-an-advocate.html', icon: 'user-plus', desc: 'Firms and contractors: join the Advocate network.' },
    ] },
  ];

  // Moved out of the top bar (Dan, 2026-12-12): shown in the footer and the mobile menu.
  var SECONDARY_NAV = [
    { label: 'About', href: 'about.html' },
    { label: 'FAQ', href: 'faq.html' },
    { label: 'Contact', href: 'contact.html' },
    { label: 'Who We Serve', href: 'who-we-serve.html' },
  ];

  // Umpire Services is linked from the Damage Appraisal page only: an umpire is neutral, and the
  // Adjustly does not supply or appoint umpires (compliance rewrite, 2026-12-12).
  var FOOTER = [
    { title: 'Get help', links: [
      ['Free Claim Review', 'contact.html#start'], ['Free Risk Assessment', 'risk-assessment.html'],
      ['Free Settlement Audit', 'settlement-audit.html'], ['Do I Have a Claim?', 'claim-quiz.html'],
      ['Homeowners', 'residential.html'], ['Businesses', 'commercial.html'] ] },
    { title: 'Services', links: [
      ['Public Adjusting Firms', 'services-public-adjusting.html'], ['Settlement Review', 'services-claim-review.html'],
      ['The Appraisal Process', 'services-damage-appraisal.html'], ['Commercial Claims', 'services-commercial.html'],
      ['Business Interruption', 'business-interruption.html'], ['All services', 'services.html'] ] },
    { title: 'Company', links: [
      ['About', 'about.html'], ['FAQ', 'faq.html'], ['Contact', 'contact.html'],
      ['Education Center', 'education.html'], ['Find a Contractor', 'home-services-partners.html'],
      ['Become an Advocate', 'become-an-advocate.html'] ] },
  ];
  // ---- Brand assets ----
  var LOGO_NAVY = L + 'adjustly-logo-navy.png';
  var LOGO_WHITE = L + 'adjustly-logo-white-480.png'; // footer size (the 8093px original is 857 KB)
  var MARK = L + 'adjustly-mark.png';
  var MARK_WHITE = L + 'adjustly-mark-white.png';
  var MARK_HEADER = L + 'adjustly-mark-176.png'; // 32 KB, sized for the header (full mark is 390 KB)

  // ---- Placeholders ([BRACKETS] = confirm before public, CLAUDE.md §14) ----
  var PHONE = '[PHONE]';
  var EMAIL = '[EMAIL]';
  var CTA = { label: 'Get a Free Claim Review', href: 'contact.html#start' };
  // Header CTA after a visitor picks Residential / Commercial in the top bar.
  var CTA_BY_AUDIENCE = {
    residential: { label: 'Free Home Claim Review', href: 'contact.html#start' },
    commercial: { label: 'Free Business Claim Review', href: 'contact.html#start' },
  };

  // ---- License (REAL, verifiable — Don Martin Jr., CLAUDE.md §1.5) ----
  var LICENSE = {
    // License number removed from the public site (Act 77 of 2026 review, Dan 2026-12-12).
    label: 'Pennsylvania Public Adjuster',
    // PA Insurance Department public license lookup ("Find Insurance Professional").
    verifyUrl: 'https://www.insurance.pa.gov',
  };

  // ---- Compliance text (attorney position, Don Martin email 2026-12-12). ONE source of truth:
  //      footer, disclosures.html and page callouts all read these. Change wording here only. ----
  var COMPLIANCE = {
    ROLE: 'Adjustly is a lead generation, marketing and advertising company. We connect property owners with independent, licensed public adjusting firms and with vetted, insured contractors. Adjustly does not file, handle, adjust or negotiate insurance claims, and does not perform public adjusting services. Claim representation is provided only by the licensed public adjusting firm you choose; emergency services and repairs are performed directly by the contractor you hire.',
    D1_TITLE: 'About the public adjusting firms in our network',
    D1: 'Public Adjusting Advocates are independent, licensed public adjusting firms, not Adjustly employees or agents. Adjustly confirmed each firm\u2019s public adjuster licensing and bonding at the time the firm joined our Advocate network. Adjustly does not provide ongoing oversight of these qualifications and is not liable if a firm does not maintain its license or bond after that time. Before signing any contract, you can verify a public adjuster\u2019s current license with your state insurance department.',
    D2_TITLE: 'About the contractors in our network',
    D2: 'Contractor Advocates are independent businesses, not Adjustly employees or agents. Adjustly confirmed each contractor\u2019s licensing (where required), insurance and bonding at the time the contractor joined our Advocate network, and requires every Contractor Advocate to comply with applicable home improvement consumer protection laws, including Pennsylvania\u2019s Home Improvement Consumer Protection Act. Adjustly does not provide ongoing oversight of these qualifications and is not liable if a contractor does not maintain them after that time. Any contract, work and payment are between you and the contractor.',
    PAYMENT_TITLE: 'How Adjustly is paid',
    PAYMENT: 'Adjustly\u2019s help is free for property owners. We are paid by the public adjusting firms and contractors in our network, for marketing, lead generation and claim preparation services, never by you. Any fee for claim representation or repair work is set in your own written agreement with that firm or contractor.',
    D1_SHORT: 'Firms in our Advocate network are independent, licensed public adjusting firms. Adjustly confirmed each firm\u2019s license and bond when it joined, not afterward, so verify a firm\u2019s current license with your state insurance department before you sign.',
    D2_SHORT: 'Contractors in our Advocate network are independent businesses. Adjustly confirmed each contractor\u2019s licensing (where required), insurance and bonding when it joined, not afterward. Any contract, work and payment are between you and the contractor.',
    NO_GUARANTEE: 'Content on this site is educational and is not legal advice. Adjustly does not guarantee any claim or repair outcome.',
    DISCLOSURES_HREF: 'disclosures.html',
  };

  // ---- Form backend: Google Apps Script web app owned by adjustlyweb@gmail.com ----
  // Every form posts here; rows land in the "Adjustly Website Forms" Google Sheet.
  // The URL is public by design (it only accepts form submissions). Source: ../apps-script/Code.gs
  var FORMS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz3RexJBnNaFnkrAODa8VTMk93kIJKZyjyaOTu57SGKXhssZiS3HFwxPHNjBQt8DGvK/exec';

  var DEFAULT_SUCCESS = 'Thank you — someone from our Advocate network will review your request and reach out. No cost, no obligation.';
  var MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
  var MAX_IMAGE_EDGE = 1600;

  function newSid() {
    var raw = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
      : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    return raw.replace(/[^A-Za-z0-9-]/g, '').slice(0, 64);
  }

  function isHidden(el) { return !!el.closest('[hidden]'); }

  // A dropdown still on its placeholder ("Select one", "Choose…") counts as not answered.
  function fieldValue(el) {
    var v = String(el.value || '').trim();
    if (el.tagName === 'SELECT' && /^(select|choose)\b/i.test(v)) return '';
    return v;
  }

  function labelFor(form, el) {
    if (el.getAttribute('data-label')) return el.getAttribute('data-label');
    if (el.id) {
      var l = form.querySelector('label[for="' + el.id.replace(/"/g, '') + '"]');
      if (l) return l.textContent.replace(/\*|\(optional\)/g, '').trim();
    }
    var fs = el.closest('fieldset');
    var lg = fs && fs.querySelector('legend');
    return lg ? lg.textContent.replace(/\*|\(optional\)/g, '').trim() : el.name;
  }

  // Collect visible, named fields in DOM order. Checkbox groups are joined; files are sent separately.
  function collectFields(form) {
    var order = [], map = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled || el.type === 'file' || el.type === 'submit' || el.type === 'button') return;
      if (el.name === 'website' || el.name === 'ref' || isHidden(el)) return;
      if (!(el.name in map)) { map[el.name] = { key: el.name, label: labelFor(form, el), value: [] }; order.push(el.name); }
      var v;
      if (el.type === 'checkbox') { if (!el.checked) return; v = el.value === 'on' ? 'Yes' : el.value; }
      else if (el.type === 'radio') { if (!el.checked) return; v = el.value; }
      else v = fieldValue(el);
      if (String(v).trim()) map[el.name].value.push(String(v).trim());
    });
    return order.map(function (k) { return { key: k, label: map[k].label, value: map[k].value.join(', ') }; });
  }

  // Minimal required-field check (forms use noValidate so we control the message).
  function firstMissing(form) {
    var els = form.querySelectorAll('[required]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (isHidden(el) || el.disabled) continue;
      if (el.type === 'checkbox' && el.name) {
        var group = form.querySelectorAll('input[type="checkbox"][name="' + el.name + '"]');
        var any = Array.prototype.some.call(group, function (c) { return c.checked; });
        if (!any) return el;
      } else if (el.type === 'file' ? !el.files.length : !fieldValue(el)) {
        return el;
      }
    }
    var email = form.querySelectorAll('input[type="email"]');
    for (var j = 0; j < email.length; j++) {
      var ev = String(email[j].value || '').trim();
      if (ev && !isHidden(email[j]) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ev)) return email[j];
    }
    return null;
  }

  function toDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  // Shrink phone photos in the browser (~1600px JPEG) so uploads are fast on cell data.
  async function prepareFile(file) {
    var type = (file.type || '').toLowerCase();
    if (/^image\/(jpeg|png|webp)$/.test(type) && window.createImageBitmap) {
      try {
        var bmp = await createImageBitmap(file);
        var scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(bmp.width, bmp.height));
        var c = document.createElement('canvas');
        c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
        c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
        var blob = await new Promise(function (res) { c.toBlob(res, 'image/jpeg', 0.85); });
        if (blob) return { blob: blob, mime: 'image/jpeg' };
      } catch (ignore) {}
    }
    if (!type && /\.(heic|heif)$/i.test(file.name)) type = 'image/heic';
    return { blob: file, mime: type };
  }

  async function postJson(payload) {
    var res = await fetch(FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // no CORS preflight for Apps Script
      body: JSON.stringify(payload),
      redirect: 'follow'
    });
    return res.json();
  }

  /**
   * Shared submit handler for every form on the site.
   *   submitLead(e, subject, formKey, { success: 'message' })
   * formKey = review | risk | audit | partner | storm | advocate | lead
   */
  async function submitLead(e, subject, formKey, opts) {
    opts = opts || {};
    var form = e.target;
    if (form.dataset.sending === '1') return;
    var status = form.querySelector('.adj-lead-status');
    if (!status) {
      status = document.createElement('p');
      status.className = 'adj-lead-status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      form.appendChild(status);
    }
    if (FORMS_ENDPOINT.charAt(0) === '[') {
      status.textContent = 'Staging preview — online submission isn’t live yet. Please email us and we’ll respond personally.';
      return;
    }
    var missing = firstMissing(form);
    if (missing) {
      status.textContent = 'Please complete: ' + labelFor(form, missing) + '.';
      try { missing.focus(); } catch (ignore) {}
      return;
    }

    var key = formKey || 'review';
    // One submission ID per form fill: a retry after a network error re-sends the SAME ID,
    // so the backend recognises it instead of creating a duplicate row and alert.
    if (!form.dataset.sid) form.dataset.sid = newSid();
    var sid = form.dataset.sid;
    var btn = form.querySelector('[type="submit"]');
    form.dataset.sending = '1';
    if (btn) btn.disabled = true;
    var skipped = [];
    try {
      // 1) Upload files one at a time (keeps each request small and reliable on phones).
      var inputs = Array.prototype.filter.call(form.querySelectorAll('input[type="file"]'), function (i) { return !isHidden(i); });
      var files = [];
      inputs.forEach(function (inp) {
        Array.prototype.forEach.call(inp.files || [], function (f) { files.push({ file: f, kind: inp.getAttribute('data-kind') || 'file' }); });
      });
      if (files.length > 15) {
        status.textContent = 'Please attach 15 files or fewer — you can send the rest later.';
        return;
      }
      for (var i = 0; i < files.length; i++) {
        status.textContent = 'Uploading file ' + (i + 1) + ' of ' + files.length + '…';
        var prep = await prepareFile(files[i].file);
        if (prep.blob.size > MAX_UPLOAD_BYTES) { skipped.push(files[i].file.name + ' (over 10 MB)'); continue; }
        var dataUrl = await toDataUrl(prep.blob);
        var up = await postJson({
          action: 'upload', sid: sid, form: key, kind: files[i].kind,
          name: files[i].file.name, mime: prep.mime, data: String(dataUrl).split(',')[1] || ''
        });
        if (!up.ok) skipped.push(files[i].file.name + (up.error === 'file_type' ? ' (file type not accepted)' : ' (not uploaded)'));
      }

      // 2) Save the row.
      status.textContent = 'Sending…';
      var honey = form.querySelector('[name="website"]');
      var ref = form.querySelector('[name="ref"]');
      var refEntry = form.querySelector('[name="ref_entry"]');
      var refValue = (ref && ref.value) || (refEntry && refEntry.value) || '';
      var json = await postJson({
        action: 'submit', sid: sid, form: key, subject: subject || '',
        website: honey ? honey.value : '', ref: String(refValue).trim(),
        attr: key === 'lead' ? null : { visits: window.ADJUSTLY_REF ? window.ADJUSTLY_REF.visits() : [], page: location.pathname },
        fields: collectFields(form)
      });
      if (json.ok) {
        var msg = (opts.success || DEFAULT_SUCCESS) + ' Reference: ' + json.id + '.';
        if (skipped.length) msg += ' These files were not attached — please email them to us: ' + skipped.join(', ') + '.';
        status.textContent = msg;
        form.reset();
        delete form.dataset.sid; // next fill-out is a new submission
        if (typeof opts.onSuccess === 'function') opts.onSuccess(json);
      } else {
        status.textContent = 'Something went wrong sending your request. Please try again, or email us directly.';
      }
    } catch (err) {
      status.textContent = 'Network error — please try again, or email us directly.';
    } finally {
      form.dataset.sending = '';
      if (btn) btn.disabled = false;
    }
  }

  return {
    NAV: NAV, SECONDARY_NAV: SECONDARY_NAV, FOOTER: FOOTER, CTA_BY_AUDIENCE: CTA_BY_AUDIENCE, LOGO_NAVY: LOGO_NAVY, LOGO_WHITE: LOGO_WHITE, MARK: MARK, MARK_WHITE: MARK_WHITE, MARK_HEADER: MARK_HEADER,
    PHONE: PHONE, EMAIL: EMAIL, CTA: CTA, LICENSE: LICENSE, FORMS_ENDPOINT: FORMS_ENDPOINT,
    COMPLIANCE: COMPLIANCE,
    submitLead: submitLead,
  };
})();
