export function initCartModal() {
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
}
