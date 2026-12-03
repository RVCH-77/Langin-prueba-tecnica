import {
  Check,
  ChevronLeft,
  ChevronRight,
  createIcons,
  Dumbbell,
  Leaf,
  Menu,
  Send,
  ShoppingCart,
  X,
  Zap,
} from 'lucide';

// 0. Inicializar íconos de Lucide (tree-shaking: solo los íconos usados)
createIcons({
  icons: {
    Check,
    ChevronLeft,
    ChevronRight,
    Dumbbell,
    Leaf,
    Menu,
    Send,
    ShoppingCart,
    X,
    Zap,
  },
});

// 1. Año actual dinámico en el footer
const yearEl = document.querySelector('#current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// 2. Menú móvil (botón hamburguesa)
const menuToggle = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const iconHamburger = document.querySelector('#icon-hamburger');
const iconClose = document.querySelector('#icon-close');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

function setMobileMenuOpen(isOpen) {
  if (!mobileMenu || !menuToggle) return;
  mobileMenu.classList.toggle('hidden', !isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  iconHamburger?.classList.toggle('hidden', isOpen);
  iconClose?.classList.toggle('hidden', !isOpen);
}

menuToggle?.addEventListener('click', () => {
  const isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMobileMenuOpen(!isCurrentlyOpen);
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => setMobileMenuOpen(false));
});

// 3. Modo oscuro (Tailwind dark:)
const themeToggle = document.querySelector('#theme-toggle');
const themeIconMoon = document.querySelector('#theme-icon-moon');
const themeIconSun = document.querySelector('#theme-icon-sun');

function syncThemeIcon() {
  const isDark = document.documentElement.classList.contains('dark');
  themeIconMoon?.classList.toggle('hidden', isDark);
  themeIconSun?.classList.toggle('hidden', !isDark);
}

syncThemeIcon();

themeToggle?.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  syncThemeIcon();
});

// 4. Modal "Producto agregado al carrito"
const addToCartBtn = document.querySelector('#add-to-cart-btn');
const cartModal = document.querySelector('#cart-modal');
const closeModalBtn = document.querySelector('#close-modal-btn');

function openCartModal() {
  if (!cartModal) return;
  cartModal.classList.remove('hidden');
  cartModal.classList.add('flex');
  closeModalBtn?.focus();
}

function closeCartModal() {
  if (!cartModal) return;
  cartModal.classList.add('hidden');
  cartModal.classList.remove('flex');
}

addToCartBtn?.addEventListener('click', openCartModal);
closeModalBtn?.addEventListener('click', closeCartModal);

cartModal?.addEventListener('click', (event) => {
  if (event.target === cartModal) {
    closeCartModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && cartModal && !cartModal.classList.contains('hidden')) {
    closeCartModal();
  }
});

// 5. Formulario de contacto (validación nativa HTML5 + mensaje de confirmación)
const contactForm = document.querySelector('#contact-form');
const contactFeedback = document.querySelector('#contact-feedback');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  contactFeedback?.classList.remove('hidden');
  contactForm.reset();

  setTimeout(() => {
    contactFeedback?.classList.add('hidden');
  }, 5000);
});

// 6. Carrusel de beneficios en móvil (swipe + flechas + indicadores)
const slider = document.querySelector('#beneficios-slider');
const slides = slider ? Array.from(slider.querySelectorAll('[data-slide]')) : [];
const sliderDots = Array.from(document.querySelectorAll('.slider-dot'));
const sliderPrev = document.querySelector('#slider-prev');
const sliderNext = document.querySelector('#slider-next');

let activeSlide = 0;

function updateSliderDots(index) {
  activeSlide = index;
  sliderDots.forEach((dot, i) => {
    const isActive = i === index;
    dot.setAttribute('aria-current', String(isActive));
    dot.classList.toggle('w-6', isActive);
    dot.classList.toggle('bg-amber-600', isActive);
    dot.classList.toggle('dark:bg-amber-400', isActive);
    dot.classList.toggle('w-2.5', !isActive);
    dot.classList.toggle('bg-stone-300', !isActive);
    dot.classList.toggle('dark:bg-stone-700', !isActive);
  });
}

function goToSlide(index) {
  if (!slider || slides.length === 0) return;
  const wrapped = (index + slides.length) % slides.length;
  const target = slides[wrapped];
  slider.scrollTo({
    left: target.offsetLeft - slider.offsetLeft,
    behavior: 'smooth',
  });
  updateSliderDots(wrapped);
}

sliderPrev?.addEventListener('click', () => goToSlide(activeSlide - 1));
sliderNext?.addEventListener('click', () => goToSlide(activeSlide + 1));

sliderDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const index = Number(dot.getAttribute('data-dot'));
    if (!Number.isNaN(index)) goToSlide(index);
  });
});

let scrollRaf = 0;
slider?.addEventListener('scroll', () => {
  if (scrollRaf) cancelAnimationFrame(scrollRaf);
  scrollRaf = requestAnimationFrame(() => {
    const center = slider.scrollLeft + slider.clientWidth / 2;
    let closest = 0;
    let minDistance = Infinity;
    slides.forEach((slide, i) => {
      const slideCenter = slide.offsetLeft - slider.offsetLeft + slide.clientWidth / 2;
      const distance = Math.abs(center - slideCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closest = i;
      }
    });
    if (closest !== activeSlide) {
      updateSliderDots(closest);
    }
  });
});

// 7. Animación de contadores al entrar a la página (Hero stats)
const counterEls = document.querySelectorAll('[data-counter-to]');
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

if (counterEls.length > 0) {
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

// 8. Aparición elegante dígito por dígito para el precio ($599)
const priceRevealEl = document.querySelector('[data-price-reveal]');
if (priceRevealEl) {
  const text = priceRevealEl.getAttribute('data-price-reveal') ?? priceRevealEl.textContent ?? '';
  if (!prefersReducedMotion && text.length > 0) {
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
}
