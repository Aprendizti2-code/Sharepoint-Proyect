/* ==========================================================================
   TRANES S.A.S. — Micrositio «Admón. Servicio»
   CONFIGURACIÓN EDITABLE (arriba) + RENDERIZADO ACCESIBLE (abajo).
   --------------------------------------------------------------------------
   Para actualizar textos, enlaces, cifras, equipo o políticas, edita
   únicamente el objeto ADMON_CONFIG sin modificar el HTML.
   ========================================================================== */
(function (root) {
  'use strict';

  /* ========================================================================
     1. DATOS EDITABLES DEL MICROSITIO (ADMON_CONFIG)
     ======================================================================== */
  root.ADMON_CONFIG = {
    site: {
      area: 'Admón. Servicio',
      intranetHome: 'index.html',
      breadcrumb: ['Intranet Corporativa', 'Nuestras Áreas', 'Admón. Servicio']
    },

    nav: {
      areas: [
        { label: 'Operaciones', href: 'index.html#area-operaciones' },
        { label: 'Comercial', href: 'index.html#area-comercial' },
        { label: 'Gestión Humana', href: 'gestion-humana.html' },
        { label: 'Admón. Servicio', href: 'admon-servicio.html', current: true },
        { label: 'Flota Propia', href: 'index.html#area-flota' },
        { label: 'Infraestructura', href: 'index.html#area-infraestructura' },
        { label: 'Contabilidad', href: 'index.html#area-contabilidad' },
        { label: 'Financiera', href: 'financiera.html' },
        { label: 'TI / Sistemas', href: 'ti-sistemas.html' },
        { label: 'Control Interno', href: 'index.html#area-control' },
        { label: 'Calidad / SGI', href: 'index.html#area-calidad' },
        { label: 'Gerencia', href: 'index.html#area-gerencia' },
        { label: 'Publicidad y Mercadeo', href: 'publicidad/index.html' }
      ],
      formatos: [
        { label: 'Centro de Formatos y Plantillas', href: 'index.html#formatos' },
        { label: 'Solicitud de servicio [Por definir]', href: '#accesos' },
        { label: 'Reporte de novedad [Por definir]', href: '#accesos' }
      ],
      sgi: [
        { label: 'Sistema de Gestión Integrado (SGI)', href: 'index.html#sgi' },
        { label: 'Procedimientos del Servicio', href: '#politicas' }
      ]
    },

    /* Enlaces principales: reemplazar status: 'pending' por 'ok' y la URL real */
    links: {
      solicitarServicio: {
        status: 'pending',
        href: '#',
        label: 'Solicitar servicio',
        note: '[Por definir] Conectar con el formulario oficial de solicitud de servicios.'
      },
      reportarNovedad: {
        status: 'pending',
        href: '#',
        label: 'Reportar novedad',
        note: '[Por definir] Conectar con el canal o formulario oficial de novedades en ruta.'
      },
      consultarProgramacion: {
        status: 'pending',
        href: '#',
        label: 'Consultar programación',
        note: '[Por definir] Conectar con el tablero o consulta de programación.'
      },
      pqrs: {
        status: 'pending',
        href: '#',
        label: 'Radicar PQRS',
        note: '[Por definir] Conectar con el formulario oficial de Atención al Cliente / PQRS.'
      }
    },

    hero: {
      image: 'assets/img/hero-servicio.png',
      imageAlt: 'Administración del Servicio — Flota que responde, rutas que cumplen'
    },

    quickLinks: [
      {
        id: 'vehiculos',
        icon: 'directions_bus',
        color: '#FF6A00',
        title: 'Creación y actualización de vehículos',
        desc: 'Registro de placas, tecnomecánica y mantenimiento preventivo cada 2 meses.',
        linkKey: 'solicitarServicio'
      },
      {
        id: 'novedad',
        icon: 'chat',
        color: '#1FA45B',
        title: 'Reportar incidente (WhatsApp)',
        desc: 'Línea directa de WhatsApp para reportar novedades e incidentes en ruta.',
        linkKey: 'reportarNovedad'
      },
      {
        id: 'hojas-vida',
        icon: 'badge',
        color: '#1E6FD9',
        title: 'Hojas de vida (conductores y vehículos)',
        desc: 'Control de exámenes médicos, licencias de conducción y documentos al día.',
        linkKey: 'consultarProgramacion'
      },
      {
        id: 'formatos',
        icon: 'description',
        color: '#7B3FBF',
        title: 'Formatos y asignación',
        desc: 'Formatos operativos y asignación de vehículo y conductor.',
        linkKey: 'pqrs'
      }
    ],

    /* Datos de ejemplo — reemplazar por cifras reales o conexión a tablero */
    kpis: [
      {
        id: 'cumplimiento',
        icon: 'verified',
        color: '#1FA45B',
        bg: 'rgba(31, 164, 91, 0.14)',
        value: 98,
        suffix: '%',
        label: 'Cumplimiento de servicios',
        tag: 'Ejemplo',
        note: 'Dato de ejemplo — [Por definir]'
      },
      {
        id: 'puntualidad',
        icon: 'schedule',
        color: '#1E6FD9',
        bg: 'rgba(30, 111, 217, 0.14)',
        value: 96,
        suffix: '%',
        label: 'Puntualidad en ruta',
        tag: 'Ejemplo',
        note: 'Dato de ejemplo — [Por definir]'
      },
      {
        id: 'novedades',
        icon: 'notifications_active',
        color: '#FF6A00',
        bg: 'rgba(255, 106, 0, 0.14)',
        value: 14,
        suffix: '',
        label: 'Novedades del mes',
        tag: 'Ejemplo',
        note: 'Dato de ejemplo — [Por definir]'
      },
      {
        id: 'satisfaccion',
        icon: 'sentiment_satisfied',
        color: '#7B3FBF',
        bg: 'rgba(123, 63, 191, 0.14)',
        value: 95,
        suffix: '%',
        label: 'Satisfacción del cliente',
        tag: 'Ejemplo',
        note: 'Dato de ejemplo — [Por definir]'
      }
    ],

    serviceTypes: [
      {
        id: 'empresarial',
        icon: 'apartment',
        color: '#1E6FD9',
        badge: 'EMPRESARIAL',
        title: 'Transporte Empresarial',
        desc: 'Rutas fijas y recorridos corporativos para colaboradores, con control de horarios y seguimiento continuo.',
        details: [
          'Planeación de rutas de ingreso y salida según turnos de planta u oficina.',
          'Control de abordaje, listado de pasajeros y FUEC vigente.',
          'Seguimiento en tiempo real y reporte inmediato de novedades.'
        ]
      },
      {
        id: 'escolar',
        icon: 'school',
        color: '#1FA45B',
        badge: 'ESCOLAR',
        title: 'Transporte Escolar',
        desc: 'Movilidad segura para estudiantes bajo protocolos estrictos de acompañamiento, puntualidad y seguridad vial.',
        details: [
          'Verificación de paraderos autorizados y entrega responsable.',
          'Acompañamiento según normatividad vigente de transporte especial.',
          'Comunicación directa con coordinación ante cualquier ajuste de ruta.'
        ]
      },
      {
        id: 'turistico',
        icon: 'luggage',
        color: '#FF6A00',
        badge: 'TURÍSTICO',
        title: 'Transporte Turístico',
        desc: 'Servicios ocasionales, traslados grupales y recorridos especiales con vehículos confortables y documentación al día.',
        details: [
          'Expedición oportuna de FUEC para recorridos intermunicipales o locales.',
          'Asignación de vehículo acorde al tamaño del grupo y equipaje.',
          'Soporte operativo durante todo el itinerario contratado.'
        ]
      },
      {
        id: 'carga',
        icon: 'local_shipping',
        color: '#7B3FBF',
        badge: 'CARGA',
        title: 'Transporte de Carga',
        desc: 'Coordinación de despachos, seguimiento a entregas y control documental de manifiestos y cumplidos.',
        details: [
          'Programación de cargue y descargue según ventanas horarias del cliente.',
          'Monitoreo de tránsito y control de novedades en carretera.',
          'Recolección de soportes y cumplidos para cierre y facturación.'
        ]
      }
    ],

    guides: [
      {
        id: 'crear-actualizar-vehiculo',
        category: 'VEHÍCULOS',
        badgeColor: '#FF6A00',
        title: 'Cómo crear o actualizar un vehículo',
        desc: 'Registro y actualización de placas, revisión tecnomecánica y mantenimiento preventivo cada 2 meses.',
        image: 'assets/img/admon-guia-vehiculo.jpg',
        steps: [
          'Identifica si el vehículo pertenece a Flota Propia (gestión interna) o a Afiliados (mayor volumen operativo).',
          'Registra o actualiza los datos básicos del vehículo: placa, características y soportes de propiedad o afiliación.',
          'Carga la revisión tecnomecánica vigente y programa la alerta de mantenimiento preventivo cada 2 meses.',
          'Verifica que la hoja de vida del vehículo quede completa y aprobada antes de habilitarlo para asignación.'
        ],
        formLink: { status: 'pending', href: '#', label: 'Abrir formulario', note: '[Por definir] URL del formulario de creación/actualización de vehículos.' },
        videoLink: { status: 'pending', href: '#', label: 'Ver video instructivo', note: '[Por definir] URL del video instructivo.' },
        pdfLink: { status: 'pending', href: '#', label: 'Ver guía en PDF', note: '[Por definir] URL de la guía en PDF.' }
      },
      {
        id: 'hoja-vida-conductor',
        category: 'CONDUCTORES',
        badgeColor: '#1E6FD9',
        title: 'Cómo mantener al día la hoja de vida del conductor',
        desc: 'Validación de exámenes médicos, licencias de conducción vigentes y documentación reglamentaria.',
        image: 'assets/img/admon-guia-conductor.jpg',
        steps: [
          'Verifica que el conductor cuente con su licencia de conducción vigente y acorde a la categoría del vehículo.',
          'Adjunta los exámenes médicos ocupacionales vigentes y demás soportes exigidos en la hoja de vida.',
          'Actualiza oportunamente cualquier renovación de documentos antes de su fecha de vencimiento.',
          'Confirma con Admón. Servicio que el perfil del conductor quede habilitado para asignación.'
        ],
        formLink: { status: 'pending', href: '#', label: 'Abrir formulario', note: '[Por definir] URL de actualización de hojas de vida.' },
        videoLink: { status: 'pending', href: '#', label: 'Ver video instructivo', note: '[Por definir] URL del video instructivo.' },
        pdfLink: { status: 'pending', href: '#', label: 'Ver guía en PDF', note: '[Por definir] URL de la guía en PDF.' }
      },
      {
        id: 'reportar-novedad',
        category: 'WHATSAPP · RUTA',
        badgeColor: '#1FA45B',
        title: 'Cómo reportar una novedad o incidente por WhatsApp',
        desc: 'Canal principal de atención vía WhatsApp para escalar incidentes, retrasos o novedades en ruta.',
        image: 'assets/img/admon-guia-whatsapp.jpg',
        steps: [
          'Escribe de inmediato a la línea oficial de WhatsApp de Admón. Servicio indicando placa, ruta y ubicación.',
          'Describe claramente el incidente o novedad, hora del evento y si hay pasajeros o carga esperando.',
          'Adjunta evidencia fotográfica o soporte por el mismo chat para agilizar la respuesta operativa.',
          'Haz seguimiento en la línea hasta recibir confirmación de solución, relevo o cierre del evento.'
        ],
        formLink: { status: 'pending', href: '#', label: 'Abrir WhatsApp', note: '[Por definir] Enlace directo a la línea de WhatsApp del área.' },
        videoLink: { status: 'pending', href: '#', label: 'Ver video instructivo', note: '[Por definir] URL del video instructivo.' },
        pdfLink: { status: 'pending', href: '#', label: 'Ver guía en PDF', note: '[Por definir] URL de la guía en PDF.' }
      },
      {
        id: 'asignacion-vehiculo-conductor',
        category: 'ASIGNACIÓN',
        badgeColor: '#7B3FBF',
        title: 'Cómo realizar la asignación de vehículo y conductor',
        desc: 'Validación previa de flota propia o afiliada con documentos, exámenes y mantenimiento al día.',
        image: 'assets/img/admon-guia-asignacion.jpg',
        steps: [
          'Confirma el requerimiento del servicio (fecha, horario, ruta y tipo de vehículo requerido).',
          'Selecciona un vehículo habilitado de Flota Propia o Afiliados con tecnomecánica y mantenimiento al día.',
          'Asigna un conductor cuya hoja de vida tenga licencia de conducción y exámenes médicos vigentes.',
          'Emite el formato o planilla correspondiente y notifica la asignación al cliente y al conductor.'
        ],
        formLink: { status: 'pending', href: '#', label: 'Abrir formulario', note: '[Por definir] URL del módulo o formato de asignación.' },
        videoLink: { status: 'pending', href: '#', label: 'Ver video instructivo', note: '[Por definir] URL del video instructivo.' },
        pdfLink: { status: 'pending', href: '#', label: 'Ver guía en PDF', note: '[Por definir] URL de la guía en PDF.' }
      },
      {
        id: 'formatos-hojas-guia',
        category: 'FORMATOS',
        badgeColor: '#D94A38',
        title: 'Cómo diligenciar formatos y hojas de guía',
        desc: 'Uso correcto de formatos operativos, novedades y hojas de guía de conductores y vehículos.',
        image: 'assets/img/admon-guia-formatos.jpg',
        steps: [
          'Descarga o abre el formato oficial vigente según el trámite (creación de vehículo, novedad o guía).',
          'Diligencia todos los campos obligatorios sin tachones ni enmendaduras (placas, fechas, responsables).',
          'Adjunta los soportes requeridos (tecnomecánica, mantenimiento cada 2 meses, exámenes o licencias).',
          'Entrega o radica el formato completo ante Admón. Servicio para su registro y trazabilidad.'
        ],
        formLink: { status: 'pending', href: '#', label: 'Abrir formulario', note: '[Por definir] URL de formatos del área.' },
        videoLink: { status: 'pending', href: '#', label: 'Ver video instructivo', note: '[Por definir] URL del video instructivo.' },
        pdfLink: { status: 'pending', href: '#', label: 'Ver guía en PDF', note: '[Por definir] URL de la guía en PDF.' }
      }
    ],

    tipsModal: {
      badge: 'BUENAS PRÁCTICAS',
      badgeColor: '#1E6FD9',
      title: 'Tips y buenas prácticas del servicio',
      desc: 'Recomendaciones clave para mantener la flota propia y afiliada al día y responder rápido en ruta.',
      steps: [
        'Verifica siempre que el vehículo tenga su revisión tecnomecánica vigente antes de asignarlo.',
        'Cumple rigurosamente con el mantenimiento preventivo cada 2 meses y registra el soporte en la hoja de vida.',
        'Revisa que las licencias de conducción y los exámenes médicos de cada conductor estén vigentes.',
        'Diferencia claramente en los registros si el vehículo corresponde a Flota Propia o a Afiliados.',
        'Reporta cualquier incidente o novedad en ruta de inmediato por la línea oficial de WhatsApp.',
        'Adjunta evidencias claras (fotos, placas, ubicación) en el chat de WhatsApp para acelerar la atención.',
        'Mantén actualizados los formatos y hojas de guía de conductores y vehículos sin esperar al vencimiento.'
      ]
    },

    services: [
      {
        icon: 'swap_horiz',
        accent: '#1E6FD9',
        title: 'Gestión de Flota Propia y Afiliados',
        desc: 'Coordinación articulada con Flota Propia (gestión interna) y el mayor volumen operativo de vehículos afiliados.'
      },
      {
        icon: 'directions_car',
        accent: '#FF6A00',
        title: 'Creación y actualización de vehículos',
        desc: 'Registro y actualización de vehículos con sus placas, revisión tecnomecánica y documentación vigente.'
      },
      {
        icon: 'build_circle',
        accent: '#1FA45B',
        title: 'Mantenimiento preventivo (cada 2 meses)',
        desc: 'Seguimiento periódico del mantenimiento preventivo cada dos meses para garantizar seguridad operativa.'
      },
      {
        icon: 'badge',
        accent: '#7B3FBF',
        title: 'Hojas de vida (conductores y vehículos)',
        desc: 'Control integral de exámenes médicos, licencias de conducción, formatos y hojas de guía al día.'
      },
      {
        icon: 'assignment_ind',
        accent: '#1E6FD9',
        title: 'Asignación de vehículo y conductor',
        desc: 'Designación oportuna de vehículo y conductor verificando que toda su documentación esté en regla.'
      },
      {
        icon: 'chat',
        accent: '#D94A38',
        title: 'Gestión y atención de incidentes (WhatsApp)',
        desc: 'Atención ágil de novedades e incidentes en ruta a través de la línea directa de WhatsApp.'
      }
    ],

    aboutModal: {
      badge: 'CONÓCENOS',
      badgeColor: '#1E6FD9',
      image: 'Principal.jpg',
      title: 'Área de Administración del Servicio',
      desc: 'Trabajamos de la mano con Flota Propia y Afiliados para garantizar vehículos y conductores en regla y una atención ágil en ruta.',
      items: [
        'Diferenciamos y articulamos la operación de Flota Propia (gestión interna) y Afiliados (mayor volumen de operación).',
        'Gestionamos la creación y actualización de vehículos: placas, tecnomecánica y mantenimiento preventivo cada 2 meses.',
        'Mantenemos al día las hojas de vida de conductores y vehículos (exámenes médicos, licencias de conducción y formatos).',
        'Realizamos la asignación de vehículo y conductor y atendemos incidentes en ruta a través de nuestra línea de WhatsApp.'
      ]
    },

    team: [
      {
        name: '[Nombre Apellido]',
        role: 'Líder de Servicio',
        tag: 'Líder de Servicio',
        tagColor: '#FF6A00',
        summary: '[Por definir] Dirección general del área, aseguramiento de acuerdos de nivel de servicio y relación estratégica con clientes.',
        specialty: '[Especialidad por definir]',
        photo: '',
        demo: true
      },
      {
        name: '[Nombre Apellido]',
        role: 'Coordinador de Programación',
        tag: 'Coordinador de Programación',
        tagColor: '#1E6FD9',
        summary: '[Por definir] Planeación de turnos, optimización de recorridos y balanceo de capacidad operativa.',
        specialty: '[Especialidad por definir]',
        photo: '',
        demo: true
      },
      {
        name: '[Nombre Apellido]',
        role: 'Analista de Despacho',
        tag: 'Analista de Despacho',
        tagColor: '#1FA45B',
        summary: '[Por definir] Asignación de vehículos y conductores, validación de FUEC y control de salidas en tiempo real.',
        specialty: '[Especialidad por definir]',
        photo: '',
        demo: true
      },
      {
        name: '[Nombre Apellido]',
        role: 'Auxiliar de Servicio',
        tag: 'Auxiliar de Servicio',
        tagColor: '#7B3FBF',
        summary: '[Por definir] Seguimiento en ruta, verificación de planillas y consolidación de soportes para liquidación.',
        specialty: '[Especialidad por definir]',
        photo: '',
        demo: true
      },
      {
        name: '[Nombre Apellido]',
        role: 'Atención al Cliente',
        tag: 'Atención al Cliente',
        tagColor: '#D94A38',
        summary: '[Por definir] Canal de comunicación directa con usuarios, gestión de novedades y seguimiento de PQRS.',
        specialty: '[Especialidad por definir]',
        photo: '',
        demo: true
      }
    ],

    teamNotice: {
      text: 'Los nombres, fotografías y especialidades mostrados son placeholders editables en js/admon-servicio.js hasta recibir los datos oficiales del equipo.'
    },

    process: [
      {
        icon: 'directions_car',
        title: 'Registro y actualización',
        desc: 'Creación o actualización de vehículos (placas, tecnomecánica) y hojas de vida.'
      },
      {
        icon: 'fact_check',
        title: 'Validación en regla',
        desc: 'Control de mantenimiento preventivo cada 2 meses, exámenes médicos y licencias.'
      },
      {
        icon: 'assignment_ind',
        title: 'Asignación',
        desc: 'Designación de vehículo y conductor en Flota Propia o Afiliados.'
      },
      {
        icon: 'my_location',
        title: 'Ejecución y seguimiento',
        desc: 'Control del servicio con formatos y hojas de guía actualizadas.'
      },
      {
        icon: 'chat',
        title: 'Atención por WhatsApp',
        desc: 'Gestión inmediata de novedades e incidentes en ruta vía WhatsApp.'
      }
    ],

    policies: [
      {
        icon: 'event_available',
        badge: 'PROCEDIMIENTO',
        code: 'P-XX',
        version: 'Versión XX',
        date: '[Por definir]',
        title: 'Procedimiento de programación y despacho de servicios',
        desc: 'Reglas de anticipación, validación documental y asignación de recursos para todos los servicios.',
        highlights: [
          'Tiempos mínimos de solicitud y confirmación ([Por definir]).',
          'Validación previa de documentos de vehículo y conductor.',
          'Emisión y control de FUEC / planilla antes del despacho.'
        ],
        doc: { status: 'pending', href: '#', label: 'Ver documento oficial', note: '[Por definir] Enlace al documento oficial.' }
      },
      {
        icon: 'emergency_share',
        badge: 'PROTOCOLO',
        code: 'PR-XX',
        version: 'Versión XX',
        date: '[Por definir]',
        title: 'Protocolo de atención de novedades e incidentes en ruta',
        desc: 'Ruta de escalamiento y tiempos de respuesta ante fallas, retrasos o contingencias viales.',
        highlights: [
          'Notificación inmediata a línea prioritaria 24/7.',
          'Plan de contingencia y relevo vehicular cuando aplique.',
          'Registro de evidencias y cierre documentado.'
        ],
        doc: { status: 'pending', href: '#', label: 'Ver documento oficial', note: '[Por definir] Enlace al documento oficial.' }
      },
      {
        icon: 'forum',
        badge: 'ATENCIÓN',
        code: 'P-XX',
        version: 'Versión XX',
        date: '[Por definir]',
        title: 'Procedimiento de PQRS',
        desc: 'Lineamientos para recepción, análisis, respuesta oportuna y mejora continua frente al cliente.',
        highlights: [
          'Radicación única con trazabilidad de caso.',
          'Tiempos máximos de respuesta según tipo ([Por definir]).',
          'Análisis de causa raíz y acciones preventivas.'
        ],
        doc: { status: 'pending', href: '#', label: 'Ver documento oficial', note: '[Por definir] Enlace al documento oficial.' }
      },
      {
        icon: 'verified_user',
        badge: 'PESV',
        code: 'L-XX',
        version: 'Versión XX',
        date: '[Por definir]',
        title: 'Lineamientos de seguridad vial (PESV) para el servicio',
        desc: 'Estándares de prevención, inspección preoperacional y hábitos seguros en toda operación.',
        highlights: [
          'Inspección preoperacional obligatoria antes de iniciar ruta.',
          'Respeto por límites de velocidad y pausas activas.',
          'Cumplimiento normativo de transporte especial y carga.'
        ],
        doc: { status: 'pending', href: '#', label: 'Ver documento oficial', note: '[Por definir] Enlace al documento oficial.' }
      }
    ],

    faqs: [
      {
        q: '¿Con cuánta anticipación debo solicitar un servicio?',
        a: '[Por definir] Se recomienda registrar las solicitudes con la anticipación mínima definida en el procedimiento vigente para garantizar disponibilidad de flota y expedición oportuna del FUEC.'
      },
      {
        q: '¿Cómo solicito un cambio de horario, ruta o cancelación?',
        a: '[Por definir] Comunícate de inmediato por el canal oficial de programación indicando el número de solicitud o ruta asignada para validar el ajuste sin generar sobrecostos.'
      },
      {
        q: '¿Qué debo hacer ante un accidente, varada o incidente en ruta?',
        a: 'Reporta el evento inmediatamente a la línea de emergencia 24/7 del área indicando placa, ubicación exacta y estado de los ocupantes para activar el protocolo de contingencia y relevo.'
      },
      {
        q: '¿Cómo consulto el estado o vehículo asignado de un servicio?',
        a: 'Ingresa desde el acceso rápido "Consultar programación" o comunícate con Coordinación de Despacho con el código o fecha de tu solicitud.'
      },
      {
        q: '¿Cuáles son los horarios de atención administrativa y operativa?',
        a: 'La atención administrativa opera en horario hábil [Por definir], y para novedades activas en ruta contamos con línea de emergencia operativa 24/7 [Por definir].'
      },
      {
        q: '¿Qué documentos son indispensables para cerrar un servicio?',
        a: 'Planilla de viaje o cumplido firmado y legible por el usuario/cliente, junto con los soportes de novedades o servicios adicionales autorizados.'
      }
    ],

    contact: [
      {
        icon: 'schedule',
        title: 'Horario de atención',
        value: '[Por definir]',
        note: 'Atención administrativa para programación y solicitudes.',
        emergency: false
      },
      {
        icon: 'chat',
        title: 'Línea WhatsApp (Incidentes)',
        value: '[Número WhatsApp — Por definir]',
        note: 'Canal principal para reportar incidentes y novedades en ruta.',
        emergency: true
      },
      {
        icon: 'mail',
        title: 'Correo del área',
        value: '[correo@tranes.com.co — Por definir]',
        note: 'Canal escrito para soportes y confirmaciones.',
        emergency: false
      },
      {
        icon: 'call',
        title: 'Extensión interna',
        value: '[Ext. XXX — Por definir]',
        note: 'Comunicación directa con el equipo de coordinación.',
        emergency: false
      }
    ],

    footer: {
      tagline: 'Intranet Corporativa & Ecosistema Digital | TRANES S.A.S.',
      middleLinks: [
        { label: 'Accesos', href: '#accesos' },
        { label: 'Servicios', href: '#tipos-servicio' },
        { label: 'Guías', href: '#guias' },
        { label: 'Proceso', href: '#proceso' },
        { label: 'Contacto', href: '#contacto' }
      ]
    }
  };

  /* ========================================================================
     2. MOTOR DE RENDERIZADO Y ACCESIBILIDAD
     ======================================================================== */
  var CFG = root.ADMON_CONFIG;
  var toastTimer = null;
  var lastFocusedEl = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function icon(name) {
    return '<span class="material-symbols-outlined" aria-hidden="true">' + esc(name) + '</span>';
  }

  function showToast(msg) {
    var toast = document.getElementById('admon-toast');
    if (!toast) return;
    toast.innerHTML = icon('info') + '<span>' + esc(msg) + '</span>';
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('show');
    }, 3600);
  }

  function resolveLink(linkKey) {
    return (CFG.links && CFG.links[linkKey]) || { status: 'pending', href: '#', note: '[Por definir]' };
  }

  /* Hidrata enlaces globales con data-link */
  function hydrateLinks() {
    document.querySelectorAll('[data-link]').forEach(function (el) {
      var info = resolveLink(el.getAttribute('data-link'));
      if (info.status === 'ok' && info.href && info.href !== '#') {
        el.setAttribute('href', info.href);
        if (/^https?:/i.test(info.href)) {
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener');
        }
      } else {
        el.setAttribute('href', '#');
        el.setAttribute('data-pending-msg', info.note || '[Por definir]');
      }
    });
  }

  /* 1. Navegación */
  function renderNav() {
    var areasBox = document.getElementById('menu-areas');
    if (areasBox && CFG.nav.areas) {
      areasBox.innerHTML = CFG.nav.areas.map(function (a) {
        return '<a href="' + esc(a.href) + '"' + (a.current ? ' aria-current="page"' : '') + '>' +
          icon('chevron_right') + esc(a.label) + '</a>';
      }).join('');
    }
    var fmtBox = document.getElementById('menu-formatos');
    if (fmtBox && CFG.nav.formatos) {
      fmtBox.innerHTML = CFG.nav.formatos.map(function (f) {
        return '<a href="' + esc(f.href) + '">' + icon('description') + esc(f.label) + '</a>';
      }).join('');
    }
    var sgiBox = document.getElementById('menu-sgi');
    if (sgiBox && CFG.nav.sgi) {
      sgiBox.innerHTML = CFG.nav.sgi.map(function (s) {
        return '<a href="' + esc(s.href) + '">' + icon('verified_user') + esc(s.label) + '</a>';
      }).join('');
    }
  }

  /* 2. Hero */
  function renderHero() {
    var h = CFG.hero;
    if (!h) return;
    var img = document.getElementById('hero-img');
    if (img) {
      img.src = h.image;
      img.alt = h.imageAlt;
      img.addEventListener('error', function () {
        img.style.display = 'none';
      });
    }
    var badge = document.getElementById('hero-badge');
    if (badge) badge.innerHTML = icon('directions_bus') + ' ' + esc(h.badge);
    var slogan = document.getElementById('hero-slogan');
    if (slogan) slogan.textContent = h.slogan;
    var sub = document.getElementById('hero-sub');
    if (sub) sub.textContent = h.subtitle;
  }

  /* 3. Accesos rápidos */
  function renderQuickLinks() {
    var box = document.getElementById('quick-grid');
    if (!box) return;
    box.innerHTML = CFG.quickLinks.map(function (q) {
      var target = resolveLink(q.linkKey);
      var isOk = target.status === 'ok' && target.href && target.href !== '#';
      return '<a class="ti-quick-card" href="' + esc(isOk ? target.href : '#') + '"' +
        (isOk && /^https?:/i.test(target.href) ? ' target="_blank" rel="noopener"' : '') +
        (!isOk ? ' data-pending-msg="' + esc(target.note || '[Por definir]') + '"' : '') + '>' +
        '<span class="ti-quick-icon" style="background:' + esc(q.color) + ';" aria-hidden="true">' + icon(q.icon) + '</span>' +
        '<div class="ti-quick-text"><h3>' + esc(q.title) + '</h3><p>' + esc(q.desc) + '</p></div>' +
        '<span class="ti-quick-go" aria-hidden="true">' + icon('arrow_forward') + '</span>' +
        '</a>';
    }).join('');
  }

  /* 4. Indicadores del servicio + animación de conteo */
  function renderKpis() {
    var box = document.getElementById('kpi-grid');
    if (!box) return;
    box.innerHTML = CFG.kpis.map(function (k) {
      return '<article class="admon-kpi-card">' +
        '<div class="admon-kpi-top">' +
        '<span class="admon-kpi-icon" style="--kpi-bg:' + esc(k.bg) + ';--kpi-color:' + esc(k.color) + ';" aria-hidden="true">' + icon(k.icon) + '</span>' +
        '<span class="admon-kpi-tag">' + esc(k.tag) + '</span>' +
        '</div>' +
        '<div class="admon-kpi-value" data-target="' + esc(k.value) + '" data-suffix="' + esc(k.suffix) + '">0' + esc(k.suffix) + '</div>' +
        '<div class="admon-kpi-label">' + esc(k.label) + '</div>' +
        '<div class="admon-kpi-note">' + esc(k.note) + '</div>' +
        '</article>';
    }).join('');

    animateKpis();
  }

  function animateKpis() {
    var counters = document.querySelectorAll('.admon-kpi-value[data-target]');
    if (!counters.length) return;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setFinal(el) {
      el.textContent = el.getAttribute('data-target') + (el.getAttribute('data-suffix') || '');
    }

    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(setFinal);
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        obs.unobserve(el);
        var target = parseInt(el.getAttribute('data-target'), 10) || 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var duration = 700;
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var progress = Math.min((ts - start) / duration, 1);
          var current = Math.round(progress * target);
          el.textContent = current + suffix;
          if (progress < 1) {
            window.requestAnimationFrame(step);
          }
        }
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.25 });

    counters.forEach(function (c) { obs.observe(c); });
  }

  /* 5. Tipos de servicio */
  function renderServiceTypes() {
    var box = document.getElementById('types-grid');
    if (!box) return;
    box.innerHTML = CFG.serviceTypes.map(function (t) {
      return '<article class="admon-type-card">' +
        '<span class="admon-type-icon" style="--type-color:' + esc(t.color) + ';" aria-hidden="true">' + icon(t.icon) + '</span>' +
        '<h3>' + esc(t.title) + '</h3>' +
        '<p>' + esc(t.desc) + '</p>' +
        '<button type="button" class="admon-type-btn" data-service-type="' + esc(t.id) + '">' +
        'Ver detalle ' + icon('arrow_forward') +
        '</button>' +
        '</article>';
    }).join('');
  }

  /* 6. Guías y tutoriales */
  function renderGuides() {
    var box = document.getElementById('guide-grid');
    if (!box) return;
    box.innerHTML = CFG.guides.map(function (g) {
      return '<article class="ti-guide-card">' +
        '<div class="ti-guide-media">' +
        '<img src="' + esc(g.image) + '" alt="' + esc(g.title) + '" width="640" height="360" loading="lazy" />' +
        '</div>' +
        '<div class="ti-guide-body">' +
        '<span class="ti-tag" style="background:' + esc(g.badgeColor) + ';">' + esc(g.category) + '</span>' +
        '<h3>' + esc(g.title) + '</h3>' +
        '<p>' + esc(g.desc) + '</p>' +
        '<button type="button" class="ti-guide-open" data-guide="' + esc(g.id) + '">' +
        'Ver guía ' + icon('arrow_forward') +
        '</button>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  /* 7. ¿Qué hace el área? */
  function renderServices() {
    var box = document.getElementById('services-grid');
    if (!box) return;
    box.innerHTML = CFG.services.map(function (s) {
      return '<article class="ti-service">' +
        '<span class="ti-service-icon" style="--sa:' + esc(s.accent) + ';" aria-hidden="true">' + icon(s.icon) + '</span>' +
        '<div><h3>' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p></div>' +
        '</article>';
    }).join('');
  }

  /* 8. Equipo */
  function renderTeam() {
    var box = document.getElementById('team-grid');
    if (!box) return;
    box.innerHTML = CFG.team.map(function (m, idx) {
      var photoHtml = m.photo
        ? '<img src="' + esc(m.photo) + '" alt="Foto de ' + esc(m.name) + '" width="400" height="500" loading="lazy" />'
        : '<span class="ti-member-initials" role="img" aria-label="Foto placeholder">0' + (idx + 1) + '</span>' +
        '<span class="ti-member-demo ti-member-demo--pending">Placeholder</span>';

      return '<article class="ti-member">' +
        '<div class="ti-member-photo">' + photoHtml + '</div>' +
        '<div class="ti-member-body">' +
        '<h3 class="ti-member-name">' + esc(m.name) + '</h3>' +
        '<p class="ti-member-role">' + esc(m.role) + '</p>' +
        '<span class="ti-member-tag" style="--tag-color:' + esc(m.tagColor) + ';">' + esc(m.tag) + '</span>' +
        '<p class="ti-member-summary">' + esc(m.summary) + '</p>' +
        '<p class="ti-member-specialty">' + icon('workspace_premium') + '<span>' + esc(m.specialty) + '</span></p>' +
        '</div>' +
        '</article>';
    }).join('');

    var notice = document.getElementById('team-notice');
    if (notice && CFG.teamNotice) {
      notice.innerHTML = icon('info') + '<span>' + esc(CFG.teamNotice.text) + '</span>';
      notice.hidden = false;
    }
  }

  /* 9. Proceso de servicio (5 pasos) */
  function renderProcess() {
    var box = document.getElementById('process-steps');
    if (!box) return;
    box.innerHTML = CFG.process.map(function (step, i) {
      return '<li class="ti-step">' +
        '<div class="ti-step-top">' +
        '<span class="ti-step-num">' + (i + 1) + '</span>' +
        '<span class="ti-step-icon" aria-hidden="true">' + icon(step.icon) + '</span>' +
        '</div>' +
        '<h3>' + esc(step.title) + '</h3>' +
        '<p>' + esc(step.desc) + '</p>' +
        '</li>';
    }).join('');
  }

  /* 10. Centro de políticas y procedimientos */
  function renderPolicies() {
    var box = document.getElementById('policies-grid');
    if (!box) return;
    box.innerHTML = CFG.policies.map(function (p) {
      var isOk = p.doc && p.doc.status === 'ok' && p.doc.href && p.doc.href !== '#';
      var action = '<a class="ti-policy-link" href="' + esc(isOk ? p.doc.href : '#') + '"' +
        (isOk ? ' target="_blank" rel="noopener"' : ' data-pending-msg="' + esc((p.doc && p.doc.note) || '[Por definir]') + '"') + '>' +
        icon('open_in_new') + esc((p.doc && p.doc.label) || 'Ver documento oficial') + '</a>';

      var points = '<ul class="ti-policy-points">' +
        p.highlights.map(function (pt) {
          return '<li>' + icon('check_circle') + '<span>' + esc(pt) + '</span></li>';
        }).join('') +
        '</ul>';

      return '<article class="ti-policy-item ti-policy-card">' +
        '<div class="ti-policy-header">' +
        '<div class="ti-policy-icon-wrap">' + icon(p.icon) + '</div>' +
        '<span class="ti-policy-badge">' + esc(p.badge) + '</span>' +
        '</div>' +
        '<div class="ti-policy-meta">' +
        '<span class="ti-policy-code">' + esc(p.code) + '</span>' +
        '<span class="ti-policy-ver">' + esc(p.version) + '</span>' +
        '<span class="ti-policy-date">' + icon('event') + esc(p.date) + '</span>' +
        '</div>' +
        '<h3 class="ti-policy-title">' + esc(p.title) + '</h3>' +
        '<p class="ti-policy-desc">' + esc(p.desc) + '</p>' +
        points +
        '<div class="ti-policy-footer">' + action + '</div>' +
        '</article>';
    }).join('');
  }

  /* 11. Preguntas frecuentes (Acordeón accesible) */
  function renderFaqs() {
    var box = document.getElementById('faq-list');
    if (!box) return;
    box.innerHTML = CFG.faqs.map(function (f, i) {
      var panelId = 'faq-panel-' + i;
      return '<div class="admon-faq-item">' +
        '<button type="button" class="admon-faq-trigger" aria-expanded="false" aria-controls="' + panelId + '">' +
        '<span>' + esc(f.q) + '</span>' +
        icon('expand_more') +
        '</button>' +
        '<div class="admon-faq-panel" id="' + panelId + '" hidden>' + esc(f.a) + '</div>' +
        '</div>';
    }).join('');

    box.addEventListener('click', function (e) {
      var btn = e.target.closest('.admon-faq-trigger');
      if (!btn) return;
      var item = btn.closest('.admon-faq-item');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (item) item.classList.toggle('is-open', !expanded);
      if (panel) panel.hidden = expanded;
    });
  }

  /* 12. Contacto y horarios */
  function renderContact() {
    var box = document.getElementById('contact-grid');
    if (!box) return;
    box.innerHTML = CFG.contact.map(function (c) {
      return '<article class="admon-contact-card' + (c.emergency ? ' admon-contact-card--emergency' : '') + '">' +
        '<span class="admon-contact-icon" aria-hidden="true">' + icon(c.icon) + '</span>' +
        '<div>' +
        '<h3>' + esc(c.title) + '</h3>' +
        '<p class="admon-contact-value">' + esc(c.value) + '</p>' +
        '<p class="admon-contact-note">' + esc(c.note) + '</p>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  /* 13. Footer */
  function renderFooter() {
    var tagline = document.getElementById('footer-tagline');
    if (tagline && CFG.footer.tagline) tagline.textContent = CFG.footer.tagline;

    var crumb = document.getElementById('footer-breadcrumb');
    if (crumb && CFG.site.breadcrumb) {
      crumb.innerHTML = CFG.site.breadcrumb.map(function (label, i) {
        var isLast = i === CFG.site.breadcrumb.length - 1;
        var node = isLast
          ? '<strong>' + esc(label) + '</strong>'
          : '<a href="' + esc(i === 0 ? 'index.html' : 'index.html#areas') + '">' + esc(label) + '</a>';
        return (i > 0 ? icon('chevron_right') : '') + node;
      }).join('');
    }

    var links = document.getElementById('footer-links');
    if (links && CFG.footer.middleLinks) {
      links.innerHTML = CFG.footer.middleLinks.map(function (l, i) {
        return (i > 0 ? '<span class="sep" aria-hidden="true">|</span>' : '') +
          '<a href="' + esc(l.href) + '">' + esc(l.label) + '</a>';
      }).join('');
    }
  }

  /* ========================================================================
     3. GESTIÓN DE MODALES ACCESIBLES (Foco atrapado, ESC, Backdrop, Scroll Lock)
     ======================================================================== */
  var dialog = document.getElementById('admon-dialog');

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
  }

  function openModal(opts, triggerEl) {
    if (!dialog) return;
    lastFocusedEl = triggerEl || document.activeElement;

    var media = document.getElementById('dlg-media');
    var headerSimple = document.getElementById('dlg-header-simple');
    var img = document.getElementById('dlg-img');
    var tag = document.getElementById('dlg-tag');
    var title = document.getElementById('dlg-title');
    var desc = document.getElementById('dlg-desc');
    var tagSimple = document.getElementById('dlg-tag-simple');
    var titleSimple = document.getElementById('dlg-title-simple');
    var descSimple = document.getElementById('dlg-desc-simple');
    var extra = document.getElementById('dlg-extra');
    var steps = document.getElementById('dlg-steps');
    var actions = document.getElementById('dlg-actions');

    if (opts.image) {
      media.hidden = false;
      headerSimple.hidden = true;
      img.src = opts.image;
      img.alt = opts.title;
      tag.style.display = 'inline-flex';
      tag.textContent = opts.badge || '';
      tag.style.background = opts.badgeColor || '#FF6A00';
      title.style.display = 'block';
      title.textContent = opts.title || '';
      desc.style.display = 'block';
      desc.textContent = opts.desc || '';
    } else {
      media.hidden = true;
      headerSimple.hidden = false;
      tagSimple.textContent = opts.badge || '';
      tagSimple.style.background = opts.badgeColor || '#1E6FD9';
      titleSimple.textContent = opts.title || '';
      descSimple.textContent = opts.desc || '';
      tag.style.display = 'none';
      title.style.display = 'none';
      desc.style.display = 'none';
    }

    if (opts.extraHtml) {
      extra.innerHTML = opts.extraHtml;
      extra.hidden = false;
    } else {
      extra.innerHTML = '';
      extra.hidden = true;
    }

    steps.className = 'ti-dialog-steps' + (opts.scrollableSteps ? ' admon-dialog-steps--scroll' : '');
    steps.innerHTML = (opts.steps || []).map(function (st) {
      return '<li>' + esc(st) + '</li>';
    }).join('');

    actions.innerHTML = opts.actionsHtml || (
      '<button type="button" class="ti-btn-outline" data-close-dialog>' + icon('close') + ' Cerrar</button>'
    );

    dialog.classList.add('is-active');
    dialog.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (typeof window.tranesPositionModal === 'function') {
      window.tranesPositionModal(dialog, dialog.querySelector('.ti-dialog'), triggerEl);
    }

    var focusables = getFocusable(dialog);
    if (focusables.length) focusables[0].focus();
  }

  function closeModal() {
    if (!dialog || !dialog.classList.contains('is-active')) return;
    dialog.classList.remove('is-active');
    dialog.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function actionBtnHtml(linkObj, cls, labelHtml) {
    var isOk = linkObj && linkObj.status === 'ok' && linkObj.href && linkObj.href !== '#';
    if (isOk) {
      return '<a class="' + cls + '" href="' + esc(linkObj.href) + '" target="_blank" rel="noopener">' + labelHtml + '</a>';
    }
    return '<button type="button" class="' + cls + '" data-pending-msg="' + esc((linkObj && linkObj.note) || '[Por definir]') + '">' + labelHtml + '</button>';
  }

  function setupInteractions() {
    document.addEventListener('click', function (e) {
      var pending = e.target.closest('[data-pending-msg]');
      if (pending) {
        e.preventDefault();
        showToast(pending.getAttribute('data-pending-msg'));
        return;
      }

      var guideBtn = e.target.closest('[data-guide]');
      if (guideBtn) {
        var gid = guideBtn.getAttribute('data-guide');
        var g = CFG.guides.find(function (item) { return item.id === gid; });
        if (g) {
          var actions =
            actionBtnHtml(g.formLink, 'ti-btn-primary', icon('open_in_new') + ' ' + esc(g.formLink.label)) +
            actionBtnHtml(g.videoLink, 'ti-btn-outline', icon('play_circle') + ' ' + esc(g.videoLink.label)) +
            actionBtnHtml(g.pdfLink, 'ti-btn-outline', icon('picture_as_pdf') + ' ' + esc(g.pdfLink.label)) +
            '<button type="button" class="ti-btn-outline" data-close-dialog>' + icon('close') + ' Cerrar</button>';

          openModal({
            image: g.image,
            badge: g.category,
            badgeColor: g.badgeColor,
            title: g.title,
            desc: g.desc,
            steps: g.steps,
            actionsHtml: actions
          }, guideBtn);
        }
        return;
      }

      var typeBtn = e.target.closest('[data-service-type]');
      if (typeBtn) {
        var tid = typeBtn.getAttribute('data-service-type');
        var t = CFG.serviceTypes.find(function (item) { return item.id === tid; });
        if (t) {
          openModal({
            badge: t.badge,
            badgeColor: t.color,
            title: t.title,
            desc: t.desc,
            steps: t.details,
            actionsHtml:
              actionBtnHtml(CFG.links.solicitarServicio, 'ti-btn-primary', icon('add_task') + ' Solicitar servicio') +
              '<button type="button" class="ti-btn-outline" data-close-dialog>' + icon('close') + ' Cerrar</button>'
          }, typeBtn);
        }
        return;
      }

      if (e.target.closest('#btn-tips-practicas')) {
        var tm = CFG.tipsModal;
        openModal({
          badge: tm.badge,
          badgeColor: tm.badgeColor,
          title: tm.title,
          desc: tm.desc,
          steps: tm.steps,
          scrollableSteps: true
        }, e.target.closest('#btn-tips-practicas'));
        return;
      }

      if (e.target.closest('#btn-conocenos')) {
        var ab = CFG.aboutModal;
        openModal({
          image: ab.image,
          badge: ab.badge,
          badgeColor: ab.badgeColor,
          title: ab.title,
          desc: ab.desc,
          steps: ab.items,
          actionsHtml:
            '<a class="ti-btn-primary" href="#tipos-servicio" data-close-dialog>' + icon('commute') + ' Ver servicios</a>' +
            '<button type="button" class="ti-btn-outline" data-close-dialog>' + icon('close') + ' Cerrar</button>'
        }, e.target.closest('#btn-conocenos'));
        return;
      }

      if (e.target.closest('[data-close-dialog]') || e.target === dialog) {
        closeModal();
      }
    });

    /* Escape y trampa de foco Tab dentro del modal */
    document.addEventListener('keydown', function (e) {
      if (!dialog || !dialog.classList.contains('is-active')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'Tab') {
        var focusables = getFocusable(dialog);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ========================================================================
     4. ARRANQUE
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    renderNav();
    renderHero();
    renderQuickLinks();
    renderKpis();
    renderServiceTypes();
    renderGuides();
    renderServices();
    renderTeam();
    renderProcess();
    renderPolicies();
    renderFaqs();
    renderContact();
    renderFooter();
    hydrateLinks();
    setupInteractions();
  });
})(window);
