export function initMobileMenu() {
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
}

export function initThemeToggle() {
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
}
