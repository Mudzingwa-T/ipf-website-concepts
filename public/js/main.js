// IPF concept site — light interactivity only (no backend; demo behaviour)
document.addEventListener('click', function (e) {
  const t = e.target.closest('.nav-toggle');
  if (t) {
    const links = document.querySelector('.nav-links');
    if (!links) return;
    const open = links.style.display === 'flex';
    links.style.display = open ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '64px';
    links.style.right = '16px';
    links.style.background = 'var(--white)';
    links.style.padding = '18px 22px';
    links.style.borderRadius = '14px';
    links.style.boxShadow = 'var(--shadow-md)';
    links.style.gap = '14px';
  }
});

// Demo form handler — concept only, does not submit anywhere
document.addEventListener('submit', function (e) {
  if (e.target.matches('[data-demo-form]')) {
    e.preventDefault();
    const note = e.target.querySelector('[data-form-note]');
    if (note) {
      note.textContent = 'Demo only — in the live system this would be securely submitted and a reference number generated.';
      note.style.display = 'block';
      e.target.reset();
    }
  }
});

// ============================================================
//  HERO CAROUSEL — auto-advancing, with arrows, dots, swipe
// ============================================================
(function () {
  const root = document.getElementById('heroCarousel');
  if (!root) return;
  const slides = Array.from(root.querySelectorAll('.slide'));
  const dots   = Array.from(root.querySelectorAll('[data-carousel-dot]'));
  let i = 0, timer = null;
  const DELAY = 6000;

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
    dots.forEach((d, idx) => d.classList.toggle('is-active', idx === i));
  }
  function next() { show(i + 1); }
  function prev() { show(i - 1); }
  function start() { stop(); timer = setInterval(next, DELAY); }
  function stop()  { if (timer) clearInterval(timer); }

  root.querySelector('[data-carousel-next]')?.addEventListener('click', () => { next(); start(); });
  root.querySelector('[data-carousel-prev]')?.addEventListener('click', () => { prev(); start(); });
  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.carouselDot); start(); }));

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  // Touch swipe
  let x0 = null;
  root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); start(); }
    x0 = null;
  }, { passive: true });

  // Respect reduced motion
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
})();
