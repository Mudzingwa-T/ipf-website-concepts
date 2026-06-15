// ============================================================
//  INVESTOR PROTECTION FUND (IPF) — Concept Server (single file)
//  Website design concepts · RFQ/IPF/01/2026
//  One link serves three switchable design concepts.
//  All HTML lives in this file (no nested view folders) so it
//  uploads to GitHub cleanly and deploys on Render without errors.
//  Node 18+ · no database
// ============================================================
'use strict';

const express     = require('express');
const path        = require('path');
const compression = require('compression');
const helmet      = require('helmet');
const ejs         = require('ejs');

const app  = express();
const PORT = process.env.PORT || 3000;

// ------------------------------------------------------------
//  SITE DATA
// ------------------------------------------------------------
const site = {
  name: 'Investor Protection Fund',
  shortName: 'IPF',
  parent: 'Securities & Exchange Commission of Zimbabwe',
  address: '2 Hendrikz Way, Avondale, Harare',
  phone: '+263 242 870 042-46',
  email: 'ipf@seczim.co.zw',
  parentUrl: 'https://seczim.co.zw',
  rfq: 'RFQ/IPF/01/2026'
};

const CONCEPTS = {
  1: { theme: 'theme-navy',     label: 'Concept A · Heritage Navy' },
  2: { theme: 'theme-document', label: 'Concept B · Warm Document' },
  3: { theme: 'theme-bold',     label: 'Concept C · Bold Assurance' }
};

const PAGES = ['home', 'about', 'contact'];

// ------------------------------------------------------------
//  SECURITY HEADERS
// ------------------------------------------------------------
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "script-src":  ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
      "style-src":   ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
      "img-src":     ["'self'", "data:", "https:"],
      "font-src":    ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com", "data:"],
      "frame-src":   ["'self'", "https://www.google.com", "https://maps.google.com"],
      "object-src":  ["'none'"],
      "base-uri":    ["'self'"]
    }
  },
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// ------------------------------------------------------------
//  STATIC FILES
// ------------------------------------------------------------
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1d',
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.css')) res.setHeader('Content-Type', 'text/css; charset=UTF-8');
    if (filePath.endsWith('.svg')) res.setHeader('Content-Type', 'image/svg+xml');
  }
}));
app.use(compression());

// ============================================================
//  TEMPLATES (inlined — rendered with ejs.render)
// ============================================================

const HEAD = (pageTitle, theme, currentPage, extraBodyClass) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${pageTitle}</title>
<meta name="description" content="Investor Protection Fund (IPF) — compensating investors for losses arising from contributor malpractice or insolvency. Administered by the Investor Protection Board under SECZim.">
<meta name="theme-color" content="#0F2A43">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link rel="stylesheet" href="/css/style.css?v=2">
<link rel="icon" type="image/svg+xml" href="/images/seal.svg">
</head>
<body class="${theme}${extraBodyClass ? ' ' + extraBodyClass : ''}" data-page="${currentPage || 'home'}">`;

// Header with topbar, nav and (optionally) the concept switcher
function header(opts) {
  const { conceptId, conceptLabel, currentPage } = opts;
  const cid = conceptId || '1';
  const letters = ['', 'A', 'B', 'C'];
  let switcher = '';
  if (conceptId) {
    let tabs = '';
    for (const id of Object.keys(CONCEPTS)) {
      tabs += `<a href="/c/${id}/${currentPage}" class="${id === conceptId ? 'active' : ''}">Concept ${letters[id]}</a>`;
    }
    switcher = `
<div class="switcher"><div class="switcher-inner">
  <span class="switcher-label"><i class="fa-solid fa-palette"></i> ${conceptLabel}</span>
  <div class="switcher-tabs">${tabs}<a href="/" class="switcher-home"><i class="fa-solid fa-grip"></i> All</a></div>
</div></div>`;
  }
  const active = (p) => (currentPage === p ? 'active' : '');
  return `${switcher}
