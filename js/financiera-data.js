/**
 * TRANES S.A.S. - Área Financiera
 * Archivo de Datos Editables (KPIs, Calendario, Accesos Rápidos, Formatos, Equipos y FAQs)
 * =======================================================================================
 * Puedes modificar libremente los textos, valores, correos, extensiones y nombres de archivos aquí.
 */

const FINANCIERA_DATA = {
  // 1. INDICADORES CLAVE (KPIs) ANIMADOS DEL HUB
  kpis: [
    {
      id: 'dias-cartera',
      label: 'Días de Rotación Cartera',
      val: 38,
      suffix: ' días',
      trend: '-4.2% vs mes anterior',
      trendType: 'positive',
      icon: 'timelapse',
      subarea: 'Cartera'
    },
    {
      id: 'pagos-programados',
      label: 'Cumplimiento Pagos',
      val: 99.4,
      decimals: 1,
      suffix: '%',
      trend: 'Pagos ejecutados a tiempo',
      trendType: 'positive',
      icon: 'task_alt',
      subarea: 'Tesorería'
    },
    {
      id: 'facturas-mes',
      label: 'Facturas Emitidas (Mes)',
      val: 1845,
      suffix: '',
      trend: '100% validadas DIAN',
      trendType: 'positive',
      icon: 'receipt_long',
      subarea: 'Facturación'
    },
    {
      id: 'tiempo-respuesta',
      label: 'Tiempo Prom. Radicación',
      val: 24,
      suffix: ' hrs',
      trend: 'Gestión y radicación oportuna',
      trendType: 'positive',
      icon: 'timer',
      subarea: 'General'
    }
  ],

  // 2. ACCESOS RÁPIDOS PRINCIPALES (4 ÍTEMS EXACTOS AL SISTEMA DE INTRANET)
  quickAccess: [
    {
      title: 'Consultas y Trámites',
      desc: 'Canales y procedimientos del área financiera.',
      icon: 'contact_support',
      subarea: 'General',
      color: '#187a52',
      linkTab: 'cartera'
    },
    {
      title: 'Estados de Cuenta',
      desc: 'Consulta de saldos pendientes y pagos.',
      icon: 'account_balance_wallet',
      subarea: 'Cartera',
      color: '#1f6fd0',
      linkTab: 'cartera'
    },
    {
      title: 'Programación de Pagos',
      desc: 'Lotes y fechas de dispersión a proveedores.',
      icon: 'calendar_month',
      subarea: 'Tesorería',
      color: '#ff6600',
      linkTab: 'tesoreria'
    },
    {
      title: 'Facturación & DIAN',
      desc: 'Validación de CUFE y emisión oportuna.',
      icon: 'receipt_long',
      subarea: 'Facturación',
      color: '#7b1fa2',
      linkTab: 'facturacion'
    }
  ],

  // 3. CALENDARIO FINANCIERO Y FECHAS DE CORTE
  calendario: [
    {
      fecha: 'Cada Martes (12:00 m.)',
      titulo: 'Corte Límite de Radicación de Facturas Proveedores',
      subarea: 'Tesorería',
      tagColor: '#10B981',
      descripcion: 'Facturas radicadas y aprobadas en el sistema antes del mediodía entran al lote de pago del viernes de esa misma semana.'
    },
    {
      fecha: 'Cada Viernes (2:00 p.m. - 5:00 p.m.)',
      titulo: 'Dispersión y Pagos Electrónicos a Proveedores',
      subarea: 'Tesorería',
      tagColor: '#10B981',
      descripcion: 'Ejecución de transferencias bancarias a cuentas inscritas. Los comprobantes se remiten al correo registrado del proveedor.'
    },
    {
      fecha: 'Día 25 de cada mes',
      titulo: 'Corte Operativo para Novedades de Facturación',
      subarea: 'Facturación',
      tagColor: '#A855F7',
      descripcion: 'Fecha límite para radicar cambios de tarifas, centros de costos y solicitudes de anulación con impacto en el mes corriente.'
    },
    {
      fecha: 'Último día hábil del mes',
      titulo: 'Cierre Contable y Emisión Masiva de Estados de Cuenta',
      subarea: 'Cartera',
      tagColor: '#3B82F6',
      descripcion: 'Envío de estados de cuenta a clientes con saldos vencidos y conciliación de extractos bancarios.'
    }
  ],

  // 4. FORMATOS Y DOCUMENTOS DESCARGABLES
  formatos: [
    {
      id: 'fmt-01',
      codigo: 'FIN-FOR-001',
      nombre: 'Formato de Solicitud de Creación / Actualización de Clientes',
      subarea: 'Cartera',
      color: '#3B82F6',
      categoria: 'Clientes',
      tipo: 'XLSX',
      tamano: '145 KB',
      version: 'v4.2 (2026)',
      url: '#descarga-formato-001'
    },
    {
      id: 'fmt-02',
      codigo: 'FIN-FOR-004',
      nombre: 'Solicitud de Paz y Salvo Comercial y Financiero',
      subarea: 'Cartera',
      color: '#3B82F6',
      categoria: 'Certificados',
      tipo: 'PDF',
      tamano: '210 KB',
      version: 'v3.0 (2026)',
      url: '#descarga-formato-004'
    },
    {
      id: 'fmt-03',
      codigo: 'FIN-FOR-012',
      nombre: 'Inscripción y Actualización de Cuentas Bancarias Proveedores',
      subarea: 'Tesorería',
      color: '#10B981',
      categoria: 'Proveedores',
      tipo: 'PDF',
      tamano: '320 KB',
      version: 'v5.1 (2026)',
      url: '#descarga-formato-012'
    },
    {
      id: 'fmt-04',
      codigo: 'FIN-FOR-015',
      nombre: 'Planilla de Legalización de Anticipos y Gastos de Viaje',
      subarea: 'Tesorería',
      color: '#10B981',
      categoria: 'Colaboradores',
      tipo: 'XLSX',
      tamano: '260 KB',
      version: 'v2.8 (2026)',
      url: '#descarga-formato-015'
    },
    {
      id: 'fmt-05',
      codigo: 'FIN-FOR-020',
      nombre: 'Solicitud y Justificación de Nota Crédito / Débito Electrónica',
      subarea: 'Facturación',
      color: '#A855F7',
      categoria: 'Facturación',
      tipo: 'DOCX',
      tamano: '185 KB',
      version: 'v4.0 (2026)',
      url: '#descarga-formato-020'
    },
    {
      id: 'fmt-06',
      codigo: 'FIN-GUI-003',
      nombre: 'Guía Rápida para Radicación de Facturación Electrónica DIAN',
      subarea: 'Facturación',
      color: '#A855F7',
      categoria: 'Guías',
      tipo: 'PDF',
      tamano: '1.4 MB',
      version: 'v2.0 (2026)',
      url: '#descarga-guia-dian'
    }
  ],

  // 5. EQUIPO DE CONTACTO POR SUBÁREA
  equipos: {
    cartera: [
      {
        nombre: 'Carolina Rojas Silva',
        cargo: 'Líder de Cartera y Crédito',
        correo: 'cartera@tranes.com.co',
        extension: 'Ext. 1041',
        foto: 'assets/fin-calculadora-reportes.jpg',
        badge: 'Gestión Comercial'
      },
      {
        nombre: 'Andrés Felipe Morales',
        cargo: 'Analista de Cuentas por Cobrar',
        correo: 'cobranzas@tranes.com.co',
        extension: 'Ext. 1042',
        foto: 'assets/fin-grafica-kpi.jpg',
        badge: 'Conciliaciones'
      }
    ],
    tesoreria: [
      {
        nombre: 'Mauricio Valencia G.',
        cargo: 'Jefe de Tesorería y Flujo de Caja',
        correo: 'tesoreria@tranes.com.co',
        extension: 'Ext. 1045',
        foto: 'assets/fin-calculadora-reportes.jpg',
        badge: 'Pagos y Bancos'
      },
      {
        nombre: 'Valeria Gómez Peña',
        cargo: 'Analista de Pagos a Proveedores',
        correo: 'pagosproveedores@tranes.com.co',
        extension: 'Ext. 1046',
        foto: 'assets/fin-documentos-gafas.jpg',
        badge: 'Programación'
      }
    ],
    facturacion: [
      {
        nombre: 'Diana Marcela Castro',
        cargo: 'Coordinadora de Facturación DIAN',
        correo: 'facturacion@tranes.com.co',
        extension: 'Ext. 1048',
        foto: 'assets/fin-documentos-gafas.jpg',
        badge: 'Emisión y CUFE'
      },
      {
        nombre: 'Julián David Ospina',
        cargo: 'Analista de Notas Crédito y DIAN',
        correo: 'asistentefacturacion@tranes.com.co',
        extension: 'Ext. 1049',
        foto: 'assets/fin-grafica-kpi.jpg',
        badge: 'Rechazos y Ajustes'
      }
    ]
  },

  // 6. PREGUNTAS FRECUENTES (FAQS) EN ACORDEÓN
  faqs: [
    {
      subarea: 'Cartera',
      pregunta: '¿Cómo solicito un certificado de Paz y Salvo para un cliente?',
      respuesta: 'Diligencia el formato FIN-FOR-004 o radícalo directamente en nuestro botón "Radicar Solicitud" seleccionando la subárea Cartera. La validación toma máximo 24 horas hábiles tras verificar saldo en cero y conciliación en el ERP.'
    },
    {
      subarea: 'Cartera',
      pregunta: '¿Cuál es el procedimiento para negociar acuerdos de pago?',
      respuesta: 'El cliente debe remitir una carta formal indicando propuesta de pago, fechas y garantías. El área de Crédito y Cartera analizará el flujo y responderá con la tabla de amortización aprobada en 3 días hábiles.'
    },
    {
      subarea: 'Tesorería',
      pregunta: '¿Qué día y a qué hora es el corte para pagos a proveedores?',
      respuesta: 'El corte semanal es estrictamente los martes a las 12:00 del mediodía. Las facturas que cuenten con Vo.Bo. operativo y factura electrónica aceptada hasta ese momento ingresarán al lote del viernes de esa misma semana.'
    },
    {
      subarea: 'Tesorería',
      pregunta: '¿Qué documentos se requieren para inscribir o cambiar una cuenta bancaria?',
      respuesta: 'Se requiere: 1) Certificación bancaria con vigencia menor a 30 días, 2) RUT actualizado año 2026, 3) Formato FIN-FOR-012 firmado por el representante legal o titular.'
    },
    {
      subarea: 'Facturación',
      pregunta: '¿Por qué la DIAN puede rechazar una Factura Electrónica y cómo solucionarlo?',
      respuesta: 'Los rechazos más comunes corresponden a: NIT/RUT no coincidente con el catálogo DIAN, diferencia de centavos en el cálculo del IVA/Retenciones, o código de actividad económica inválido. En la sección Facturación dispones de la guía de códigos de error CUFE.'
    },
    {
      subarea: 'Facturación',
      pregunta: '¿Cuál es el plazo máximo para emitir una Nota Crédito?',
      respuesta: 'Por normatividad tributaria y políticas de TRANES, las solicitudes de anulación o descuento mediante Nota Crédito deben solicitarse dentro del mismo periodo fiscal o máximo hasta el día 25 del mes siguiente al servicio prestado.'
    }
  ],

  // 7. GUÍA PASO A PASO POR SUBÁREA (TIMELINES)
  timelineCartera: [
    {
      paso: '01',
      titulo: 'Recepción y Causación',
      desc: 'Validación del servicio entregado, emisión de factura y radicación comercial con acuse de recibido.'
    },
    {
      paso: '02',
      titulo: 'Monitoreo Preventivo',
      desc: 'Aviso de vencimiento 5 días antes de la fecha límite y conciliación de cuentas por cobrar.'
    },
    {
      paso: '03',
      titulo: 'Gestión y Recaudos',
      desc: 'Aplicación de consignaciones bancarias, cruce con extractos y actualización diaria del ERP.'
    },
    {
      paso: '04',
      titulo: 'Paz y Salvo & Acuerdos',
      desc: 'Emisión inmediata de certificados una vez comprobado el abono total de la obligación.'
    }
  ],

  checklistTesoreria: [
    {
      titulo: 'Factura Electrónica y Archivo XML',
      detalle: 'Representación gráfica en PDF junto con el XML validado por la DIAN (AttachDocument).'
    },
    {
      titulo: 'Aprobación del Responsable del Servicio (Vo.Bo.)',
      detalle: 'Firma digital o confirmación de recibido a satisfacción en el sistema interno.'
    },
    {
      titulo: 'Certificación Bancaria Vigente',
      detalle: 'No mayor a 30 días calendario y coincidente con el titular o NIT de la factura.'
    },
    {
      titulo: 'RUT Actualizado con Actividad Económica',
      detalle: 'Copia con fecha de generación del año en curso con responsabilidades tributarias.'
    },
    {
      titulo: 'Planilla de Pago a Seguridad Social (Para contratistas)',
      detalle: 'Certificado de pago de PILA correspondiente al periodo de ejecución del servicio.'
    }
  ],

  pasosFacturacion: [
    {
      paso: '1',
      titulo: 'Generación del XML Estándar UBL 2.1',
      desc: 'El sistema consolida los items de transporte, fletes y servicios anexos con el desglose impositivo reglamentario.'
    },
    {
      paso: '2',
      titulo: 'Firma Digital y Envío al WebService DIAN',
      desc: 'Se aplica el certificado digital empresarial y se transmite en tiempo real a los servidores de la DIAN.'
    },
    {
      paso: '3',
      titulo: 'Generación y Validación del CUFE',
      desc: 'Respuesta síncrona con el Código Único de Facturación Electrónica y código QR de autenticidad.'
    },
    {
      paso: '4',
      titulo: 'Distribución y Eventos RADIAN',
      desc: 'Despacho automático al correo del cliente y recepción de acuses de recibo y aceptación tácita o expresa.'
    }
  ]
};
