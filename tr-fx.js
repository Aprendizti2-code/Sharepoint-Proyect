(() => {
  const TR_FX_ENABLED = true;
  const selectors = {
    card: '.feature-card, .area-card, .eco-tool, .fmt-btn-card, .news-item, .widget, .ti-quick-card, .ti-guide-card, .ti-service',
    tilt: '.feature-card',
    icon: '.area-head > .material-symbols-outlined, .card-icon-mimic > span, .fmt-btn-card > .material-symbols-outlined, .eco-icon, .ti-quick-icon > span, .ti-service-icon > span, .w-icon-title > span',
    button: '.nav-btn-highlight, .area-ti-go[href], .banner-btn-mimic, .news-dialog-cta, .ti-btn-primary',
    link: '.view-all, .ti-view-all, .ti-guide-cta, .news-btn-expand, .ti-arrow, .ti-panel-foot > a',
    search: '.search, .fmt-search-box',
    status: '.area-ti-soon > span, .ti-pending-chip > .material-symbols-outlined',
    header: '.mainnav, .ti-nav',
    'nav-item': '.navlinks > a, .navlinks > .dropdown > .dropdown-toggle'
  };

  function init() {
    const root = document.querySelector('[data-tr-fx]');
    if (!TR_FX_ENABLED || !root || root.classList.contains('tr-fx-root')) return;

    const standalone = root === document.body;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    const cards = new WeakSet();
    const ease = 'cubic-bezier(.2,.8,.2,1)';
    const header = root.querySelector('.tr-fx-header, ' + selectors.header);
    const progress = decoration('tr-fx-progress');
    progress.hidden = true;
    root.append(progress);
    root.classList.add('tr-fx-root');
    if (standalone) document.documentElement.classList.add('tr-fx-scroll');

    const reveal = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
      const groups = new Map();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const card = entry.target;
        reveal.unobserve(card);
        if (motion.matches || !card.animate || card.matches(':focus-within')) continue;
        const group = card.parentElement;
        const index = groups.get(group) || 0;
        groups.set(group, index + 1);
        const animation = card.animate([
          { translate: '0 12px', opacity: .65 },
          { translate: '0 0', opacity: 1 }
        ], { duration: 270, delay: Math.min(index, 3) * 70, easing: ease, fill: 'backwards' });
        motion.addEventListener('change', cancel, { once: true });
        card.addEventListener('focusin', cancel, { once: true });
        function cancel() { animation.cancel(); }
        const cleanup = () => {
          motion.removeEventListener('change', cancel);
          card.removeEventListener('focusin', cancel);
        };
        animation.onfinish = cleanup;
        animation.oncancel = cleanup;
      }
    }, { threshold: .08 });

    function decoration(className) {
      const node = document.createElement('span');
      node.className = className;
      node.setAttribute('aria-hidden', 'true');
      return node;
    }

    function prepare(node) {
      for (const [role, selector] of Object.entries(selectors)) {
        const target = '.tr-fx-' + role + ', ' + selector;
        const matches = [...node.querySelectorAll(target)];
        if (node !== root && node.matches(target)) matches.unshift(node);
        for (const element of matches) {
          const className = 'tr-fx-' + role;
          if (role === 'card' && !cards.has(element)) {
            cards.add(element);
            if (!element.querySelector(':scope > .tr-fx-light')) element.append(decoration('tr-fx-light'));
            const tone = element.querySelector('[style*="--qi:"], [style*="--sa:"], [style*="--tag-color:"]');
            if (tone) {
              const style = tone.style;
              const color = ['--qi', '--sa', '--tag-color'].map(name => style.getPropertyValue(name)).find(Boolean);
              if (color) element.style.setProperty('--tr-fx-color', color);
            }
            reveal && reveal.observe(element);
          }
          if (['card', 'button', 'link', 'nav-item'].includes(role) &&
              getComputedStyle(element).position === 'static') {
            element.classList.add('tr-fx-position');
          }
          element.classList.add(className);
          if (role === 'link') {
            element.querySelectorAll('.material-symbols-outlined').forEach(arrow => arrow.classList.add('tr-fx-arrow'));
          }
        }
      }
    }

    prepare(root);
    new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === 1 && !node.matches('.tr-fx-light')) prepare(node);
        }
        for (const node of record.removedNodes) {
          if (node.nodeType !== 1 || root.contains(node)) continue;
          if (cards.delete(node) && reveal) reveal.unobserve(node);
          node.querySelectorAll('.tr-fx-card').forEach(card => {
            cards.delete(card);
            if (reveal) reveal.unobserve(card);
          });
          if (active && node.contains(active)) resetPointer();
        }
      }
      queueScroll();
    }).observe(root, { childList: true, subtree: true });

    let active, sample, pointerFrame, scrollFrame;

    function resetPointer() {
      if (!active) return;
      active.classList.remove('tr-fx-tracking');
      active.style.removeProperty('--tr-fx-rx');
      active.style.removeProperty('--tr-fx-ry');
      active = null;
    }

    function drawPointer() {
      pointerFrame = 0;
      const card = sample.target.closest('.tr-fx-card');
      if (card !== active) resetPointer();
      if (!card || !root.contains(card) || motion.matches || !finePointer.matches) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.min(1, Math.max(0, (sample.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (sample.clientY - rect.top) / rect.height));
      card.style.setProperty('--mx', x * 100 + '%');
      card.style.setProperty('--my', y * 100 + '%');
      if (card.classList.contains('tr-fx-tilt')) {
        card.style.setProperty('--tr-fx-rx', (0.5 - y) * 5 + 'deg');
        card.style.setProperty('--tr-fx-ry', (x - 0.5) * 5 + 'deg');
      }
      card.classList.add('tr-fx-tracking');
      active = card;
    }

    root.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || motion.matches || !finePointer.matches) return;
      sample = event;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(drawPointer);
    }, { passive: true });

    function stopPointer() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      resetPointer();
    }

    root.addEventListener('pointerleave', stopPointer);
    root.addEventListener('pointercancel', stopPointer);
    finePointer.addEventListener('change', stopPointer);
    motion.addEventListener('change', stopPointer);

    function queueScroll() {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        const viewport = document.documentElement.clientHeight;
        const bounds = root.getBoundingClientRect();
        const length = (standalone ? document.scrollingElement.scrollHeight : bounds.height) - viewport;
        const offset = standalone ? window.scrollY : -bounds.top;
        if (header) header.classList.toggle('tr-fx-glass', offset > 8 && header.getBoundingClientRect().top <= 1);
        progress.hidden = length < viewport * .25 || offset < 0 || offset > length + viewport;
        progress.style.setProperty('--tr-fx-progress', length > 0 ? Math.min(1, Math.max(0, offset / length)) : 0);
      });
    }

    window.addEventListener('scroll', queueScroll, { passive: true });
    window.addEventListener('resize', queueScroll, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(queueScroll).observe(root);
    queueScroll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
