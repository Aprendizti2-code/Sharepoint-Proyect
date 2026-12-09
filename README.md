# TRÁNES — Réplica visual para futura migración a SPFx

Esta es una primera réplica funcional del diseño entregado. Está hecha con HTML, CSS y JavaScript puro para que podamos validarla visualmente antes de convertirla a SharePoint Framework (SPFx).

## Cómo verla

1. Descomprime el ZIP.
2. Abre `index.html` en Chrome/Edge.
3. Prueba el menú, tarjetas y botones.

No necesita servidor ni instalación de Node para esta primera maqueta.

> 📘 **Documentación del proyecto:**
> - [Documentación Completa](docs/DOCUMENTACION_COMPLETA.md) — Arquitectura general, componentes, estado y ficha técnica.
> - [Guía Microsoft Entra ID](docs/GUIA_MICROSOFT_ENTRA_ID.md) — Identidad, SSO y permisos corporativos en SharePoint.
> - [Micrositio TI](docs/MICROSITIO-TI.md) — Estructura técnica y pautas del micrositio de TI / Sistemas.

## Qué ya está preparado
- Header estilo Microsoft 365 / SharePoint.
- Navegación principal.
- Hero.
- Accesos rápidos.
- Tres tarjetas principales.
- Comunicaciones internas.
- Nuestras Áreas.
- Centro de Formatos.
- Sidebar con Nuestra Gente, encuesta y calendario.
- Footer.
- Responsive para tablet/móvil.
- Botones con eventos preparados para sustituir los mensajes de demostración por URLs, formularios o listas reales.

## Imágenes de comunicaciones

Las imágenes de las comunicaciones se descargaron de Unsplash y se guardan localmente para que la portada no dependa de servicios externos. La licencia de Unsplash permite su uso gratuito, incluso comercial, sin atribución obligatoria; se conserva aquí la procedencia:

- Plataforma: [Unsplash](https://images.unsplash.com/photo-1516321318423-f06f85e504b3)
- Tickets y colaboración: [Unsplash](https://images.unsplash.com/photo-1521737711867-e3b97375f902)
- Calendario: [Unsplash](https://images.unsplash.com/photo-1506784983877-45594efa4cbe)
- Seguridad digital: [Unsplash](https://images.unsplash.com/photo-1550751827-4bd374c3f58b)
- [Licencia de Unsplash](https://unsplash.com/license)

## Siguiente fase

Cuando validemos el aspecto:

1. Crear proyecto SPFx.
2. Pasar componentes a React/TypeScript.
3. Convertir estilos a SCSS modules.
4. Sustituir los datos estáticos por SharePoint Lists/Libraries.
5. Conectar formularios y documentos.
6. Empaquetar `.sppkg`.
7. Desplegar en el App Catalog.

## Microinteracciones de la intranet

La portada y TI / Sistemas cargan la misma capa visual desde `tr-fx.css` y `tr-fx.js`. Para desactivarla en la vista previa, cambia `TR_FX_ENABLED` a `false` en `tr-fx.js`.

1. Marca el contenedor de tu portal con `data-tr-fx` y añade `class="tr-fx-card"` a cada tarjeta nueva. Conserva sus clases actuales. Puedes definir el acento con `--tr-fx-color` o ampliar los selectores al comienzo del script.
2. El bloque `tr-fx-sharepoint.html` contiene el CSS y JavaScript para una página HTML propia. En un SPFx Application Customizer, incorpora esos dos archivos en la extensión y marca el contenedor que controlas con `data-tr-fx` antes de inicializar el script. El encabezado opcional debe estar dentro de ese contenedor y puede marcarse con `tr-fx-header` si ya es fijo o adherente.
3. Para el elemento web Incrustar de SharePoint moderno, hospeda la página por HTTPS y usa su URL o un iframe autorizado. El elemento web admite la página hospedada mediante iframe. [Documentación oficial de Microsoft](https://support.microsoft.com/es-es/sharepoint/sites-pages/add-content-to-your-page-using-the-embed-web-part).

Si editas el CSS o el JS, actualiza también su copia dentro del bloque autocontenido.
