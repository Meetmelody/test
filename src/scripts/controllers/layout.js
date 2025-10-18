function updateHeaderHeight(header) {
  document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
}

function initHeaderObserver(header) {
  const sentinel = document.createElement('div');
  sentinel.setAttribute('data-header-sentinel', '');
  header.before(sentinel);

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      header.classList.toggle('is-condensed', !entry.isIntersecting);
    },
    { rootMargin: '-4px 0px 0px 0px' }
  );

  observer.observe(sentinel);
}

function updateYearTokens() {
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = currentYear;
  });
}

function handleHashFocus() {
  if (window.location.hash.length <= 1) {
    return;
  }

  const target = document.querySelector(window.location.hash);
  if (target) {
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
}

export function initLayout() {
  const header = document.querySelector('[data-header]');

  updateYearTokens();

  if (!header) {
    handleHashFocus();
    return;
  }

  updateHeaderHeight(header);
  initHeaderObserver(header);

  const resizeHandler = () => updateHeaderHeight(header);
  window.addEventListener('resize', resizeHandler);
  window.addEventListener('orientationchange', resizeHandler);

  window.addEventListener('hashchange', handleHashFocus);
  handleHashFocus();
}
