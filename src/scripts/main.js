import { initNavigation } from './controllers/navigation.js';
import { initLayout } from './controllers/layout.js';
import { initAnimations } from './utils/animation.js';

function ready(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback);
  } else {
    callback();
  }
}

ready(() => {
  initNavigation();
  initLayout();
  initAnimations();
});