<div class="topbar"><div class="topbar-inner">
  <div class="tb-left">
    <span class="tb-item"><i class="fa-solid fa-location-dot"></i>${site.address}</span>
    <span class="tb-item"><i class="fa-solid fa-phone"></i>${site.phone}</span>
  </div>
  <div class="tb-right">
    <a class="tb-item" href="mailto:${site.email}"><i class="fa-solid fa-envelope"></i>${site.email}</a>
    <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
    <a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
    <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
  </div>
</div></div>
<header class="nav"><div class="nav-inner">
  <a class="brand" href="/c/${cid}/home">
    <img class="brand-seal" src="/images/seal.svg" alt="IPF seal">
    <span class="brand-text"><strong>${site.name}</strong><span>${site.parent}</span></span>
  </a>
  <nav class="nav-links">
    <a href="/c/${cid}/home" class="${active('home')}">Home</a>
    <a href="/c/${cid}/about" class="${active('about')}">About</a>
    <a href="/c/${cid}/home#claims">Claims</a>
    <a href="/c/${cid}/home#awareness">Investor Awareness</a>
    <a href="/c/${cid}/contact" class="${active('contact')}">Contact</a>
  </nav>
  <div class="nav-cta">
    <a class="btn btn-gold btn-sm" href="/c/${cid}/home#claims"><i class="fa-solid fa-shield-halved"></i> Submit a Claim</a>
    <button class="nav-toggle" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
  </div>
</div></header>`;
}

function footer(opts) {
  const cid = (opts && opts.conceptId) || '1';
  return `<footer class="footer"><div class="container">
  <div class="footer-grid">
    <div>
      <a class="brand" href="/c/${cid}/home" style="margin-bottom:16px">
        <img class="brand-seal" src="/images/seal.svg" alt="IPF seal">
        <span class="brand-text"><strong>${site.name}</strong><span>Administered by the Investor Protection Board</span></span>
      </a>
      <p style="max-width:34ch;color:rgba(255,255,255,.7);font-size:.92rem">Established under section 86B of the Securities and Exchange Act [Chapter 24:25], compensating investors for losses arising from contributor malpractice or insolvency.</p>
    </div>
    <div><h4>Fund</h4>
      <a href="/c/${cid}/about">About the IPF</a>
      <a href="/c/${cid}/about#governance">Investor Protection Board</a>
      <a href="/c/${cid}/about#legal">Legal Framework</a>
      <a href="/c/${cid}/home">News &amp; Notices</a>
    </div>
    <div><h4>Investors</h4>
      <a href="/c/${cid}/home#claims">Submit a Claim</a>
      <a href="/c/${cid}/home#track">Track a Claim</a>
      <a href="/c/${cid}/home#awareness">Investor Awareness</a>
      <a href="/c/${cid}/home#awareness">Forms &amp; Downloads</a>
    </div>
    <div><h4>Contact</h4>
      <a href="/c/${cid}/contact">Contact Us</a>
      <a href="mailto:${site.email}">${site.email}</a>
      <a href="tel:${site.phone.replace(/\s/g,'')}">${site.phone}</a>
      <a href="${site.parentUrl}" target="_blank" rel="noopener">SECZim Main Site</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 ${site.name} · ${site.parent}</span>
    <span class="footer-credit">Designed &amp; developed by <a href="https://www.tech24group.com" target="_blank" rel="noopener">Tech24 Group</a> · ${site.rfq}</span>
  </div>
