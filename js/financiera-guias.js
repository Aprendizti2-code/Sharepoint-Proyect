/**
 * TRANES S.A.S. — Guías y Procesos Financieros
 * Componente reutilizable de tarjetas + modal informativo
 * Usa FIN_GUIAS_DATA de financiera-guias-data.js
 * =========================================================================
 */

(function () {
  'use strict';

  // ------------------------------------------------------------------
  // 1. RENDERIZAR TARJETAS DE GUÍAS EN CADA SUBSITIO
  // ------------------------------------------------------------------
  function renderGuiasCards() {
    var subsitios = ['cartera', 'tesoreria', 'facturacion'];
    subsitios.forEach(function (subId) {
      var container = document.getElementById('guias-grid-' + subId);
      var guias = FIN_GUIAS_DATA[subId];
      if (!container || !guias) return;

      container.innerHTML = guias.map(function (g) {
        return (
          '<button type="button" class="fin-guia-card" data-guia-id="' + g.id + '" aria-label="Ver guía: ' + g.title + '">' +
            '<span class="fin-guia-card-media">' +
              '<img src="' + g.image + '" alt="' + g.title + '" width="800" height="500" loading="lazy" />' +
            '</span>' +
            '<span class="fin-guia-card-body">' +
              '<span class="fin-guia-card-badge" style="background: ' + g.badgeColor + ';">' + g.badge + '</span>' +
              '<h3>' + g.title + '</h3>' +
              '<p>' + g.subtitle + '</p>' +
              '<span class="fin-guia-card-cta" style="color: ' + g.badgeColor + ';">Ver guía <span class="material-symbols-outlined" style="font-size: 1rem;">arrow_forward</span></span>' +
            '</span>' +
          '</button>'
        );
      }).join('');
    });
  }

  // ------------------------------------------------------------------
  // 2. CREAR EL MODAL ÚNICO (una sola instancia reutilizable)
  // ------------------------------------------------------------------
  var overlayEl = null;

  function createGuiaModal() {
    if (overlayEl) return;

    overlayEl = document.createElement('div');
    overlayEl.className = 'fin-guia-modal-overlay';
    overlayEl.id = 'fin-guia-modal-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-labelledby', 'fin-guia-modal-title');

    overlayEl.innerHTML =
      '<div class="fin-guia-modal" id="fin-guia-modal">' +
        '<button class="fin-guia-modal-close" id="fin-guia-modal-close" type="button" aria-label="Cerrar">' +
          '<span class="material-symbols-outlined">close</span>' +
        '</button>' +
        '<img class="fin-guia-modal-image" id="fin-guia-modal-img" src="" alt="" />' +
        '<div class="fin-guia-modal-content">' +
          '<span class="fin-guia-modal-badge" id="fin-guia-modal-badge"></span>' +
          '<h3 id="fin-guia-modal-title"></h3>' +
          '<p class="fin-guia-modal-subtitle" id="fin-guia-modal-subtitle"></p>' +
          '<ol class="fin-guia-modal-steps" id="fin-guia-modal-steps"></ol>' +
          '<div class="fin-guia-modal-actions">' +
            '<button type="button" class="fin-guia-modal-btn-secondary" id="fin-guia-modal-btn-close">' +
              '<span class="material-symbols-outlined" style="font-size: 1rem;">close</span> Cerrar' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlayEl);
  }

  // ------------------------------------------------------------------
  // 3. ABRIR / CERRAR / POBLAR MODAL
  // ------------------------------------------------------------------
  var lastFocused = null;

  function openGuiaModal(guia) {
    if (!overlayEl) return;

    lastFocused = document.activeElement;

    // Poblar contenido
    document.getElementById('fin-guia-modal-img').src = guia.image;
    document.getElementById('fin-guia-modal-img').alt = guia.title;
    document.getElementById('fin-guia-modal-badge').textContent = guia.badge;
    document.getElementById('fin-guia-modal-badge').style.background = guia.badgeColor;
    document.getElementById('fin-guia-modal-title').textContent = guia.title;
    document.getElementById('fin-guia-modal-subtitle').textContent = guia.subtitle;

    // Pasos
    var stepsHtml = guia.steps.map(function (step) {
      return (
        '<li>' +
          '<span class="fin-guia-modal-step-icon" style="background: ' + guia.badgeColor + ';">' +
            '<span class="material-symbols-outlined">check</span>' +
          '</span>' +
          '<span>' + step + '</span>' +
        '</li>'
      );
    }).join('');
    document.getElementById('fin-guia-modal-steps').innerHTML = stepsHtml;

    // Guardar subárea para el botón CTA
    overlayEl.setAttribute('data-subarea-preset', guia.subareaPreset || '');

    // Abrir
    overlayEl.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus trap: enfocar el botón de cierre
    setTimeout(function () {
      var closeBtn = document.getElementById('fin-guia-modal-close');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }, 100);
  }

  function closeGuiaModal() {
    if (!overlayEl) return;
    overlayEl.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocused) {
      lastFocused.focus({ preventScroll: true });
      lastFocused = null;
    }
  }

  // ------------------------------------------------------------------
  // 4. BUSCAR GUÍA POR ID EN TODOS LOS SUBSITIOS
  // ------------------------------------------------------------------
  function findGuiaById(id) {
    var keys = Object.keys(FIN_GUIAS_DATA);
    for (var k = 0; k < keys.length; k++) {
      var arr = FIN_GUIAS_DATA[keys[k]];
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].id === id) return arr[i];
      }
    }
    return null;
  }

  // ------------------------------------------------------------------
  // 5. EVENT LISTENERS
  // ------------------------------------------------------------------
  function initGuiasEvents() {
    // Delegación de clics para abrir guía
    document.addEventListener('click', function (e) {
      var card = e.target.closest('.fin-guia-card');
      if (card) {
        var guiaId = card.getAttribute('data-guia-id');
        var guia = findGuiaById(guiaId);
        if (guia) openGuiaModal(guia);
        return;
      }

      // Cierre del modal (X, Cerrar, clic fuera)
      if (e.target.closest('#fin-guia-modal-close') || e.target.closest('#fin-guia-modal-btn-close')) {
        closeGuiaModal();
        return;
      }

      if (e.target === overlayEl) {
        closeGuiaModal();
        return;
      }
    });

    // ESC para cerrar
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlayEl && overlayEl.classList.contains('open')) {
        closeGuiaModal();
      }
    });

    // Focus trap dentro del modal
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !overlayEl || !overlayEl.classList.contains('open')) return;

      var modalBox = document.getElementById('fin-guia-modal');
      if (!modalBox) return;

      var focusable = modalBox.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // ------------------------------------------------------------------
  // 6. INICIALIZACIÓN
  // ------------------------------------------------------------------
  function initFinGuias() {
    if (typeof FIN_GUIAS_DATA === 'undefined') return;
    createGuiaModal();
    renderGuiasCards();
    initGuiasEvents();
  }

  // Esperar a DOMContentLoaded o ejecutar inmediatamente si ya pasó
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFinGuias);
  } else {
    initFinGuias();
  }
})();

