const revealItems = document.querySelectorAll('[data-reveal]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const siteLoader = document.querySelector('[data-site-loader]');

if (siteLoader) {
  document.documentElement.classList.add('loader-running');
  window.setTimeout(() => {
    siteLoader.hidden = true;
    document.documentElement.classList.remove('loader-running');
  }, prefersReducedMotion ? 650 : 1800);
}

if (revealItems.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
  document.documentElement.classList.add('motion-ready');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -32px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
}