</div></footer>
<script src="/js/main.js"></script>
</body></html>`;
}

// ---- PAGE BODIES (EJS strings; <%= conceptId %> filled at render) ----

const HOME_BODY = `
<section class="hero-carousel" id="heroCarousel" aria-roledescription="carousel" aria-label="Investor Protection Fund highlights">
  <div class="slide slide-1 is-active" role="group" aria-roledescription="slide" aria-label="1 of 3">
    <div class="slide-bg"></div>
    <div class="slide-inner container"><div class="slide-copy">
      <span class="eyebrow">Protecting Zimbabwe's investors</span>
      <h1>When markets fail investors, the Fund stands behind them.</h1>
      <p>We compensate investors for losses directly incurred through the malpractice or insolvency of a licensed market contributor — so confidence in our capital markets stays intact.</p>
      <div class="hero-actions">
        <a class="btn btn-gold btn-lg" href="#claims"><i class="fa-solid fa-shield-halved"></i> Submit a Claim</a>
        <a class="btn btn-ghost-light btn-lg" href="#track"><i class="fa-solid fa-magnifying-glass"></i> Track a Claim</a>
      </div>
    </div></div>
  </div>
  <div class="slide slide-2" role="group" aria-roledescription="slide" aria-label="2 of 3">
    <div class="slide-bg"></div>
    <div class="slide-inner container"><div class="slide-copy">
      <span class="eyebrow">Faster, simpler claims</span>
      <h1>Lodge and track a claim online — start to finish.</h1>
      <p>Submit your compensation claim, upload supporting documents, and follow every step with a unique reference number. No queues, no paperwork in person.</p>
      <div class="hero-actions">
        <a class="btn btn-gold btn-lg" href="#claims"><i class="fa-solid fa-file-circle-plus"></i> Start a Claim</a>
        <a class="btn btn-ghost-light btn-lg" href="/c/<%= conceptId %>/about"><i class="fa-solid fa-circle-info"></i> How it works</a>
      </div>
    </div></div>
  </div>
  <div class="slide slide-3" role="group" aria-roledescription="slide" aria-label="3 of 3">
    <div class="slide-bg"></div>
    <div class="slide-inner container"><div class="slide-copy">
      <span class="eyebrow">Invest with confidence</span>
      <h1>Know your rights. Understand your protection.</h1>
      <p>Backed by section 86B of the Securities and Exchange Act and the Investor Protection Board, the Fund is a statutory safety net for Zimbabwe's capital markets.</p>
      <div class="hero-actions">
        <a class="btn btn-gold btn-lg" href="#awareness"><i class="fa-solid fa-book-open"></i> Investor Awareness</a>
        <a class="btn btn-ghost-light btn-lg" href="/c/<%= conceptId %>/contact"><i class="fa-solid fa-headset"></i> Talk to us</a>
      </div>
    </div></div>
  </div>
  <button class="carousel-arrow prev" aria-label="Previous slide" data-carousel-prev><i class="fa-solid fa-chevron-left"></i></button>
  <button class="carousel-arrow next" aria-label="Next slide" data-carousel-next><i class="fa-solid fa-chevron-right"></i></button>
  <div class="carousel-dots" role="tablist" aria-label="Choose slide">
    <button class="dot is-active" data-carousel-dot="0" aria-label="Slide 1"></button>
    <button class="dot" data-carousel-dot="1" aria-label="Slide 2"></button>
    <button class="dot" data-carousel-dot="2" aria-label="Slide 3"></button>
  </div>
</section>

<section class="assurance-band"><div class="container">
  <aside class="shield-card">
    <h3>Investor assurance at a glance</h3>
    <div class="shield-stat"><b>86B</b><span>Section of the Securities &amp; Exchange Act establishing the Fund</span></div>
    <ul class="shield-list">
      <li><i class="fa-solid fa-circle-check"></i> Online claims submission &amp; tracking</li>
      <li><i class="fa-solid fa-circle-check"></i> Independent Investor Protection Board</li>
      <li><i class="fa-solid fa-circle-check"></i> Governed by SI 83 of 2017</li>
      <li><i class="fa-solid fa-circle-check"></i> Administered under SECZim oversight</li>
    </ul>
  </aside>
</div></section>

<section class="trust-strip"><div class="container"><div class="trust-grid">
  <div class="trust-cell"><b>2017</b><span>Investor Protection Rules in force</span></div>
  <div class="trust-cell"><b>24:25</b><span>Securities &amp; Exchange Act chapter</span></div>
  <div class="trust-cell"><b>100%</b><span>Licensed contributors covered</span></div>
  <div class="trust-cell"><b>24/7</b><span>Online portal availability</span></div>
</div></div></section>

