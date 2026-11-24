/**
 * TRANES S.A.S. — Área Financiera
 * Datos de Guías y Procesos por Subsitio (Cartera, Tesorería, Facturación)
 * =========================================================================
 * Cada guía cuenta con una imagen exclusiva y temática en assets/guias/
 * sin repeticiones visuales para garantizar máxima estética corporativa.
 */

const FIN_GUIAS_DATA = {

  /* ------------------------------------------------------------------
     CARTERA (azul #3B82F6)
     ------------------------------------------------------------------ */
  cartera: [
    {
      id: 'car-estado-cuenta',
      badge: 'PROCESOS',
      badgeColor: '#3b82f6',
      title: 'Cómo solicitar un estado de cuenta',
      subtitle: 'Pasos y requisitos para obtener un informe actualizado de tus cuentas por cobrar.',
      image: 'assets/guias/fin-cartera-estado-cuenta.jpg',
      steps: [
        'Diligencia el formulario indicando el NIT y razón social del cliente.',
        'Indica el periodo requerido para la consulta del estado de cuenta.',
        'Adjunta soporte documental si hay inconsistencias o reclamos.',
        'El equipo de Cartera responderá en máximo 3 días hábiles.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'cartera'
    },
    {
      id: 'car-paz-y-salvo',
      badge: 'REQUISITOS',
      badgeColor: '#3b82f6',
      title: 'Cómo solicitar un paz y salvo',
      subtitle: 'Requisitos para obtener el certificado de paz y salvo comercial y financiero.',
      image: 'assets/guias/fin-cartera-paz-y-salvo.jpg',
      steps: [
        'Verifica que la obligación esté pagada en su totalidad.',
        'Radica la solicitud indicando el NIT del cliente.',
        'Adjunta el soporte de pago o comprobante de transferencia.',
        'Recibe el certificado de paz y salvo en máximo 5 días hábiles.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'cartera'
    },
    {
      id: 'car-reportar-pago',
      badge: 'CONSULTAS',
      badgeColor: '#3b82f6',
      title: 'Cómo reportar un pago',
      subtitle: 'Procedimiento para informar y aplicar un abono o pago realizado.',
      image: 'assets/guias/fin-cartera-reportar-pago.jpg',
      steps: [
        'Envía el soporte de consignación o transferencia bancaria.',
        'Indica el número de factura al que corresponde el pago.',
        'El equipo verifica el monto y aplica el abono en el sistema.',
        'Recibirás confirmación de la aplicación del pago por correo.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'cartera'
    },
    {
      id: 'car-acuerdo-pago',
      badge: 'PROCESOS',
      badgeColor: '#3b82f6',
      title: 'Cómo solicitar un acuerdo de pago',
      subtitle: 'Alternativas de negociación para formalizar compromisos de pago.',
      image: 'assets/guias/fin-cartera-acuerdo-pago.jpg',
      steps: [
        'Presenta la solicitud con la justificación y propuesta de pago.',
        'El área realiza el análisis crediticio correspondiente.',
        'Aprobación interna según políticas de crédito de TRANES.',
        'Formalización del acuerdo con tabla de amortización y firma.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'cartera'
    }
  ],

  /* ------------------------------------------------------------------
     TESORERÍA (verde #10B981)
     ------------------------------------------------------------------ */
  tesoreria: [
    {
      id: 'tes-cuenta-cobro',
      badge: 'PROCESOS',
      badgeColor: '#10b981',
      title: 'Cómo radicar una cuenta de cobro',
      subtitle: 'Requisitos para que tu factura entre al ciclo de pago semanal.',
      image: 'assets/guias/fin-tesoreria-cuenta-cobro.jpg',
      steps: [
        'Adjunta factura electrónica con CUFE validado por la DIAN.',
        'Incluye la orden de compra o contrato que respalda el servicio.',
        'Presenta soporte de recibido a satisfacción firmado.',
        'Radica antes del martes a las 12:00 m. para entrar al lote del viernes.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'tesoreria'
    },
    {
      id: 'tes-requisitos-pago',
      badge: 'REQUISITOS',
      badgeColor: '#10b981',
      title: 'Requisitos para pago a proveedores',
      subtitle: 'Documentación obligatoria para habilitar el desembolso.',
      image: 'assets/guias/fin-tesoreria-requisitos-pago.jpg',
      steps: [
        'RUT actualizado con fecha de generación del año en curso.',
        'Certificación bancaria con vigencia no mayor a 30 días.',
        'Documentos contractuales y tributarios al día.',
        'Factura electrónica validada y aceptada en el sistema.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'tesoreria'
    },
    {
      id: 'tes-consultar-pago',
      badge: 'CONSULTAS',
      badgeColor: '#10b981',
      title: 'Cómo consultar el estado de un pago',
      subtitle: 'Verifica en qué etapa del ciclo se encuentra tu desembolso.',
      image: 'assets/guias/fin-tesoreria-consultar-pago.jpg',
      steps: [
        'Escribe a tesoreria@tranes.com.co con el número de factura.',
        'Confirma la fecha de radicación y datos del proveedor.',
        'El equipo te indicará la fecha programada de dispersión.',
        'Recibirás el soporte de pago al correo registrado.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'tesoreria'
    },
    {
      id: 'tes-actualizar-banco',
      badge: 'PROCESOS',
      badgeColor: '#10b981',
      title: 'Cómo actualizar datos bancarios',
      subtitle: 'Procedimiento para inscribir o cambiar la cuenta de recaudo.',
      image: 'assets/guias/fin-tesoreria-actualizar-banco.jpg',
      steps: [
        'Envía solicitud formal firmada por el representante legal.',
        'Adjunta certificación bancaria con vigencia menor a 30 días.',
        'El área valida la información y actualiza el registro.',
        'Confirmación de inscripción en máximo 3 días hábiles.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'tesoreria'
    }
  ],

  /* ------------------------------------------------------------------
     FACTURACIÓN (morado #A855F7)
     ------------------------------------------------------------------ */
  facturacion: [
    {
      id: 'fac-solicitar-factura',
      badge: 'PROCESOS',
      badgeColor: '#a855f7',
      title: 'Cómo solicitar una factura',
      subtitle: 'Información requerida para la emisión oportuna de facturas electrónicas.',
      image: 'assets/guias/fin-facturacion-solicitar.jpg',
      steps: [
        'Envía NIT, razón social y datos de contacto del cliente.',
        'Indica la descripción y valor del servicio prestado.',
        'Adjunta la orden de compra o contrato cuando aplique.',
        'El equipo emitirá la factura en máximo 8 horas hábiles.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'facturacion'
    },
    {
      id: 'fac-nota-credito',
      badge: 'REQUISITOS',
      badgeColor: '#a855f7',
      title: 'Cómo solicitar una nota crédito o débito',
      subtitle: 'Pasos para ajustar, anular o corregir una factura emitida.',
      image: 'assets/guias/fin-facturacion-nota-credito.jpg',
      steps: [
        'Indica el número de la factura de origen que requiere ajuste.',
        'Describe el motivo del ajuste (devolución, error, descuento).',
        'Obtén la aprobación del responsable del servicio.',
        'El área emite la nota y notifica al cliente electrónicamente.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'facturacion'
    },
    {
      id: 'fac-rechazo-dian',
      badge: 'CONSULTAS',
      badgeColor: '#a855f7',
      title: 'Qué hacer si la DIAN rechaza una factura',
      subtitle: 'Procedimiento ante rechazo o invalidación del CUFE.',
      image: 'assets/guias/fin-facturacion-rechazo-dian.jpg',
      steps: [
        'Revisa el motivo del rechazo en la respuesta de la DIAN.',
        'El equipo de Facturación identifica y corrige la inconsistencia.',
        'Se reenvía el documento electrónico para nueva validación.',
        'Se genera un nuevo CUFE y se notifica al cliente.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'facturacion'
    },
    {
      id: 'fac-copia-factura',
      badge: 'CONSULTAS',
      badgeColor: '#a855f7',
      title: 'Cómo solicitar copia de una factura',
      subtitle: 'Obtén la representación gráfica o XML de un documento emitido.',
      image: 'assets/guias/fin-facturacion-copia-factura.jpg',
      steps: [
        'Indica el número de factura o NIT del cliente.',
        'El equipo localiza el documento en el sistema LIBRASYS.',
        'Recibirás la copia por correo electrónico en formato PDF.',
        'Si necesitas el XML, solicítalo expresamente en tu requerimiento.'
      ],
      ctaLabel: 'Ir al formulario de solicitud',
      subareaPreset: 'facturacion'
    }
  ]
};
