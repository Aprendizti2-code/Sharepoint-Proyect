// file apunta a la copia local y sharePointPath al original en INFO TI.
(function () {
  'use strict';

  const groups = {
    solicitudes: 'Solicitudes',
    vinculacion: 'Vinculación',
    personal: 'Ingreso y retiro'
  };
  const documents = [
    { group: 'solicitudes', title: 'Solicitud de permisos', code: 'F-120', version: '00',
      file: 'F-120-solicitud-de-permisos.pdf',
      sharePointPath: ['SOLICITUD DE PERMISOS', 'TRANES', 'F-120 SOLICITUD DE PERMISOS TRANES (1).pdf'],
      bytes: 101391, keywords: 'permiso laboral personal cita médica licencia calamidad' },
    { group: 'solicitudes', title: 'Solicitud de vacaciones 2026', code: '', version: '',
      file: 'Solicitud-de-vacaciones-2026.pdf',
      sharePointPath: ['SOLICITUD DE VACACIONES', 'FORMATO SOLICITUD DE VACACIONES 2026 TRANES.pdf'],
      bytes: 156344, keywords: 'descanso' },
    { group: 'personal', title: 'Requerimiento de personal', code: 'F-123', version: '01',
      file: 'F-123-requerimiento-de-personal.docx',
      sharePointPath: ['REQUISICION DE INGRESO', 'F-123 REQUERIMENTO DE PERSONAL TRANES.docx'],
      bytes: 2114303, keywords: 'ingreso vacante requisición contratación' },
    { group: 'personal', title: 'Requerimiento de retiro de personal', code: 'F-191', version: '00',
      file: 'F-191-requerimiento-de-retiro.docx',
      sharePointPath: ['REQUISICION DE RETIRO', 'F-191 REQUERIMIENTO RETIRO PERSONAL TRANES.docx'],
      bytes: 99610, keywords: 'retiro salida requisición' },
    { group: 'personal', title: 'Paz y salvo por retiro de personal', code: 'F-127', version: '01',
      file: 'F-127-paz-y-salvo.pdf',
      sharePointPath: ['PAZ Y SALVO PERSONAL', 'F-127 PAZ Y SALVO RETIRO DE PERSONAL TRANES.pdf'],
      bytes: 113319, keywords: 'retiro salida devolución' },
    { group: 'vinculacion', title: 'Hoja de vida', code: 'F-62', version: '01',
      file: 'F-62-hoja-de-vida.pdf',
      sharePointPath: ['DOCUMENTOS DE VINCULACION', 'TRANES', 'HOJA DE VIDA TRANES.pdf'],
      bytes: 88059, keywords: 'curriculum cv' },
    { group: 'vinculacion', title: 'Registro de entrevista', code: 'F-124', version: '01',
      file: 'F-124-registro-de-entrevista.pdf',
      sharePointPath: ['DOCUMENTOS DE VINCULACION', 'TRANES', 'F-124 REGISTRO DE ENTREVISTA.pdf'],
      bytes: 91537, keywords: 'selección' },
    { group: 'vinculacion', title: 'Autorización y toma de huella', code: 'F-47', version: '05',
      file: 'F-47-autorizacion-y-huella.pdf',
      sharePointPath: ['DOCUMENTOS DE VINCULACION', 'TRANES', 'HABEAS DATA.pdf'],
      bytes: 74835, keywords: 'habeas data datos personales consentimiento' },
    { group: 'vinculacion', title: 'Inducción y reinducción', code: 'P-16', version: '03',
      file: 'P-16-induccion-y-reinduccion.pdf',
      sharePointPath: ['DOCUMENTOS DE VINCULACION', 'TRANES', 'INDUCCION.pdf'],
      bytes: 45985, keywords: 'capacitación' },
    { group: 'vinculacion', title: 'Entrega de dotación y elementos de trabajo', code: 'F-48', version: '04',
      file: 'F-48-entrega-de-dotacion.pdf',
      sharePointPath: ['DOCUMENTOS DE VINCULACION', 'TRANES', 'ENTREGA DE DOTACION.pdf'],
      bytes: 17144, keywords: 'epp elementos de protección uniforme' }
  ];

  const modal = document.getElementById('formatos-gh');
  const search = modal.querySelector('input');
  const filters = modal.querySelectorAll('[data-group]');
  const results = modal.querySelector('.gh-results');
  const status = modal.querySelector('[role="status"]');
  const reset = modal.querySelector('.gh-files-foot button');
  const closeButton = modal.querySelector('.gh-close');
  const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  let currentGroup = 'todos';
  let trigger;
  let previousOverflow;

  function normalize(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function linkFor(doc, preview) {
    const link = document.createElement('a');
    const action = preview ? 'Ver PDF' : 'Descargar';
    link.className = preview ? 'gh-preview' : 'gh-download';
    link.title = action + ' · ' + doc.title;
    link.setAttribute('aria-label', action + ' ' + doc.title);
    link.rel = 'noopener noreferrer';
    link.innerHTML = '<svg class="gh-icon" aria-hidden="true"><use href="#gh-' +
      (preview ? 'view' : 'download') + '"/></svg>' + (preview ? '' : '<span>Descargar</span>');

    if (local) {
      link.href = 'Formatos-TRANES/' + doc.file;
      if (!preview) link.download = doc.file;
    } else {
      // Abrir SharePoint fuera del iframe para permitir el inicio de sesión corporativo.
      const source = new URL(doc.sharePointPath.map(encodeURIComponent).join('/'), modal.dataset.library);
      const download = new URL('/sites/Intranet/_layouts/15/download.aspx', source);
      download.searchParams.set('SourceUrl', decodeURIComponent(source.pathname));
      link.href = preview ? source.href : download.href;
    }
    if (preview || !local) link.target = '_blank';
    return link;
  }

  function fileRow(doc) {
    const pdf = doc.file.endsWith('.pdf');
    const size = doc.bytes >= 1048576
      ? (doc.bytes / 1048576).toLocaleString('es-CO', { maximumFractionDigits: 1 }) + ' MB'
      : Math.round(doc.bytes / 1024) + ' KB';
    const row = document.createElement('li');
    row.className = 'gh-file';
    const type = document.createElement('span');
    type.className = 'gh-file-type ' + (pdf ? 'gh-pdf' : 'gh-word');
    type.textContent = pdf ? 'PDF' : 'DOCX';
    const info = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = doc.title;
    const meta = document.createElement('small');
    meta.textContent = [doc.code, doc.version && 'Versión ' + doc.version, !pdf && 'Word editable', size]
      .filter(Boolean).join(' · ');
    info.append(name, meta);
    row.append(type, info);
    if (pdf) row.append(linkFor(doc, true));
    row.append(linkFor(doc, false));
    return row;
  }

  function render() {
    const terms = search.value.trim().split(/\s+/).map(normalize);
    const matches = documents.filter(doc => {
      if (currentGroup !== 'todos' && currentGroup !== doc.group) return false;
      const index = normalize([doc.title, doc.code, doc.keywords, groups[doc.group],
        doc.file.endsWith('.pdf') ? 'pdf' : 'word docx editable'].join(' '));
      return terms.every(term => index.includes(term));
    });
    const content = document.createDocumentFragment();
    for (const [key, label] of Object.entries(groups)) {
      const rows = matches.filter(doc => doc.group === key);
      if (!rows.length) continue;
      const heading = document.createElement('h3');
      heading.textContent = label;
      const list = document.createElement('ul');
      list.setAttribute('aria-label', label);
      rows.forEach(doc => list.append(fileRow(doc)));
      content.append(heading, list);
    }
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'gh-empty';
      empty.textContent = 'No hay formatos que coincidan. Prueba con otro nombre o limpia los filtros.';
      content.append(empty);
    }
    results.replaceChildren(content);
    results.scrollTop = 0;
    status.textContent = matches.length + ' de ' + documents.length + ' formatos';
    reset.hidden = currentGroup === 'todos' && !search.value;
    filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.group === currentGroup)));
  }

  function open(opener) {
    const fromGuide = opener.closest('#guide-modal');
    trigger = fromGuide ? document.querySelector('[onclick="openGuideModal(1)"]') : opener;
    if (fromGuide) closeGuideModal();
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    search.value = opener.dataset.ghFormatos;
    currentGroup = 'todos';
    render();
    modal.classList.add('open');
    closeButton.focus({ preventScroll: true });
  }

  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = previousOverflow;
    if (trigger) trigger.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const opener = event.target.closest('[data-gh-formatos]');
    if (!opener) return;
    event.preventDefault();
    open(opener);
  });
  closeButton.addEventListener('click', close);
  modal.addEventListener('click', event => {
    if (event.target === modal) close();
  });
  search.addEventListener('input', render);
  filters.forEach(btn => btn.addEventListener('click', () => {
    currentGroup = btn.dataset.group;
    render();
  }));
  reset.addEventListener('click', () => {
    search.value = '';
    currentGroup = 'todos';
    render();
    search.focus({ preventScroll: true });
  });
  modal.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      const last = reset.hidden ? modal.querySelector('.gh-files-foot a') : reset;
      if (event.shiftKey && document.activeElement === closeButton) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        closeButton.focus({ preventScroll: true });
      }
    }
  });
})();
