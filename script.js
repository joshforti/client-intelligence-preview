// Lightweight scroll reveal + nav scroll state.
(function () {
  // Add reveal class to direct children of long sections that should fade in.
  const targets = document.querySelectorAll(
    '.feature-row, .trio__card, .grid-4__card, .stack__list li, .tech__card, .who__card, .compare__row, .plan, .faq__item, .hero__shot'
  );
  targets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('is-visible'));
  }

  // Nav scroll effect
  const nav = document.getElementById('nav');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    if (nav) {
      nav.style.boxShadow = y > 8 ? '0 1px 0 rgba(15,15,16,0.06)' : 'none';
    }
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();
