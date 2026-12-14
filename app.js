// ============================================
// TRANES S.A.S. — Intranet Corporativa
// JavaScript: Navegación, Dropdowns, Buscador y Preferencias
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------
  // 1. MENÚ HAMBURGUESA (MÓVIL)
  // ------------------------------------------
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navlinks = document.querySelector('.navlinks');

  if (mobileToggle && navlinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navlinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      mobileToggle.querySelector('.material-symbols-outlined').textContent = isOpen ? 'close' : 'menu';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // ------------------------------------------
  // 2. DROPDOWNS — Click Toggle (touch-friendly)
  // ------------------------------------------
  const dropdowns = document.querySelectorAll('.dropdown');

  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    if (!toggle) return;
    let closeTimer = null;

    // Hover en escritorio con retardo de gracia para no cerrarse al bajar el mouse
    dropdown.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 980) return;
      clearTimeout(closeTimer);
      dropdowns.forEach(d => {
        if (d !== dropdown) {
          d.classList.remove('open');
          const btn = d.querySelector('.dropdown-toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
      dropdown.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    });

    dropdown.addEventListener('mouseleave', () => {
      if (window.innerWidth <= 980) return;
      closeTimer = setTimeout(() => {
        dropdown.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }, 180);
    });

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = dropdown.classList.contains('open');

      // Cerrar otros dropdowns
      dropdowns.forEach(d => {
        if (d !== dropdown) {
          d.classList.remove('open');
          const btn = d.querySelector('.dropdown-toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });

      dropdown.classList.toggle('open', !wasOpen);
      toggle.setAttribute('aria-expanded', !wasOpen);
    });
  });

  // Cerrar dropdowns al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      dropdowns.forEach(d => {
        d.classList.remove('open');
        const btn = d.querySelector('.dropdown-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Cerrar nav móvil al hacer clic en un enlace
  if (navlinks) {
    navlinks.querySelectorAll(':scope > a').forEach(link => {
      link.addEventListener('click', () => {
        if (navlinks.classList.contains('open')) {
          navlinks.classList.remove('open');
          mobileToggle.setAttribute('aria-expanded', 'false');
          mobileToggle.querySelector('.material-symbols-outlined').textContent = 'menu';
          document.body.style.overflow = '';
        }
      });
    });
  }

  // ------------------------------------------
  // 3. BUSCADOR DE FORMATOS (Tiempo Real)
  // ------------------------------------------
  const searchInput = document.getElementById('fmt-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      const formatCards = document.querySelectorAll('.fmt-btn-card');
      
      formatCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(term)) {
          card.classList.remove('hidden-format');
        } else {
          card.classList.add('hidden-format');
        }
      });
    });
  }

  // ------------------------------------------
  // 4. BOTONES CON DATA-SHAREPOINT-ID
  // ------------------------------------------
  document.querySelectorAll('.fmt-btn-card').forEach(btn => {
    btn.addEventListener('click', () => {
      const spId = btn.getAttribute('data-sharepoint-id');
      console.log('Conectando con SharePoint ID: ' + spId);
    });
  });

  // ------------------------------------------
  // 5. NAVEGACIÓN INTERNA
  // ------------------------------------------
  // ------------------------------------------
  // 6. QUICK ITEMS — Navegación interna
  // ------------------------------------------
  document.querySelectorAll('.quick-item').forEach(item => {
    item.addEventListener('click', () => {
      const label = item.querySelector('span:last-child')?.textContent.trim();
      console.log('Acceso rápido: ' + label);
    });
  });

  // ------------------------------------------
  // 7. PREFERENCIAS: MODO CLARO / OSCURO / ACCESIBILIDAD
  // ------------------------------------------
  const store = {
    get(key) { try { return window.localStorage.getItem(key); } catch (err) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (err) {} },
    del(key) { try { window.localStorage.removeItem(key); } catch (err) {} }
  };

  const applyTheme = (theme) => {
    const value = theme || 'default';
    if (value === 'default') document.body.removeAttribute('data-theme');
    else document.body.setAttribute('data-theme', value);

    document.querySelectorAll('.theme-opt').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-theme') === value);
    });
  };

  const applyTextSize = (level) => {
    const value = String(level === undefined ? 0 : level);
    document.body.classList.remove('font-large', 'font-xlarge');
    if (value === '1') document.body.classList.add('font-large');
    if (value === '2') document.body.classList.add('font-xlarge');

    document.querySelectorAll('[data-textsize]').forEach(b => {
      const active = b.getAttribute('data-textsize') === value;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active);
    });
  };

  const applyContrast = (on) => {
    document.body.classList.toggle('high-contrast', !!on);
    document.querySelectorAll('[data-contrast]').forEach(i => { i.checked = !!on; });
  };

  const applyClassic = (on) => {
    document.body.classList.toggle('classic-buttons', !!on);
    const toggle = document.getElementById('opt-classic');
    if (toggle) toggle.checked = !!on;
  };

  const textSizeLevel = () => parseInt(store.get('tranes-textsize') || '0', 10);

  // Escuchadores de preferencias
  document.querySelectorAll('.theme-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-theme');
      applyTheme(value);
      store.set('tranes-theme', value);
    });
  });

  document.querySelectorAll('[data-textsize]').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-textsize');
      applyTextSize(value);
      store.set('tranes-textsize', value);
    });
  });

  document.querySelectorAll('[data-contrast]').forEach(input => {
    input.addEventListener('change', () => {
      applyContrast(input.checked);
      store.set('tranes-contrast', input.checked ? '1' : '0');
    });
  });

  const classicToggle = document.getElementById('opt-classic');
  if (classicToggle) {
    classicToggle.addEventListener('change', () => {
      applyClassic(classicToggle.checked);
      store.set('tranes-classic', classicToggle.checked ? '1' : '0');
    });
  }

  // Carga inicial guardada
  applyTheme(store.get('tranes-theme') || 'default');
  applyTextSize(store.get('tranes-textsize') || '0');
  applyContrast(store.get('tranes-contrast') === '1');
  applyClassic(store.get('tranes-classic') === '1');

  const resetBtn = document.getElementById('opt-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      applyTheme('default');
      applyTextSize('0');
      applyContrast(false);
      applyClassic(false);
      ['tranes-theme', 'tranes-textsize', 'tranes-contrast', 'tranes-classic'].forEach(k => store.del(k));
    });
  }

  // ------------------------------------------
  // 8. BARRA DE ACCESIBILIDAD FLOTANTE
  // ------------------------------------------
  const a11yToggle = document.querySelector('.a11y-toggle');
  const a11yPanel = document.querySelector('.a11y-panel');

  if (a11yToggle && a11yPanel) {
    a11yToggle.addEventListener('click', () => {
      const isOpen = a11yPanel.classList.toggle('show');
      a11yToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.a11y-toolbar')) {
        a11yPanel.classList.remove('show');
        a11yToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.querySelectorAll('.a11y-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');

        if (action === 'contrast') {
          const next = !document.body.classList.contains('high-contrast');
          applyContrast(next);
          store.set('tranes-contrast', next ? '1' : '0');
        } else if (action === 'fontsize-increase') {
          const next = Math.min(textSizeLevel() + 1, 2);
          applyTextSize(next);
          store.set('tranes-textsize', String(next));
        } else if (action === 'fontsize-decrease') {
          const next = Math.max(textSizeLevel() - 1, 0);
          applyTextSize(next);
          store.set('tranes-textsize', String(next));
        } else if (action === 'reset') {
          applyTextSize(0);
          applyContrast(false);
          store.del('tranes-textsize');
          store.del('tranes-contrast');
        }
      });
    });
  }

  // ------------------------------------------
  // 9. PANEL DE CONFIGURACIÓN SUPERIOR
  // ------------------------------------------
  const closeTopPanels = () => {
    document.querySelectorAll('.topbar-panel.show').forEach(panel => {
      panel.classList.remove('show');
      const owner = document.querySelector('[data-panel="' + panel.id + '"]');
      if (owner) owner.setAttribute('aria-expanded', 'false');
    });
  };

  document.querySelectorAll('[data-panel]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const panel = document.getElementById(btn.getAttribute('data-panel'));
      if (!panel) return;

      const willOpen = !panel.classList.contains('show');
      closeTopPanels();
      panel.classList.toggle('show', willOpen);
      btn.setAttribute('aria-expanded', willOpen);
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.top-action')) closeTopPanels();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTopPanels();
      if (typeof window.closeNewsModal === 'function') window.closeNewsModal();
    }
  });

});

