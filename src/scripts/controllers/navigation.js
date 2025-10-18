const MOBILE_BREAKPOINT = 832;

function setActiveLink(links, activeId) {
  links.forEach((link) => {
    const linkKey = link.dataset.navLink;
    if (!linkKey) return;

    if (linkKey === activeId) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    }
  });
}

function toggleNav(nav, toggleButton, isOpen) {
  if (!nav || !toggleButton) return;

  nav.setAttribute('data-open', String(isOpen));
  toggleButton.setAttribute('aria-expanded', String(isOpen));

  if (isOpen) {
    document.body.style.setProperty('overflow', 'hidden');
  } else {
    document.body.style.removeProperty('overflow');
  }
}

export function initNavigation() {
  const nav = document.querySelector('[data-nav]');
  const toggleButton = document.querySelector('[data-nav-toggle]');
  const pageId = document.body?.dataset?.page ?? '';
  const links = nav ? Array.from(nav.querySelectorAll('[data-nav-link]')) : [];

  if (!nav) {
    return;
  }

  setActiveLink(links, pageId);

  const closeNav = () => toggleNav(nav, toggleButton, false);
  const openNav = () => toggleNav(nav, toggleButton, true);

  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      const expanded = toggleButton.getAttribute('aria-expanded') === 'true';
      toggleNav(nav, toggleButton, !expanded);
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        closeNav();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= MOBILE_BREAKPOINT) {
      closeNav();
    }
  });

  window.addEventListener('keyup', (event) => {
    if (event.key === 'Escape') {
      closeNav();
    }
  });
}
