(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.cx-domain,.cx-library-grid>a,.cx-evidence>div,.cx-intro-grid,.cx-section-head,.cx-method-grid,.cx-band-inner,.cx-question-copy');
  targets.forEach((el) => { el.classList.add('cx-reveal'); });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('cx-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  targets.forEach((el) => observer.observe(el));
})();