// ============================================
// 11. MODAL DE NOTICIAS Y COMUNICACIONES
// ============================================
(function () {
  var newsData = [
    {
      tag: 'Lanzamiento',
      tagClass: 'tag-blue',
      date: '04 nov 2026',
      title: 'Conoce el despliegue de la intranet',
      desc: 'La nueva intranet llega para conectar equipos y facilitar el acceso a la información y los servicios de la organización.',
      image: 'assets/news-platform.webp',
      content: '<p>El despliegue de la intranet inicia una nueva etapa de colaboración en TRANES: explora sus espacios, descubre los recursos disponibles y encuentra en un solo lugar la información que necesitas para tu trabajo.</p><p>Desde esta plataforma centralizada podrás acceder a los micrositios de cada área, consultar formatos oficiales, políticas institucionales, calendarios de eventos y registrar solicitudes de forma rápida y segura.</p>',
      ctaText: 'Explorar la intranet',
      ctaHref: 'ti-sistemas.html'
    },
    {
      tag: 'Consejo rápido',
      tagClass: 'tag-orange',
      date: '03 nov 2026',
      title: 'Cómo crear un ticket de soporte',
      desc: 'Describe qué ocurre, desde cuándo y a quién afecta. Adjunta una captura del error para ayudar al equipo a resolverlo.',
      image: 'assets/news-soporte.webp',
      content: '<p>Sigue este paso a paso para radicar correctamente tus requerimientos en el tablero de soporte:</p><ol><li><strong>Abre la Mesa de Ayuda TI:</strong> Accede desde el enlace o los accesos rápidos.</li><li><strong>Crea una solicitud:</strong> Selecciona el tablero correspondiente al tipo de requerimiento.</li><li><strong>Detalla el incidente:</strong> Indica qué equipo, plataforma o servicio presenta la novedad y desde cuándo ocurre.</li><li><strong>Adjunta evidencias:</strong> Agrega capturas de pantalla o el mensaje de error exacto para acelerar el diagnóstico.</li><li><strong>Guarda el ticket:</strong> Recibirás confirmación y un responsable asignado.</li></ol>',
      ctaText: 'Consultar guía completa',
      ctaHref: 'ti-sistemas.html#guias'
    },
    {
      tag: 'Próximamente',
      tagClass: 'tag-red',
      date: '02 nov 2026',
      title: 'Descubre la nueva Mesa de Servicios',
      desc: 'Muy pronto podrás crear y consultar tus tickets en un solo lugar, con más claridad y seguimiento para cada solicitud.',
      image: 'assets/news-ticket.webp',
      content: '<p>Estamos preparando una nueva Mesa de Servicios para facilitar la atención de tus requerimientos en toda la organización.</p><p>Desde allí podrás registrar tickets, describir lo que necesitas y hacer seguimiento en tiempo real al estado de cada caso. Pronto compartiremos la fecha de lanzamiento oficial y las capacitaciones para comenzar a usarla.</p>',
      ctaText: 'Abrir la Mesa de Ayuda TI',
      ctaHref: 'https://mesadeayuda.geniodev.cloud/'
    },
    {
      tag: 'Cultura y bienestar',
      tagClass: 'tag-green',
      date: '14 dic 2026',
      title: 'Revive los mejores momentos de nuestra Fiesta Empresarial',
      desc: 'Comparte la alegría, integración y el reconocimiento a todo nuestro equipo TRANES en la celebración anual.',
      image: 'assets/news-fiesta.jpg',
      content: '<p>Celebramos juntos un año de metas cumplidas, compromiso y trabajo en equipo en nuestra <strong>Fiesta Empresarial TRANES</strong>.</p><ul><li><strong>Integración y compañerismo:</strong> Espacios pensados para compartir fuera de la rutina diaria y fortalecer nuestros lazos como equipo.</li><li><strong>Reconocimiento:</strong> Gracias a cada colaborador por su entrega y dedicación en cada ruta, proceso y área de la compañía.</li><li><strong>Galería y recuerdos:</strong> Pronto podrás consultar las fotografías y momentos destacados de la jornada en nuestros canales internos.</li></ul>',
      ctaText: 'Ir a Gestión Humana',
      ctaHref: 'gestion-humana.html'
    }
  ];

  window.openNewsModal = function (idx) {
    var item = newsData[idx];
    if (!item) return;

    var modal = document.getElementById('news-modal');
    var tag = document.getElementById('news-modal-tag');
    var date = document.getElementById('news-modal-date');
    var title = document.getElementById('news-modal-title');
    var desc = document.getElementById('news-modal-desc');
    var imgBox = document.getElementById('news-modal-img-box');
    var img = document.getElementById('news-modal-img');
    var content = document.getElementById('news-modal-content');
    var cta = document.getElementById('news-modal-cta');

    if (tag) {
      tag.className = 'tag ' + (item.tagClass || 'tag-blue');
      tag.textContent = item.tag;
    }

    if (date) {
      date.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">schedule</span> ' + item.date;
    }

    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;

    if (img && imgBox) {
      if (item.image) {
        img.src = item.image;
        img.alt = item.title;
        imgBox.style.display = 'block';
      } else {
        imgBox.style.display = 'none';
      }
    }

    if (content) content.innerHTML = item.content;

    if (cta) {
      if (item.ctaHref) {
        cta.href = item.ctaHref;
        cta.querySelector('span:first-child').textContent = item.ctaText || 'Ver enlace';
        cta.style.display = 'inline-flex';
      } else {
        cta.style.display = 'none';
      }
    }

    if (modal) {
      modal.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeNewsModal = function () {
    var modal = document.getElementById('news-modal');
    if (modal) {
      modal.classList.remove('is-active');
      document.body.style.overflow = '';
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var overlay = document.getElementById('news-modal');
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) window.closeNewsModal();
      });
    }

    // Accesibilidad con teclado: Enter o Espacio en las tarjetas de noticias
    document.querySelectorAll('.news-item[role="button"]').forEach(function (card) {
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  });
})();

