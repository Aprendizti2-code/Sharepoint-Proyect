// El alto del documento incluye el espacio sobrante del iframe. Medir el
// final del contenido permite que SharePoint también reduzca el marco.
(() => {
  'use strict';
  if (window.parent === window) return;
  document.documentElement.classList.add('tr-embedded');
  const end = document.querySelector('footer[role="contentinfo"]') || document.body;
  // La ruta del iframe padre sigue apuntando a Inicio al navegar por el menú.
  const page = location.pathname.replace(/^\/(?:Sharepoint-Proyect\/)?/i, '').replace(/\/$/, '/index.html') || 'index.html';
  let previous = 0;
  if (!window.frameElement) {
    window.parent.postMessage({ tranes: 1, page, version: 3 }, '*');
  }

  function resize() {
    const height = Math.ceil(end.getBoundingClientRect().bottom + window.scrollY);
    if (height <= 0 || height === previous) return;
    previous = height;

    // frameElement solo está disponible cuando ambos documentos comparten origen.
    const frame = window.frameElement;
    if (frame) {
      frame.style.minHeight = '0';
      frame.style.height = height + 'px';
    } else {
      window.parent.postMessage({ tranes: 1, page, height, version: 3 }, '*');
    }
  }

  // El editor puede ejecutar el bloque del padre después de cargar el iframe.
  window.addEventListener('message', event => {
    if (event.source !== window.parent || !event.data || event.data.tranes !== 'measure') return;
    previous = 0;
    resize();
  });

  if (window.ResizeObserver) {
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    observer.observe(end);
  }
  window.addEventListener('load', resize);
  window.addEventListener('pageshow', () => {
    previous = 0;
    resize();
  });
  window.addEventListener('resize', resize);
  if (document.fonts) document.fonts.ready.then(resize);
  resize();
})();
