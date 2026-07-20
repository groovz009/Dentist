/* ============================================================
   Styled2Flex — Micro-interactions & Enhancements
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---- Subtle parallax on hero background ---- */
  const heroBg = document.querySelector('.hero__bg img');

  if (heroBg && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      heroBg.style.transform = `translateY(${scrollY * 0.25}px)`;
    }, { passive: true });
  }

  /* ---- Header shadow on scroll ---- */
  const header = document.getElementById('header');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.5)';
      } else {
        header.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  /* ---- Animate stat numbers on view (count-up) ---- */
  const statNumbers = document.querySelectorAll('.stats-card__number');

  const animateNumber = (el) => {
    const target = parseInt(el.textContent, 10);
    if (isNaN(target)) return;

    let current = 0;
    const duration = 800; // ms
    const startTime = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      current = Math.round(eased * target);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    el.textContent = '0';
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach((el) => observer.observe(el));
  }
});
