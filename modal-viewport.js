// La ventana del iframe puede medir varios miles de píxeles. El navegador
// conoce su intersección con SharePoint incluso cuando los dominios difieren.
(function () {
  'use strict';
  if (window.parent === window || !window.IntersectionObserver) return;

  function bindModal(overlay) {
    const panel = overlay.firstElementChild;
    const body = panel.querySelector('.news-dialog-body, .ti-dialog-body, .pub-dialog-body');
    let returnFocus;
    const marker = document.createElement('span');
    marker.className = 'tr-modal-marker';
    marker.setAttribute('aria-hidden', 'true');
    overlay.appendChild(marker);

    // Al desplazar SharePoint puede cambiar la posición sin cambiar el
    // porcentaje visible del fondo. Detectar cuándo se sale el área anterior.
    const movement = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 1 && overlay.hasAttribute('data-tr-visible')) {
        measure.unobserve(overlay);
        measure.observe(overlay);
      }
    }, { threshold: 1 });

    const measure = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      if (!overlay.matches('.is-active, .open')) return;
      const box = entry.boundingClientRect;
      const view = entry.intersectionRect;
      movement.disconnect();
      if (!view.width || !view.height) {
        overlay.removeAttribute('data-tr-visible');
        return;
      }

      const edges = [view.top - box.top, box.right - view.right,
        box.bottom - view.bottom, view.left - box.left];
      const inset = gap => edges.map(edge => (Math.max(0, edge) + gap) + 'px').join(' ');
      // Mantener el fondo a pantalla completa y centrar con flex/grid en
      // su parte visible. Un píxel interior evita errores de redondeo al hacer zoom.
      overlay.style.padding = inset(Math.min(20, view.height / 20, view.width / 24));
      marker.style.inset = inset(Math.min(1, view.height / 4, view.width / 4));
      if (!overlay.hasAttribute('data-tr-visible')) {
        overlay.setAttribute('data-tr-visible', '');
        // Hay guías con dos cabeceras alternativas. Enfocar solo la visible.
        if (!overlay.contains(document.activeElement)) {
          const close = Array.from(panel.querySelectorAll('button')).find(btn => btn.getClientRects().length);
          if (close) close.focus({ preventScroll: true });
        }
      }
      movement.observe(marker);
    }, {
      // Detectar también ampliaciones de la ventana que no recortan el marcador.
      threshold: Array.from({ length: 1001 }, (_, i) => i / 1000)
    });

    function sync() {
      if (overlay.matches('.is-active, .open')) {
        returnFocus = overlay.contains(document.activeElement) ? null : document.activeElement;
        panel.scrollTop = 0;
        if (body) body.scrollTop = 0;
        measure.observe(overlay);
      } else {
        measure.disconnect();
        movement.disconnect();
        overlay.removeAttribute('data-tr-visible');
        overlay.style.removeProperty('padding');
        if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
        returnFocus = null;
      }
    }

    overlay.classList.add('tr-embedded-modal');
    new MutationObserver(sync).observe(overlay, { attributes: true, attributeFilter: ['class'] });
    sync();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[role="dialog"][aria-modal="true"]').forEach(bindModal);
  });
})();