<section class="section" id="claims"><div class="container">
  <div class="section-head center">
    <span class="eyebrow" style="justify-content:center">What the Fund does</span>
    <h2>A clear, protected path from loss to compensation</h2>
    <p class="lead mx-auto">Everything an affected investor needs — submit, upload evidence, receive a reference number, and follow progress online.</p>
  </div>
  <div class="card-grid">
    <div class="card"><div class="card-ico"><i class="fa-solid fa-file-circle-plus"></i></div>
      <h3>Submit a claim online</h3><p>Lodge a compensation claim and upload supporting documents (PDF, JPEG) through a secure form — no office visit required.</p></div>
    <div class="card"><div class="card-ico"><i class="fa-solid fa-barcode"></i></div>
      <h3>Get a reference number</h3><p>Every claim is issued a unique tracking reference so you always know your case is on record.</p></div>
    <div class="card"><div class="card-ico"><i class="fa-solid fa-bell"></i></div>
      <h3>Track progress</h3><p>Follow your claim's status and receive updates as IPF staff review and communicate decisions.</p></div>
    <div class="card"><div class="card-ico"><i class="fa-solid fa-book-open"></i></div>
      <h3>Investor awareness</h3><p>Educational guides, FAQs and downloadable materials to help you invest with confidence.</p></div>
    <div class="card"><div class="card-ico"><i class="fa-solid fa-scale-balanced"></i></div>
      <h3>Independent governance</h3><p>Claims are administered by the Investor Protection Board in line with SI 83 of 2017.</p></div>
    <div class="card"><div class="card-ico"><i class="fa-solid fa-comments"></i></div>
      <h3>Help when you need it</h3><p>An assistant and enquiry desk to answer questions about eligibility and the claims process.</p></div>
  </div>
</div></section>

<section class="section section-alt" id="track"><div class="container">
  <div class="section-head center">
    <span class="eyebrow" style="justify-content:center">How it works</span>
    <h2>Four steps to a resolved claim</h2>
  </div>
  <div class="steps">
    <div class="step"><h4>Register &amp; lodge</h4><p>Create an account and complete the secure online claim form.</p></div>
    <div class="step"><h4>Attach evidence</h4><p>Upload statements and supporting documents directly to your claim.</p></div>
    <div class="step"><h4>Assessment</h4><p>IPF staff review your claim against the Fund's rules and eligibility.</p></div>
    <div class="step"><h4>Outcome</h4><p>Receive a decision and, where due, compensation for your loss.</p></div>
  </div>
</div></section>

<section class="section" id="awareness"><div class="container">
  <div class="cta-band">
    <h2>Know your rights as an investor</h2>
    <p>The Fund exists so that malpractice or insolvency by a contributor does not mean the end of your investment. Learn what's covered and how to act.</p>
    <a class="btn btn-gold btn-lg" href="/c/<%= conceptId %>/about"><i class="fa-solid fa-circle-info"></i> Learn about the Fund</a>
  </div>
</div></section>`;

const ABOUT_BODY = `
<section class="hero hero-slim hero-photo hero-about"><div class="hero-inner hero-inner-narrow">
  <div>
    <span class="eyebrow">About the Fund</span>
    <h1>A statutory safety net for Zimbabwe's capital markets.</h1>
    <p>The Investor Protection Fund is a public-interest mechanism that protects investors when those licensed to serve them fail in their duties or become insolvent.</p>
  </div>
</div></section>

<section class="section"><div class="container">
  <div class="split">
    <div>
      <span class="eyebrow">Our mandate</span>
      <h2>Compensating investors for losses they did not cause</h2>
      <p>The Investor Protection Fund (IPF) is established under section 86B of the Securities and Exchange Act [Chapter 24:25]. Its objective is to compensate investors for losses directly incurred because of malpractice on the part of a contributor, or in the event of a contributor becoming insolvent.</p>
      <p>Contributors to the Fund include every registered securities exchange and every licensed person under the Act, so protection extends across the regulated market.</p>
    </div>
    <div class="legal-note">
      <h4 style="margin-bottom:10px"><i class="fa-solid fa-gavel"></i> Legal foundation</h4>
      <p><strong>Section 86B</strong> — establishes the Fund.<br>
      <strong>Section 86C</strong> — establishes the Investor Protection Board to administer it.<br>
      <strong>SI 83 of 2017</strong> — the Securities and Exchange (Investor Protection Fund) Rules guiding operations.</p>
    </div>
  </div>

  <div class="split" style="margin-top:48px;align-items:stretch">
    <div class="media-panel mp-markets">
      <i class="fa-solid fa-building-columns mp-icon-watermark"></i>
      <div class="mp-bg"></div>
      <div class="mp-cap"><span class="tagline">Zimbabwe capital markets</span><h3>Confidence in every transaction</h3></div>
    </div>
    <div class="media-panel mp-protect">
      <i class="fa-solid fa-shield-heart mp-icon-watermark"></i>
      <div class="mp-bg"></div>
      <div class="mp-cap"><span class="tagline">A statutory safety net</span><h3>Protection that holds when it matters</h3></div>
    </div>
  </div>
