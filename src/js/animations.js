const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateCounter(el) {
  const from = Number(el.getAttribute('data-counter-from') ?? 0);
  const to = Number(el.getAttribute('data-counter-to') ?? 0);
  const prefix = el.getAttribute('data-counter-prefix') ?? '';
  const suffix = el.getAttribute('data-counter-suffix') ?? '';
  const duration = Number(el.getAttribute('data-counter-duration') ?? 1100);

  if (prefersReducedMotion) {
    el.textContent = `${prefix}${to}${suffix}`;
    return;
  }

  let startTime = null;

  function tick(now) {
    if (startTime === null) startTime = now;
    const progress = Math.max(0, Math.min((now - startTime) / duration, 1));
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (to - from) * eased);
    el.textContent = `${prefix}${current}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

export function initCounters() {
  const counterEls = document.querySelectorAll('[data-counter-to]');
  if (counterEls.length === 0) return;

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );

  counterEls.forEach((el) => counterObserver.observe(el));
}

export function initPriceReveal() {
  const priceRevealEl = document.querySelector('[data-price-reveal]');
  if (!priceRevealEl) return;

  const text = priceRevealEl.getAttribute('data-price-reveal') ?? priceRevealEl.textContent ?? '';
  if (prefersReducedMotion || text.length === 0) return;

  priceRevealEl.textContent = '';
  const chars = Array.from(text).map((char, index) => {
    const span = document.createElement('span');
    span.className = 'price-char';
    span.style.transitionDelay = `${index * 180}ms`;
    span.textContent = char;
    priceRevealEl.appendChild(span);
    return span;
  });

  const priceObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          chars.forEach((span) => span.classList.add('is-visible'));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );

  priceObserver.observe(priceRevealEl);
}
