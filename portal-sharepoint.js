// Se ejecuta en Modern Script Editor. El iframe comunica la página activa
// porque su atributo src no cambia al navegar dentro de GitHub Pages.
(function () {
  'use strict';
  const origin = 'https://aprendizti2-code.github.io';
  const frame = document.getElementById('tranesPortal');
  if (!frame || new URL(frame.src).origin !== origin) return;
  if (frame.tranesDispose) frame.tranesDispose();

  // Altura temporal de escritorio. La medición final siempre tiene prioridad,
  // incluso si es menor que la referencia o se contrae una sección.
  const rules = new Map([
    ['index.html', 2520],
    ['ti-sistemas.html', 3650],
    ['gestion-humana.html', 3345],
    ['publicidad/index.html', 3240],
    ['financiera.html', 3350],
    ['admon-servicio.html', 3950],
    ['calendario.html', 820]
  ]);
  const sizes = new Map();
  let width, timer;

  function request() {
    if (!frame.isConnected) return dispose();
    if (frame.contentWindow) frame.contentWindow.postMessage({tranes: 'measure'}, origin);
  }

  function receive(event) {
    if (!frame.isConnected) return dispose();
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    const data = event.data;
    if (!data || data.tranes !== 1 || data.version !== 3) return;
    const valid = Number.isFinite(data.height) && data.height > 0 && data.height < 100000;
    if (!valid && !rules.has(data.page)) return;
    const page = rules.has(data.page) ? data.page : 'otra';
    const key = page + ':' + frame.clientWidth;
    if (valid) sizes.set(key, Math.ceil(data.height) + 55);
    const height = sizes.get(key) || rules.get(page);
    frame.style.setProperty('height', height + 'px', 'important');
    frame.dataset.tranesPage = page;
  }

  function loaded() {
    clearTimeout(timer);
    request();
    timer = setTimeout(request, 500);
  }

  const observer = new ResizeObserver(() => {
    if (width === frame.clientWidth) return;
    width = frame.clientWidth;
    request();
  });
  function dispose() {
    clearTimeout(timer);
    observer.disconnect();
    window.removeEventListener('message', receive);
    frame.removeEventListener('load', loaded);
  }
  frame.tranesDispose = dispose;
  window.addEventListener('message', receive);
  frame.addEventListener('load', loaded);
  observer.observe(frame);
  loaded();
})();