</div></section>

<section class="section section-alt" id="legal"><div class="container">
  <div class="section-head center">
    <span class="eyebrow" style="justify-content:center">What guides us</span>
    <h2>Principles behind every decision</h2>
  </div>
  <div class="split" style="align-items:start">
    <ul class="value-list">
      <li><div class="vi"><i class="fa-solid fa-shield-halved"></i></div><div><h4>Protection first</h4><p>Investors come before process. The Fund exists to make affected investors whole within its rules.</p></div></li>
      <li><div class="vi"><i class="fa-solid fa-scale-balanced"></i></div><div><h4>Independence</h4><p>Claims are assessed by the Investor Protection Board, free of contributor influence.</p></div></li>
    </ul>
    <ul class="value-list">
      <li><div class="vi"><i class="fa-solid fa-eye"></i></div><div><h4>Transparency</h4><p>Clear procedures, tracked claims, and reference numbers at every stage.</p></div></li>
      <li><div class="vi"><i class="fa-solid fa-lock"></i></div><div><h4>Integrity &amp; security</h4><p>Investor data is handled in line with the Cyber and Data Protection Act.</p></div></li>
    </ul>
  </div>
</div></section>

<section class="section" id="governance"><div class="container">
  <div class="section-head center">
    <span class="eyebrow" style="justify-content:center">Governance</span>
    <h2>The Investor Protection Board</h2>
    <p class="lead mx-auto" style="text-align:center">The Board consists of six non-executive Directors with diverse competencies, appointed by SECZim under section 86C, meeting at least quarterly.</p>
  </div>
  <div class="board-grid">
    <div class="member"><div class="avatar">TM</div><h4>Mr. Tichaona Mushambadope</h4><span>Chairman · SECZim</span></div>
    <div class="member"><div class="avatar">VZ</div><h4>Mrs. Justice V. Ziyambi (Rtd)</h4><span>Judiciary</span></div>
    <div class="member"><div class="avatar">TS</div><h4>Ms. Thandiwe Shonhiwa</h4><span>Zimbabwe Stockbrokers Association</span></div>
    <div class="member"><div class="avatar">TM</div><h4>Mr. Thomson Masvaure</h4><span>Ministry of Finance</span></div>
    <div class="member"><div class="avatar">PM</div><h4>Mr. Prosper Mutorogodo</h4><span>Chengetedzai Depository Company</span></div>
    <div class="member"><div class="avatar">SM</div><h4>Mrs. Sandra T. Musevenzo</h4><span>Zimbabwe Association of Pension Funds</span></div>
  </div>
  <p class="text-center muted-note">Board composition per the SECZim Investor Protection Fund register. Supporting committees: Risk, Audit and Finance.</p>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="cta-band">
    <h2>Affected by a contributor's malpractice or insolvency?</h2>
    <p>Find out whether your loss is eligible and lodge a claim through the secure online portal.</p>
    <a class="btn btn-gold btn-lg" href="/c/<%= conceptId %>/home#claims"><i class="fa-solid fa-shield-halved"></i> Start a claim</a>
  </div>
