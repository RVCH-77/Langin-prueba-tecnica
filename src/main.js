import './style.css';
import {
  Check,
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
