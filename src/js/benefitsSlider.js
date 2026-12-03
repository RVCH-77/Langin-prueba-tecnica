export function initBenefitsSlider() {
  const slider = document.querySelector('#beneficios-slider');
  const slides = slider ? Array.from(slider.querySelectorAll('[data-slide]')) : [];
  const sliderDots = Array.from(document.querySelectorAll('.slider-dot'));
  const sliderPrev = document.querySelector('#slider-prev');
  const sliderNext = document.querySelector('#slider-next');

  if (!slider || slides.length === 0) return;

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
  slider.addEventListener('scroll', () => {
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
}
