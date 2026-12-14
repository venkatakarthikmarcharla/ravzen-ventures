/* Ravzen Ventures — shared header, footer and interactions.
   Each page sets <body data-page="key">. */

const EMAIL = 'contact@ravzenventures.com';

const NAV = [
  ['For Founders', 'for-founders.html', 'for-founders'],
  ['For Investors', 'for-investors.html', 'for-investors'],
  ['Services', 'what-we-do.html', 'what-we-do'],
  ['Approach', 'our-approach.html', 'our-approach'],
  ['Projects', 'projects.html', 'projects'],
  ['About', 'about.html', 'about'],
];

const MARK = `<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
  <defs><linearGradient id="rzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EFDDB5"/><stop offset=".5" stop-color="#D8B46E"/><stop offset="1" stop-color="#9C7230"/></linearGradient></defs>
  <rect x="1" y="1" width="46" height="46" fill="none" stroke="url(#rzg)" stroke-width="1.2"/>
  <rect x="4" y="4" width="40" height="40" fill="none" stroke="#D8B46E" stroke-opacity=".35" stroke-width=".6"/>
  <path d="M11 15h8.6c3.6 0 5.8 2 5.8 5.1 0 2.4-1.3 4.1-3.5 4.8L26 33h-3.9l-3.4-7.6h-4.2V33H11z M14.5 18v4.6h4.8c1.6 0 2.5-.9 2.5-2.3s-.9-2.3-2.5-2.3z" fill="#F3EEE3"/>
  <path d="M25.5 15H38v2.6L29.6 30H38v3H25.2v-2.6L33.6 18h-8.1z" fill="url(#rzg)"/>
</svg>`;

const BRAND = `<a class="brand" href="index.html" aria-label="Ravzen Ventures home">${MARK}
  <span class="brand-word"><b>RAVZEN</b><span>VENTURES</span></span></a>`;

const ARR = '<span class="arr">→</span>';

function header(active) {
  const links = NAV.map(([l, h, k]) => `<a href="${h}"${k === active ? ' class="active"' : ''}>${l}</a>`).join('');
  return `<header class="hdr"><div class="wrap">${BRAND}
    <nav class="menu" aria-label="Main">${links}</nav>
    <a class="btn btn--gold hdr-cta" href="contact.html">Start a conversation ${ARR}</a>
    <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div></header>
  <div class="drawer" aria-hidden="true">${NAV.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}
    <a href="contact.html">Contact</a>
    <a class="btn btn--gold" href="contact.html">Start a conversation ${ARR}</a></div>`;
}

function footer() {
  return `<footer class="ftr"><div class="wrap">
    <div class="ftr-top">
      <div>${BRAND}
        <p class="motto">Think clearly. Build boldly. Act with integrity.</p>
        <p>Michael Raj, Mumbai, India</p>
        <p class="mt-s"><a href="mailto:${EMAIL}" style="color:var(--gold-200)">${EMAIL}</a></p>
      </div>
      <div class="ftr-cols">
        <div><h4>Firm</h4><a href="index.html">Home</a><a href="about.html">About</a><a href="our-approach.html">Our Approach</a><a href="what-we-do.html">Services</a><a href="who-we-serve.html">Who We Serve</a><a href="track-record.html">Track Record</a></div>
        <div><h4>Practices</h4><a href="for-founders.html">For Founders</a><a href="for-investors.html">For Investors</a><a href="projects.html">Projects</a><a href="platform.html">Platform</a><a href="agri-supply.html">Agri Supply</a><a href="import-export.html">Import &amp; Export</a></div>
        <div><h4>Engage</h4><a href="contact.html">Contact</a><a href="submit-a-project.html">Submit a Project</a><a href="investor-enquiry.html">Investor Enquiry</a><a href="insights.html">Insights</a><a href="faq.html">FAQ</a><a href="careers.html">Careers</a></div>
        <div><h4>Legal</h4><a href="privacy-policy.html">Privacy Policy</a><a href="terms-and-conditions.html">Terms &amp; Conditions</a><a href="disclaimer.html">Disclaimer</a><a href="cookie-policy.html">Cookie Policy</a></div>
      </div>
    </div>
    <div class="ftr-bottom"><div>&copy; ${new Date().getFullYear()} Ravzen Ventures LLP. All rights reserved.</div><div>India · UAE · Singapore · USA</div></div>
    <p class="ftr-legal">This website is for information only. It is not an offer or solicitation to buy or sell any security or investment, and does not guarantee funding. Ravzen does not accept public deposits or promise fixed returns. Legal, tax, regulatory and structuring matters must be confirmed with qualified professional advisors. Foreign investment is subject to FEMA and applicable FDI conditions.</p>
  </div></footer>`;
}

function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || '';
  document.body.insertAdjacentHTML('afterbegin', header(page));
  const mainEl = document.querySelector('main'); if (mainEl) { mainEl.id = 'main'; mainEl.tabIndex = -1; }
  document.body.insertAdjacentHTML('afterbegin', '<a class="skip" href="#main">Skip to content</a>');
  document.body.insertAdjacentHTML('beforeend', footer());

  // Header solid on scroll
  const hdr = document.querySelector('.hdr');
  const onScroll = () => hdr.classList.toggle('solid', window.scrollY > 40);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile drawer
  const burger = document.querySelector('.burger');
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  document.querySelectorAll('[data-r]').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Count-up stats
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count), pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const run = () => { let t0; const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1);
      el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); };
    if (io) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { run(); o.disconnect(); } }).observe(el); else run();
  });

  // Project filter
  document.querySelectorAll('.chips[data-filter]').forEach(group => {
    group.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      group.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      const f = b.dataset.f;
      document.querySelectorAll('.proj').forEach(p => p.classList.toggle('hide', f !== 'all' && !p.dataset.tags.includes(f)));
    });
  });

  // Forms → compose an email (static site, no backend)
  document.querySelectorAll('form[data-mail]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (form.website && form.website.value) return;
      const ok = form.querySelector('.form-ok'); if (ok) ok.classList.add('show');
      const lines = [];
      new FormData(form).forEach((v, k) => { if (v && k !== 'consent' && k !== 'website') lines.push(`${k}: ${v}`); });
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.dataset.mail)}&body=${encodeURIComponent(lines.join('\n'))}`;
    });
  });

  // Cookie banner
  if (!store('rz-cookie')) {
    document.body.insertAdjacentHTML('beforeend', `<div class="cookie" role="dialog" aria-label="Cookie preferences">
      We use essential cookies to run this site, and optional ones to understand usage. See our <a href="cookie-policy.html">Cookie Policy</a>.
      <div class="btn-row"><button class="btn btn--gold" data-c="accept">Accept</button><button class="btn btn--line" data-c="decline" style="color:var(--on-dark);border-color:rgba(243,238,227,.28)">Decline</button></div></div>`);
    const c = document.querySelector('.cookie');
    setTimeout(() => c.classList.add('show'), 1200);
    c.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; store('rz-cookie', b.dataset.c); c.classList.remove('show'); });
  }
});
