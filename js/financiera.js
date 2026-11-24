/**
 * TRANES S.A.S. - Lógica Interactiva del Área Financiera
 * Enrutamiento por Hash (#/financiera, #/financiera/cartera, etc.)
 * Renderizado de KPIs con animación de números, calendario, formatos, FAQs y modal de radicación.
 */

(function () {
  'use strict';

  // 1. RENDERIZADO DINÁMICO DE COMPONENTES CON DATOS EDITABLES
  function initDynamicContent() {
    // Render KPIs
    const kpiContainer = document.getElementById('kpis-container');
    if (kpiContainer && FINANCIERA_DATA.kpis) {
      kpiContainer.innerHTML = FINANCIERA_DATA.kpis.map(kpi => `
        <div class="fin-kpi-card" data-subarea="${kpi.subarea}">
          <div class="fin-kpi-top">
            <div class="fin-kpi-icon">
              <span class="material-symbols-outlined">${kpi.icon}</span>
            </div>
            <span class="fin-kpi-tag">${kpi.subarea}</span>
          </div>
          <div class="fin-kpi-number" data-target="${kpi.val}" data-decimals="${kpi.decimals || 0}" data-suffix="${kpi.suffix}">0${kpi.suffix}</div>
          <div class="fin-kpi-label">${kpi.label}</div>
          <div class="fin-kpi-trend">
            <span class="material-symbols-outlined" style="font-size: 1rem;">trending_up</span>
            ${kpi.trend}
          </div>
        </div>
      `).join('');
    }

    // Render Accesos Rápidos (Estructura idéntica a ti-quick-card)
    const quickContainer = document.getElementById('quick-grid');
    if (quickContainer && FINANCIERA_DATA.quickAccess) {
      quickContainer.innerHTML = FINANCIERA_DATA.quickAccess.map(item => `
        <button type="button" class="ti-quick-card" data-action="${item.linkAction || ''}" data-tab="${item.linkTab || ''}" data-subarea="${item.subareaDefault || ''}">
          <span class="ti-quick-icon" style="--qi: ${item.color};">
            <span class="material-symbols-outlined">${item.icon}</span>
          </span>
          <span class="ti-quick-text">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </span>
          <span class="ti-arrow">
            <span class="material-symbols-outlined">arrow_forward</span>
          </span>
        </button>
      `).join('');
    }

    // Render Calendario Financiero
    const calendarContainer = document.getElementById('calendar-container');
    if (calendarContainer && FINANCIERA_DATA.calendario) {
      calendarContainer.innerHTML = FINANCIERA_DATA.calendario.map(cal => `
        <div class="fin-calendar-card" style="border-left-color: ${cal.tagColor};">
          <div class="fin-cal-date" style="color: ${cal.tagColor};">
            <span class="material-symbols-outlined" style="font-size: 1rem;">schedule</span>
            ${cal.fecha}
          </div>
          <div class="fin-cal-title">${cal.titulo}</div>
          <div class="fin-cal-desc">${cal.descripcion}</div>
        </div>
      `).join('');
    }

    // Render Formatos
    renderFormatos(FINANCIERA_DATA.formatos);

    // Render FAQs Acordeón
    const faqContainer = document.getElementById('faq-accordion-container');
    if (faqContainer && FINANCIERA_DATA.faqs) {
      faqContainer.innerHTML = FINANCIERA_DATA.faqs.map(faq => `
        <div class="fin-accordion-item">
          <button class="fin-accordion-btn" type="button">
            <span><strong>[${faq.subarea}]</strong> ${faq.pregunta}</span>
            <span class="material-symbols-outlined">expand_more</span>
          </button>
          <div class="fin-accordion-body">
            <p>${faq.respuesta}</p>
          </div>
        </div>
      `).join('');
    }

    // Render Subsitios (Timelines, Requisitos, Equipos)
    renderSubsitesData();
  }

  // Render Subsitios Contenido Específico
  function renderSubsitesData() {
    // Cartera Timeline
    const carTimeline = document.getElementById('cartera-timeline');
    if (carTimeline && FINANCIERA_DATA.timelineCartera) {
      carTimeline.innerHTML = FINANCIERA_DATA.timelineCartera.map(step => `
        <div class="fin-timeline-step">
          <div class="fin-step-number" style="color: var(--cartera-blue);">${step.paso}</div>
          <h4>${step.titulo}</h4>
          <p>${step.desc}</p>
        </div>
      `).join('');
    }

    // Tesorería Requisitos Checklist
    const tesChecklist = document.getElementById('tesoreria-checklist');
    if (tesChecklist && FINANCIERA_DATA.checklistTesoreria) {
      tesChecklist.innerHTML = FINANCIERA_DATA.checklistTesoreria.map(chk => `
        <div class="fin-check-item">
          <span class="material-symbols-outlined fin-check-icon">check_circle</span>
          <div>
            <h4>${chk.titulo}</h4>
            <p>${chk.detalle}</p>
          </div>
        </div>
      `).join('');
    }

    // Facturación Pasos DIAN
    const facPasos = document.getElementById('facturacion-pasos');
    if (facPasos && FINANCIERA_DATA.pasosFacturacion) {
      facPasos.innerHTML = FINANCIERA_DATA.pasosFacturacion.map(p => `
        <div class="fin-timeline-step">
          <div class="fin-step-number" style="color: var(--facturacion-violet);">${p.paso}</div>
          <h4>${p.titulo}</h4>
          <p>${p.desc}</p>
        </div>
      `).join('');
    }

    // Equipos
    renderTeam('cartera-team', FINANCIERA_DATA.equipos.cartera);
    renderTeam('tesoreria-team', FINANCIERA_DATA.equipos.tesoreria);
    renderTeam('facturacion-team', FINANCIERA_DATA.equipos.facturacion);
  }

  function renderTeam(containerId, teamMembers) {
    const el = document.getElementById(containerId);
    if (!el || !teamMembers) return;
    el.innerHTML = teamMembers.map(m => `
      <div class="fin-team-card">
        <img class="fin-team-avatar" src="${m.foto}" alt="${m.nombre}" loading="lazy" />
        <div class="fin-team-info">
          <h4>${m.nombre}</h4>
          <div class="fin-team-cargo">${m.cargo} • <strong style="color: var(--tranes-orange);">${m.badge}</strong></div>
          <div class="fin-team-contact">
            <a href="mailto:${m.correo}">
              <span class="material-symbols-outlined" style="font-size: 1rem;">mail</span> ${m.correo}
            </a>
            <span>•</span>
            <span><span class="material-symbols-outlined" style="font-size: 1rem; vertical-align: -2px;">call</span> ${m.extension}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderFormatos(lista) {
    const container = document.getElementById('formatos-list-container');
    if (!container) return;
    if (!lista || lista.length === 0) {
      container.innerHTML = '<p style="color: var(--fin-muted); padding: 12px;">No se encontraron formatos coincidentes con tu búsqueda.</p>';
      return;
    }
    container.innerHTML = lista.map(fmt => `
      <div class="fin-formato-item">
        <div class="fin-formato-info">
          <div class="fin-formato-meta">
            <span class="fin-formato-tag" style="background: ${fmt.color}22; color: ${fmt.color};">${fmt.subarea}</span>
            <span>${fmt.codigo}</span>
            <span>•</span>
            <span>${fmt.version}</span>
            <span>•</span>
            <span>${fmt.tipo} (${fmt.tamano})</span>
          </div>
          <div class="fin-formato-title" title="${fmt.nombre}">${fmt.nombre}</div>
        </div>
        <a href="${fmt.url}" class="fin-formato-btn" download onclick="event.preventDefault(); alert('Descargando: ' + '${fmt.nombre}');">
          <span class="material-symbols-outlined" style="font-size: 1rem;">download</span>
          Descargar
        </a>
      </div>
    `).join('');
  }

  // 2. BUSCADOR INTERNO DE FORMATOS
  function initSearchFormatos() {
    const searchInput = document.getElementById('input-search-formatos');
    if (!searchInput) return;
    searchInput.addEventListener('input', function (e) {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        renderFormatos(FINANCIERA_DATA.formatos);
        return;
      }
      const filtrados = FINANCIERA_DATA.formatos.filter(f => 
        f.nombre.toLowerCase().includes(q) ||
        f.codigo.toLowerCase().includes(q) ||
        f.subarea.toLowerCase().includes(q) ||
        f.categoria.toLowerCase().includes(q)
      );
      renderFormatos(filtrados);
    });
  }

  // 3. ANIMACIÓN DE CONTADORES NUMÉRICOS (KPIS)
  let kpisAnimated = false;
  function animateKPIs() {
    if (kpisAnimated) return;
    const kpiNumbers = document.querySelectorAll('.fin-kpi-number');
    if (!kpiNumbers.length) return;

    kpisAnimated = true;
    kpiNumbers.forEach(elem => {
      const target = parseFloat(elem.getAttribute('data-target')) || 0;
      const decimals = parseInt(elem.getAttribute('data-decimals')) || 0;
      const suffix = elem.getAttribute('data-suffix') || '';
      const duration = 1600;
      const startTime = performance.now();

      function updateNumber(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = (target * easeOut).toFixed(decimals);
        elem.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          elem.textContent = target.toFixed(decimals) + suffix;
        }
      }
      requestAnimationFrame(updateNumber);
    });
  }

  // 4. ENRUTAMIENTO POR HASH (#/financiera, #/financiera/cartera, etc.)
  function route() {
    const hash = window.location.hash || '#/financiera';
    const views = {
      '#/financiera': 'view-hub',
      '#/financiera/cartera': 'view-cartera',
      '#/financiera/tesoreria': 'view-tesoreria',
      '#/financiera/facturacion': 'view-facturacion'
    };

    // Ocultar todas las vistas
    document.querySelectorAll('.fin-view').forEach(v => v.style.display = 'none');
    document.querySelectorAll('.fin-tab-btn').forEach(btn => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });

    const activeViewId = views[hash] || 'view-hub';
    const activeViewElem = document.getElementById(activeViewId);
    if (activeViewElem) {
      activeViewElem.style.display = 'block';
    }

    // Actualizar tabs y breadcrumb
    const breadcrumbCurrent = document.getElementById('breadcrumb-current');
    let tabDataName = 'hub';
    let currentLabel = 'Hub Financiera';

    if (hash.includes('cartera')) {
      tabDataName = 'cartera';
      currentLabel = 'Cartera';
    } else if (hash.includes('tesoreria')) {
      tabDataName = 'tesoreria';
      currentLabel = 'Tesorería';
    } else if (hash.includes('facturacion')) {
      tabDataName = 'facturacion';
      currentLabel = 'Facturación';
    }

    if (breadcrumbCurrent) breadcrumbCurrent.textContent = currentLabel;
    const currentTabBtn = document.querySelector(`.fin-tab-btn[data-tab="${tabDataName}"]`);
    if (currentTabBtn) {
      currentTabBtn.classList.add('active');
      currentTabBtn.setAttribute('aria-selected', 'true');
    }

    // Disparar animación de números si estamos en el Hub
    if (activeViewId === 'view-hub') {
      setTimeout(animateKPIs, 200);
    }

    // Scroll arriba suave al cambiar de vista
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notifySharePointHeight();
  }

  // 5. MODAL DE RADICACIÓN CENTRALIZADA
  function initModal() {
    const modal = document.getElementById('modal-solicitud');
    const openBtns = document.querySelectorAll('[data-open-modal], #open-modal-nav, #btn-solicitar-cta, .btn-solicitar-subarea');
    const closeBtn = document.getElementById('btn-close-modal');
    const cancelBtn = document.getElementById('btn-cancel-modal');
    const form = document.getElementById('form-radicar-solicitud');
    const subareaSelect = document.getElementById('modal-subarea-select');

    if (!modal) return;

    openBtns.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const subareaAttr = btn.getAttribute('data-subarea-preset');
        if (subareaAttr && subareaSelect) {
          subareaSelect.value = subareaAttr;
        }
        modal.classList.add('open');
      });
    });

    function closeModal() {
      modal.classList.remove('open');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const tipo = document.getElementById('modal-tipo-solicitud').value;
        const subarea = subareaSelect ? subareaSelect.options[subareaSelect.selectedIndex].text : '';
        const correo = document.getElementById('modal-correo-contacto').value;

        alert(`¡Solicitud Radicada Exitosamente!\n\nTicket Generado: #FIN-${Math.floor(100000 + Math.random() * 900000)}\nSubárea: ${subarea}\nTipo: ${tipo}\nNotificaciones remitidas a: ${correo}\n\nUn asesor financiero responderá en menos de 24 horas.`);
        form.reset();
        closeModal();
      });
    }

    // Delegación para tarjetas de acceso rápido (.ti-quick-card)
    document.addEventListener('click', function (e) {
      const quickCard = e.target.closest('.ti-quick-card');
      if (!quickCard) return;

      const tab = quickCard.getAttribute('data-tab');
      if (tab) {
        window.location.hash = `#/financiera/${tab}`;
      }
    });
  }

  // 6. ACORDEÓN DE PREGUNTAS FRECUENTES
  function initAccordions() {
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.fin-accordion-btn');
      if (!btn) return;
      const item = btn.closest('.fin-accordion-item');
      if (item) {
        item.classList.toggle('open');
        notifySharePointHeight();
      }
    });
  }

  // 7. NOTIFICADOR DE ALTURA PARA SHAREPOINT IFRAME
  function notifySharePointHeight() {
    try {
      if (window.parent === window) return;
      const h = Math.ceil(document.documentElement.scrollHeight);
      window.parent.postMessage({ tranes: 1, height: h }, '*');
    } catch (e) {}
  }

  // INICIALIZACIÓN
  window.addEventListener('DOMContentLoaded', function () {
    initDynamicContent();
    initSearchFormatos();
    initModal();
    initAccordions();
    route();

    window.addEventListener('hashchange', route);
    window.addEventListener('resize', notifySharePointHeight);
    setInterval(notifySharePointHeight, 2500);
  });
})();
