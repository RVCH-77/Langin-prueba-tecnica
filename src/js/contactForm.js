export function initContactForm() {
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
}