// ============================================
// 10. AVISO DE ALTURA AL PADRE (iframe en SharePoint)
// ============================================
(function () {
  var lastH = 0;
  function notifyParent() {
    try {
      if (window.parent === window) return;
      var h = Math.ceil(document.documentElement.scrollHeight);
      if (Math.abs(h - lastH) < 6) return;
      lastH = h;
      try {
        if (window.frameElement) {
          window.frameElement.style.height = h + 'px';
          window.frameElement.style.minHeight = h + 'px';
        }
      } catch (e) {}
      window.parent.postMessage({ tranes: 1, height: h }, '*');
    } catch (e) {}
  }
  window.addEventListener('load', notifyParent);
  window.addEventListener('resize', notifyParent);
  setInterval(notifyParent, 2000);
})();


// ============================================
// 13. BUSCADOR GLOBAL EN EL ECOSISTEMA DIGITAL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('global-search-input');
  const box = document.getElementById('global-search-results');
  if (!input || !box) return;

  function collectItems() {
    const items = [];
    document.querySelectorAll('.area-card').forEach(el => {
      const head = el.querySelector('.area-head');
      let title = '';
      if (head) {
        const clone = head.cloneNode(true);
        clone.querySelectorAll('.material-symbols-outlined').forEach(ic => ic.remove());
        title = clone.textContent.trim();
      }
      if (title) items.push({ title, cat: 'Área', el });
    });
    document.querySelectorAll('.fmt-btn-card').forEach(el => {
      const strong = el.querySelector('strong');
      const title = strong ? strong.textContent.trim() : '';
      if (title) items.push({ title, cat: 'Formato', el });
    });
    document.querySelectorAll('.news-item').forEach(el => {
      const h3 = el.querySelector('h3');
      const title = h3 ? h3.textContent.trim() : '';
      if (title) items.push({ title, cat: 'Noticia', el });
    });
    return items;
  }

  function norm(s) {
    return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function renderResults() {
    const q = norm(input.value.trim());
    if (!q) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    const matches = collectItems().filter(it => norm(it.title + ' ' + it.cat).includes(q)).slice(0, 8);
    if (!matches.length) {
      box.innerHTML = '<div class="global-search-empty">Sin resultados para "' + input.value.replace(/</g, '&lt;') + '"</div>';
      box.hidden = false;
      return;
    }
    box.innerHTML = '';
    matches.forEach(m => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'global-search-item';
      btn.innerHTML = '<span>' + m.title + '</span><span class="global-search-cat">' + m.cat + '</span>';
      btn.addEventListener('click', () => {
        box.hidden = true;
        m.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        m.el.focus({ preventScroll: true });
      });
      box.appendChild(btn);
    });
    box.hidden = false;
  }

  input.addEventListener('input', renderResults);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const first = box.querySelector('.global-search-item');
      if (first) {
        e.preventDefault();
        first.click();
      }
    } else if (e.key === 'Escape') {
      box.hidden = true;
    }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search')) box.hidden = true;
  });
});