</div></section>`;

const CONTACT_BODY = `
<section class="hero hero-slim hero-photo hero-contact"><div class="hero-inner hero-inner-narrow">
  <div>
    <span class="eyebrow">Contact the Fund</span>
    <h1>Talk to the Investor Protection Fund.</h1>
    <p>Questions about eligibility, an existing claim, or investor protection in general? Reach the IPF desk through any channel below.</p>
  </div>
</div></section>

<section class="section"><div class="container">
  <div class="contact-grid">
    <div class="contact-info">
      <div class="info-row"><div class="ii"><i class="fa-solid fa-location-dot"></i></div>
        <div><h4>Office</h4><p>${site.address}</p></div></div>
      <div class="info-row"><div class="ii"><i class="fa-solid fa-phone"></i></div>
        <div><h4>Phone</h4><p>${site.phone}</p></div></div>
      <div class="info-row"><div class="ii"><i class="fa-solid fa-envelope"></i></div>
        <div><h4>Email</h4><p>${site.email}</p></div></div>
      <div class="info-row"><div class="ii"><i class="fa-solid fa-clock"></i></div>
        <div><h4>Hours</h4><p>Mon–Fri, 08:00–16:30 CAT</p></div></div>
      <div class="map-embed">
        <iframe loading="lazy" title="IPF / SECZim location"
          src="https://www.google.com/maps?q=2+Hendrikz+Way+Avondale+Harare&output=embed"></iframe>
      </div>
    </div>

    <div class="form-card">
      <h3>Send an enquiry</h3>
      <p style="color:var(--text-soft);margin-bottom:24px">We respond to investor enquiries within two working days.</p>
      <form data-demo-form>
        <div class="field-row">
          <div class="field"><label for="fn">Full name</label><input id="fn" type="text" placeholder="Your name" required></div>
          <div class="field"><label for="em">Email</label><input id="em" type="email" placeholder="you@email.com" required></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="ph">Phone</label><input id="ph" type="tel" placeholder="+263..."></div>
          <div class="field"><label for="tp">Topic</label>
            <select id="tp"><option>General enquiry</option><option>New compensation claim</option><option>Existing claim status</option><option>Investor awareness</option><option>Other</option></select></div>
        </div>
        <div class="field"><label for="msg">Message</label><textarea id="msg" placeholder="How can the Fund help you?" required></textarea></div>
        <button class="btn btn-primary btn-lg w-full" type="submit"><i class="fa-solid fa-paper-plane"></i> Send enquiry</button>
        <p data-form-note class="form-note"></p>
      </form>
    </div>
  </div>
</div></section>

<section class="section section-alt"><div class="container">
  <div class="section-head center">
    <span class="eyebrow" style="justify-content:center">Before you write</span>
    <h2>Frequently asked</h2>
  </div>
  <div class="faq">
    <details><summary>Who can claim from the Fund?</summary><p>Investors who have directly incurred losses because of malpractice by a licensed contributor, or where a contributor has become insolvent, may be eligible under the Fund's rules.</p></details>
    <details><summary>What documents do I need?</summary><p>Typically proof of your investment relationship and evidence of the loss. The online claim form lets you upload PDFs and images directly.</p></details>
    <details><summary>How long does a claim take?</summary><p>Timelines depend on the complexity of the claim and verification required. You can follow progress at any time using your claim reference number.</p></details>
    <details><summary>Who administers the Fund?</summary><p>The Investor Protection Board, appointed under section 86C of the Securities and Exchange Act, with secretariat support from SECZim.</p></details>
  </div>
