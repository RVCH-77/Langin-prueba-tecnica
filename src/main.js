import { initIcons } from './js/icons.js';
import { initFooterYear } from './js/footer.js';
import { initMobileMenu, initThemeToggle } from './js/navigation.js';
import { initCartModal } from './js/cartModal.js';
import { initContactForm } from './js/contactForm.js';
import { initBenefitsSlider } from './js/benefitsSlider.js';
import { initCounters, initPriceReveal } from './js/animations.js';

// 1. Inicializar íconos de Lucide antes de consultar elementos del DOM
initIcons();

// 2. Inicializar módulos interactivos de la landing page
initFooterYear();
initMobileMenu();
initThemeToggle();
initCartModal();
initContactForm();
initBenefitsSlider();
initCounters();
initPriceReveal();
