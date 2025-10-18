function revealElements(elements, observer) {
  elements.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  });
}

export function initAnimations() {
  const animatedElements = Array.from(document.querySelectorAll('[data-animate]'));

  if (!animatedElements.length) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    animatedElements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(revealElements, {
    threshold: 0.2,
    rootMargin: '0px 0px -10% 0px'
  });

  animatedElements.forEach((element) => observer.observe(element));
}

export function registerAnimation(target) {
  if (!target) {
    return;
  }

  if (!('IntersectionObserver' in window)) {
    target.classList.add('is-visible');
    return;
  }

  const observer = new IntersectionObserver(revealElements, {
    threshold: 0.25
  });

  observer.observe(target);
}
