(function () {
  'use strict';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function textEl(tag, text, cls) {
    var e = el(tag, cls);
    e.textContent = text;
    return e;
  }

  function formatValue(metric) {
    var v = metric.value;
    switch (metric.format) {
      case 'percent':
        return Math.round(v * 100) + '%';
      case 'currency':
        // Assume CNY for this resume
        return '¥' + Number(v).toLocaleString('en');
      default:
        return String(v);
    }
  }

  function createProgressBar(pct, label) {
    var container = el('div', 'metric metric--bar', {
      role: 'progressbar',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': String(Math.round(pct * 100)),
      'aria-label': label || 'progress'
    });
    var track = el('div', 'metric__bar-track');
    var fill = el('div', 'metric__bar-fill');
    fill.style.width = Math.max(0, Math.min(100, pct * 100)) + '%';
    var value = textEl('span', Math.round(pct * 100) + '%', 'metric__value');
    container.appendChild(track);
    track.appendChild(fill);
    container.appendChild(value);
    return container;
  }

  function createRadial(pct, label) {
    var size = 84;
    var stroke = 10;
    var r = (size - stroke) / 2;
    var c = 2 * Math.PI * r;
    var dash = Math.max(0, Math.min(1, pct)) * c;

    var wrapper = el('div', 'metric metric--radial', { 'aria-label': label || 'radial metric' });
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);

    var bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bg.setAttribute('cx', size / 2);
    bg.setAttribute('cy', size / 2);
    bg.setAttribute('r', r);
    bg.setAttribute('class', 'radial__bg');
    bg.setAttribute('stroke-width', stroke);
    bg.setAttribute('fill', 'none');

    var fg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    fg.setAttribute('cx', size / 2);
    fg.setAttribute('cy', size / 2);
    fg.setAttribute('r', r);
    fg.setAttribute('class', 'radial__fg');
    fg.setAttribute('stroke-width', stroke);
    fg.setAttribute('fill', 'none');
    fg.setAttribute('stroke-dasharray', dash + ' ' + (c - dash));
    fg.setAttribute('transform', 'rotate(-90 ' + (size/2) + ' ' + (size/2) + ')');

    var txt = textEl('div', Math.round(pct * 100) + '%', 'radial__text');

    svg.appendChild(bg);
    svg.appendChild(fg);
    wrapper.appendChild(svg);
    wrapper.appendChild(txt);

    return wrapper;
  }

  function createBadge(text, label) {
    var badge = el('div', 'metric metric--badge', { 'aria-label': label || 'metric badge' });
    badge.textContent = text;
    return badge;
  }

  function metricComponent(metric) {
    var pct = metric.format === 'percent' ? metric.value : undefined;
    var label = metric.label + ': ' + formatValue(metric);
    var box = el('div', 'metric-box');
    box.appendChild(textEl('div', metric.label, 'metric__label'));
    var viz;
    if (metric.viz === 'radial' && typeof pct === 'number') viz = createRadial(pct, metric.label);
    else if (metric.viz === 'bar' && typeof pct === 'number') viz = createProgressBar(pct, metric.label);
    else viz = createBadge(formatValue(metric), metric.label);
    box.appendChild(viz);
    return box;
  }

  function experienceCard(exp) {
    var card = el('article', 'experience-card');
    card.appendChild(textEl('h3', exp.title, 'experience-card__title'));

    var meta = el('p', 'experience-card__meta');
    var time = el('time', '');
    time.setAttribute('datetime', exp.start + '/' + (exp.end || 'present'));
    time.textContent = exp.start + ' – ' + (exp.end || 'Present');
    meta.appendChild(textEl('span', exp.company, 'experience-card__company'));
    meta.appendChild(textEl('span', ' · ', 'sep'));
    meta.appendChild(textEl('span', exp.role, 'experience-card__role'));
    meta.appendChild(textEl('span', ' · ', 'sep'));
    meta.appendChild(time);
    card.appendChild(meta);

    if (exp.description) card.appendChild(textEl('p', exp.description, 'experience-card__desc'));

    if (Array.isArray(exp.responsibilities) && exp.responsibilities.length) {
      var ul = el('ul', 'experience-card__resp');
      exp.responsibilities.forEach(function (r) { ul.appendChild(textEl('li', r)); });
      card.appendChild(ul);
    }

    if (Array.isArray(exp.highlights) && exp.highlights.length) {
      var hl = el('ul', 'experience-card__highlights');
      exp.highlights.forEach(function (h) { hl.appendChild(textEl('li', h)); });
      card.appendChild(hl);
    }

    if (Array.isArray(exp.kpis) && exp.kpis.length) {
      var metrics = el('div', 'experience-card__metrics');
      exp.kpis.forEach(function (m) { metrics.appendChild(metricComponent(m)); });
      card.appendChild(metrics);
    }

    return card;
  }

  function timelineItem(exp) {
    var li = el('li', 'timeline__item');
    var marker = el('div', 'timeline__marker', { 'aria-hidden': 'true' });
    var content = el('div', 'timeline__content');

    var title = el('div', 'timeline__title');
    title.appendChild(textEl('strong', exp.title));
    title.appendChild(textEl('span', ' — ' + exp.company, 'timeline__company'));

    var t = el('div', 'timeline__time');
    var start = el('time'); start.setAttribute('datetime', exp.start); start.textContent = exp.start;
    var end = el('time'); end.setAttribute('datetime', exp.end || 'present'); end.textContent = (exp.end || 'Present');
    t.appendChild(start);
    t.appendChild(textEl('span', ' → ', 'sep'));
    t.appendChild(end);

    content.appendChild(title);
    content.appendChild(t);

    li.appendChild(marker);
    li.appendChild(content);
    return li;
  }

  function byStartAsc(a, b) { return (a.start || '').localeCompare(b.start || ''); }

  function renderCareer(data) {
    var root = document.getElementById('career-experience');
    if (!root) {
      // create if missing
      root = el('section', 'career');
      root.id = 'career-experience';
      document.body.appendChild(root);
    }

    var heading = $('#career-heading', root) || textEl('h2', 'Professional Experience', null);
    heading.id = 'career-heading';
    if (!heading.parentNode) root.appendChild(heading);

    var summary = $('.career-summary', root) || el('div', 'career-summary');
    summary.textContent = (data.overview && data.overview.summary) || '';
    if (!summary.parentNode) root.appendChild(summary);

    var summaryMetrics = $('.career-summary-metrics', root) || el('div', 'career-summary-metrics');
    summaryMetrics.innerHTML = '';
    (data.summaryKpis || []).forEach(function (m) { summaryMetrics.appendChild(metricComponent(m)); });
    if (!summaryMetrics.parentNode) root.appendChild(summaryMetrics);

    var timeline = $('.career-timeline', root) || el('ol', 'career-timeline');
    timeline.innerHTML = '';
    var cards = $('.career-cards', root) || el('div', 'career-cards');
    cards.innerHTML = '';

    var exps = (data.experiences || []).slice().sort(byStartAsc);
    exps.forEach(function (e) {
      timeline.appendChild(timelineItem(e));
      cards.appendChild(experienceCard(e));
    });

    if (!timeline.parentNode) root.appendChild(timeline);
    if (!cards.parentNode) root.appendChild(cards);
  }

  function getDataPath() {
    var scriptEl = document.currentScript || document.querySelector('script[src*="career.js"]');
    if (scriptEl && scriptEl.dataset && scriptEl.dataset.careerJson) return scriptEl.dataset.careerJson;
    // fallbacks to try in order
    var tries = [
      '/data/career.json',
      'data/career.json',
      '../data/career.json',
      '../../data/career.json'
    ];
    return tries[0];
  }

  function loadData(path) {
    return fetch(path, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function tryLoad(paths) {
    return paths.reduce(function (p, path) {
      return p.catch(function () { return loadData(path); });
    }, loadData(paths[0]));
  }

  function init() {
    var primary = getDataPath();
    var candidates = [primary, '/data/career.json', 'data/career.json', '../data/career.json', '../../data/career.json'];

    tryLoad(candidates).then(renderCareer).catch(function (err) {
      console.error('Failed to load career data', err);
      var root = document.getElementById('career-experience');
      if (root) {
        var errEl = el('p', 'career-error');
        errEl.textContent = 'Failed to load professional experience data.';
        root.appendChild(errEl);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