</div></section>`;

const BODIES = { home: HOME_BODY, about: ABOUT_BODY, contact: CONTACT_BODY };

// Build a full concept page
function renderPage(pageKey, conceptId) {
  const c = CONCEPTS[conceptId];
  const opts = { conceptId, conceptLabel: c.label, currentPage: pageKey };
  const title = `${site.name} — ${pageKey[0].toUpperCase() + pageKey.slice(1)}`;
  const body = ejs.render(BODIES[pageKey], { conceptId, site });
  return HEAD(title, c.theme, pageKey) + header(opts) + body + footer(opts);
}

// Gallery (landing page)
function renderGallery() {
  const letters = ['', 'A', 'B', 'C'];
  const pageMeta = [
    { key: 'home',    icon: 'fa-house',       label: 'Home page' },
    { key: 'about',   icon: 'fa-circle-info', label: 'About Us page' },
    { key: 'contact', icon: 'fa-envelope',    label: 'Contact Us page' }
  ];
  let blocks = '';
  for (const pm of pageMeta) {
    let row = '';
    for (const id of Object.keys(CONCEPTS)) {
      const c = CONCEPTS[id];
      row += `
        <div class="preview">
          <div class="frame"><iframe src="/c/${id}/${pm.key}" loading="lazy" title="${c.label} ${pm.label}"></iframe></div>
          <div class="pv-foot"><span>${c.label}</span><a href="/c/${id}/${pm.key}" target="_blank">Open <i class="fa-solid fa-arrow-right"></i></a></div>
        </div>`;
    }
    blocks += `
      <div class="concept-block">
        <h2 class="block-head"><i class="fa-solid ${pm.icon}"></i> ${pm.label} <span class="tag">3 concepts</span></h2>
        <div class="concept-row">${row}</div>
      </div>`;
  }
  return HEAD(`IPF Design Concepts — ${site.rfq}`, 'theme-navy', 'home', 'gallery-body') + `
<header class="nav"><div class="nav-inner">
  <a class="brand" href="/">
    <img class="brand-seal" src="/images/seal.svg" alt="IPF seal">
    <span class="brand-text"><strong>IPF Design Submission</strong><span>${site.rfq}</span></span>
  </a>
  <div class="nav-cta">
    <a class="btn btn-primary btn-sm" href="${site.parentUrl}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> SECZim</a>
  </div>
</div></header>
<section class="hero"><div class="hero-inner hero-inner-narrow">
  <div>
    <span class="eyebrow">Suggested website designs</span>
    <h1>Investor Protection Fund — proposed digital identity.</h1>
    <p>Three design concepts for each required page — Home, About Us and Contact Us — prepared for the Securities and Exchange Commission of Zimbabwe under ${site.rfq}. Open any concept to explore the full, responsive site; use the switcher at the top of each page to compare designs instantly.</p>
  </div>
</div></section>
<main class="section"><div class="container">${blocks}</div></main>
<footer class="footer"><div class="container">
  <div class="footer-bottom" style="border:0;margin:0;padding:0">
    <span>© 2026 · Concept submission for the Investor Protection Fund</span>
    <span class="footer-credit">Designed &amp; developed by <a href="https://www.tech24group.com" target="_blank" rel="noopener">Tech24 Group</a> · ${site.rfq}</span>
  </div>
</div></footer>
<script src="/js/main.js"></script>
</body></html>`;
}

function render404() {
  return HEAD('Page not found', 'theme-navy', 'home')
    + header({})
    + `<section class="section" style="text-align:center;padding:120px 0"><div class="container">
        <span class="eyebrow" style="justify-content:center">404</span>
        <h1>Page not found</h1>
        <p class="lead mx-auto">That page isn't part of this concept submission.</p>
        <a class="btn btn-primary btn-lg" href="/"><i class="fa-solid fa-grip"></i> View all concepts</a>
      </div></section>`
    + footer({});
}

// ------------------------------------------------------------
//  ROUTES
// ------------------------------------------------------------
app.get('/', (req, res) => res.send(renderGallery()));

app.get('/c/:concept/:page', (req, res, next) => {
  const { concept, page } = req.params;
  if (!CONCEPTS[concept] || !PAGES.includes(page)) return next();
  res.send(renderPage(page, concept));
});

app.get('/c/:concept', (req, res) => {
  if (CONCEPTS[req.params.concept]) return res.redirect(`/c/${req.params.concept}/home`);
  res.redirect('/');
});

app.use((req, res) => res.status(404).send(render404()));

// ------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`\n  IPF concept site running  →  http://localhost:${PORT}`);
  console.log(`  One link, three designs:`);
  console.log(`    Concept A  /c/1/home`);
  console.log(`    Concept B  /c/2/home`);
  console.log(`    Concept C  /c/3/home\n`);
});
