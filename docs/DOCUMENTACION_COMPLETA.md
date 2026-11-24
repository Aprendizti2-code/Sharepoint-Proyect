# Intranet Corporativa TRANES — Documentación del proyecto

> Documento de referencia para explicar el proyecto, demostrarlo y responder preguntas.
> Última actualización: 18 de noviembre de 2026.

---

## 1. Qué es este proyecto (resumen en 30 segundos)

Es una **intranet corporativa para TRANES S.A.S.** construida con **HTML, CSS y JavaScript puro**
(sin frameworks ni servidor), pensada para publicarse dentro de **SharePoint** mediante un iframe.

Cumple dos funciones:

1. **Portada corporativa**: comunicaciones internas, ecosistema digital (las 13 áreas con acceso a sus
   carpetas documentales), centro de formatos, aplicaciones corporativas y calendario.
2. **Micrositios por área**: cada área tiene su propia página con accesos rápidos, guías, equipo,
   proceso de atención y centro de políticas (TI, Gestión Humana, Financiera, Publicidad).

**Por qué en HTML/CSS/JS y no SPFx todavía:** permitió validar diseño, contenido y navegación con
costo cero y sin dependencias de aprovisionamiento. La migración a SharePoint Framework (React +
TypeScript + SCSS) está prevista como fase siguiente; la estructura ya está separada
(datos / presentación / estilos) para que esa conversión sea directa.

---

## 2. Ficha técnica

| Ítem | Valor |
|---|---|
| Tipo | Intranet estática multipágina (MPA) |
| Tecnologías | HTML5, CSS3 (variables/tokens), JavaScript ES5/ES6 sin dependencias |
| Frameworks | Ninguno (0 KB de framework) |
| Iconografía | Material Symbols Outlined (Google Fonts, carga asíncrona) |
| Tipografías | Inter (texto), Montserrat (títulos), Caveat (acentos manuscritos) |
| Persistencia | `localStorage` (tema, tamaño de texto, contraste, eventos del calendario) |
| Publicación | GitHub Pages (respaldo) + iframe embebido en SharePoint |
| Accesibilidad | Skip-nav, `aria-*`, navegación por teclado, 3 modos de alto contraste |
| Responsive | Desktop, tablet y móvil (breakpoints en `styles.css`) |

---

## 3. Mapa de archivos

### Páginas

| Archivo | Rol | Secciones principales |
|---|---|---|
| `index.html` | Portada de la intranet | Header M365, nav con dropdowns, hero, 3 banners de acceso, Comunicaciones, Ecosistema Digital (13 áreas), Centro de Formatos, Aplicaciones Corporativas, sidebar (calendario), footer |
| `gestion-humana.html` | Micrositio de Gestión Humana | Accesos rápidos, Guías y tutoriales, ¿Qué hace el área?, Nuestro equipo, Proceso de atención, Centro de políticas |
| `financiera.html` | Micrositio de Financiera | KPIs animados, 3 subáreas (Cartera, Tesorería, Facturación), calendario de cortes, formatos, FAQs |
| `ti-sistemas.html` | Micrositio de TI / Sistemas | Accesos, guías con modal, servicios, equipo, proceso de soporte, políticas |
| `calendario.html` | Calendario corporativo | Vista mensual, panel del día, próximos eventos (eventos guardados en el navegador) |
| `publicidad/index.html` | Micrositio de Publicidad y Mercadeo | Misma estructura que los demás micrositios, con ilustraciones propias |
| `publicidad.html` | Redirección | Lleva a `publicidad/index.html` (mantiene enlaces antiguos) |

### Estilos

| Archivo | Rol |
|---|---|
| `styles.css` | Base compartida: tokens de color, tipografía, componentes, temas (claro/oscuro/azul), accesibilidad, responsive |
| `ti-sistemas.css` | Estilos del micrositio TI / Sistemas |
| `gestion-humana.html` (bloque `<style>`) | Gestión Humana lleva su CSS **embebido** en el propio HTML (~1.700 líneas). Es deuda técnica: al migrar a SPFx se separa |
| `css/financiera.css` | Estilos del hub Financiero (subáreas con color propio) |
| `publicidad/publicidad.css` | Estilos del micrositio de Publicidad |
| `micrositios-theme.css` | Ajustes de tema oscuro para los micrositios |

### JavaScript

| Archivo | Rol |
|---|---|
| `app.js` | Comportamiento global: menú móvil, dropdowns, buscador de formatos, scroll suave, preferencias de accesibilidad, aviso de altura al iframe padre |
| `ti-sistemas.js` | **Datos (`TI_CONFIG`) + render** del micrositio TI. 1.178 líneas; toda la edición diaria se hace en el bloque de configuración |
| `js/financiera-data.js` | Datos editables de Financiera (KPIs, calendario, accesos, formatos, FAQs) |
| `js/financiera.js` | Render y animaciones del hub Financiero |
| `js/financiera-guias.js` / `-data.js` | Guías y tutoriales del área Financiera |
| `publicidad/publicidad.js` | Datos y comportamiento del micrositio de Publicidad |
| `micrositios-theme.js` | Aplica el tema guardado antes del primer render (evita el “flash” blanco) |

### Contenido y soporte

| Ruta | Rol |
|---|---|
| `formatos-vacaciones/` | PDFs y DOCX oficiales descargables (F-120, formulario de vacaciones, membretes) |
| `politicas/` | Políticas de seguridad en PDF |
| `assets/` | Logos, banners y fotografías con nombre plano |
| `publicidad/videos/` | Videos de lanzamiento y orientación (MP4 + subtítulos SRT) |
| `sharepoint-snippet.html` | Código del iframe que se pega en SharePoint |
| `MICROSITIO-TI.md` | Documentación operativa del micrositio TI |
| `prompts-imagenes-guias.md` | Guía visual y prompts para las imágenes de las guías |
| `RETROALIMENTACION.md` | Plantilla de retrospectiva (para completar a mano) |
| `Diseño preview Sharepoint/` | **Copia antigua** del primer mockup. No se publica |

---

## 4. Cómo funciona técnicamente

### 4.1 Patrón “datos arriba, presentación aparte”

En los micrositios, el JavaScript tiene dos mitades:

```js
root.TI_CONFIG = { site, nav, links, hero, quickLinks, guides, services, team, process, policies, ... };
```

- **Arriba:** un objeto de configuración con todo el contenido editable.
- **Abajo:** funciones de render que lo pintan en el HTML.

Ventaja: para cambiar un texto, una foto o un enlace **no se toca el HTML ni el CSS**, solo el bloque
de datos. Es la base para migrar luego a listas de SharePoint.

### 4.2 Estados de contenido: `ok` / `pending`

Regla del proyecto: **no se inventan URLs ni datos corporativos**. Cada dato puede marcarse como:

- `status: "ok"` → confirmado, con destino real.
- `status: "pending"` → pendiente; la interfaz lo señala en lugar de mostrar un enlace falso.

Es el argumento más fuerte al presentar: la intranet declara explícitamente qué información aún no
está validada.

### 4.3 Temas y accesibilidad

- 3 temas: **Claro**, **Oscuro**, **Azul** (`data-theme` en `<body>`/`<html>`).
- 3 tamaños de texto (`A`, `A+`, `A++`).
- Modo **alto contraste** y opción de **botones clásicos** (planos).
- Todo se guarda en `localStorage` y se aplica antes del primer render con `micrositios-theme.js`.
- Incluye `skip-nav`, `aria-label`, `aria-expanded`, foco visible y contraste AA en textos principales.

### 4.4 Integración con SharePoint (iframe + autoaltura)

1. Los archivos se suben a una biblioteca de SharePoint (planos, sin subcarpetas para el micrositio TI).
2. Un web part con `sharepoint-snippet.html` incrusta la página en un iframe.
3. `app.js` mide la altura real y la envía al padre con `postMessage({ tranes: 1, height })`.
4. El snippet escucha ese mensaje y ajusta el iframe → **sin scroll interno ni contenido cortado**.
5. La altura base es 3.550 px para que, si el script falla, la página se vea completa igualmente.

> El iframe actual apunta a GitHub Pages (`aprendizti2-code.github.io/Sharepoint-Proyect/`),
> que funciona como respaldo y entorno de pruebas. En producción se apunta a la biblioteca de SharePoint.

### 4.5 Caché

Los `.css` y `.js` se referencian con versión (`styles.css?v=19`, `app.js?v=8`).
**Cada vez que se edita un CSS o JS hay que subir el número**; si no, el navegador sirve la versión vieja.

---

## 5. Sistema de diseño

| Token | Valor | Uso |
|---|---|---|
| `--orange` | `#ff6600` | Color principal de marca |
| `--orange-hover` | `#e65c00` | Estados hover |
| `--orange-light` | `#fff3eb` | Fondos suaves |
| `--orange-border` | `#ffd4b8` | Bordes |
| `--text-dark` | `#222222` | Texto principal |
| Verde bienestar | `#187a52` | Etiquetas de bienestar |
| Violeta tutoriales | `#7b1fa2` | Etiquetas de tutoriales |
| Azul | `#1f6fd0` | Etiquetas informativas |
| Radio | 12–16 px | Tarjetas y botones |
| Sombra | `0 4px 12px rgba(255,102,0,.12)` | Elevación en hover |

**Reglas de diseño aplicadas:** tarjetas con borde suave y elevación en hover, iconos Material
consistentes, títulos en Montserrat, textos en Inter, y una sola familia visual por sección.

---

## 6. Funcionalidades interactivas (para demostrar)

1. **Buscador de formatos en tiempo real** — filtra las tarjetas del Centro de Formatos mientras se escribe.
2. **Guías con modal** — cada guía abre una ficha con pasos y acciones (TI y Gestión Humana).
3. **Calendario corporativo** — vista mensual + panel del día + próximos eventos, editable y persistente en el navegador.
4. **KPIs animados** — contadores de Financiera (días de cartera, cumplimiento de pagos, facturas del mes).
5. **Noticias expandibles** — “Ver noticia completa” sin salir de la portada.
6. **Panel de preferencias** — temas, tamaño de texto, contraste, botones clásicos.
7. **Dropdowns accesibles** — abren por clic y teclado, cierran con `Esc`.
8. **Autoaltura del iframe** — la página se adapta al contenedor de SharePoint.

---

## 7. Integraciones reales ya conectadas

| Integración | Dónde | Detalle |
|---|---|---|
| Bibliotecas de SharePoint (13 áreas) | Ecosistema Digital | Cada tarjeta abre la carpeta documental del área |
| Mesa de Ayuda TI (Planner) | Header, portada, micrositio TI | Tablero de tickets existente |
| Google Forms de solicitudes | Centro de Formatos, GH | Radicación de certificados, desprendibles y cartas |
| PDFs oficiales | Centro de Formatos | F-120 y formulario de vacaciones (descarga directa) |
| Correos del área | Micrositios | `bienestar.sst@`, `cartera@`, `tesoreria@`, `facturacion@`… |
| Redes corporativas | Footer | LinkedIn, Facebook, Instagram, YouTube |

---

## 8. Estado actual: qué está listo y qué falta

### Listo y verificable

- Portada completa, navegación y responsive.
- Micrositios de TI, Gestión Humana, Financiera y Publicidad con su estructura completa.
- Temas y accesibilidad funcionando y persistentes.
- Integración de iframe con autoaltura.
- Calendario, buscador de formatos, modales y KPIs.

### Pendiente de dato (no de código)

| Tema | Situación |
|---|---|
| Centro de Formatos | 8 tarjetas apuntan al mismo Google Form; Paz y Salvo, Incapacidad, Flota, Planes y Jurídico **no existen** en ese formulario |
| Imagen “Beneficios y auxilios” | Dejada en blanco intencionalmente; falta foto real o usar `assets/guia-bienestar.svg` |
| Equipo TI | Perfiles marcados `demo: true` (ficticios) hasta recibir datos oficiales |
| Financiera | KPIs y cronogramas son de referencia; varias FAQs dicen “pendiente de confirmar” |
| Calendario | Los eventos se guardan en el navegador de cada usuario: falta una fuente compartida (lista de SharePoint o calendario de Outlook) |
| Formatos por área | Faltan archivos oficiales de Flota, SGI y Jurídico |

### Deuda técnica conocida

- Peso de imágenes: varios PNG/JPG superan 1.5 MB (`hero-tranes-*.png`, `banner-flota.png`, `guide-planner.jpg`). Conviene convertir a WebP y usar `loading="lazy"`.
- Archivos sin usar en la raíz (`hero-a/b/c/d.jpg`, `1 (1).jpg`, duplicados `.png/.jpg`).
- Carpeta `Diseño preview Sharepoint/` es una copia obsoleta: excluirla del despliegue.
- El CSS base (`styles.css`, 65 KB) concentra todas las páginas; en la fase SPFx se dividirá por componente.
- Gestión Humana mantiene ~1.700 líneas de CSS dentro del HTML: conviene extraerlas a su propio archivo.

---

## 9. Cómo se mantiene (recetas rápidas)

| Quiero… | Dónde |
|---|---|
| Cambiar un texto del micrositio TI | `ti-sistemas.js` → bloque `TI_CONFIG` |
| Cambiar una foto del equipo | Subir `.jpg` (~500 px de ancho) y editar `photo` + `photoPosition` |
| Agregar una guía | Duplicar un bloque del arreglo `guides` con `id` único |
| Añadir un área | `TI_CONFIG.nav.areas` + tarjeta en `index.html` |
| Añadir un formato | Bloque de tarjetas en `index.html`, sección `#formatos` |
| Cambiar colores de marca | Variables en `:root` de `styles.css` |
| Publicar un cambio | Subir archivos + incrementar `?v=` de CSS/JS + `Ctrl+Shift+R` para verificar |

**Regla de oro:** después de editar `{}` o `[]` en un JS, verificar que cada apertura tenga su cierre
(un cierre perdido deja secciones vacías sin mostrar error).

---

## 10. Guion de exposición

### 10.1 Pitch de 30 segundos

> “Diseñé y construí la nueva intranet corporativa de TRANES: una portada que centraliza
> comunicaciones, el acceso documental de las 13 áreas, el centro de formatos y el calendario,
> más micrositios por área que reemplazan la búsqueda de información por correo.
> Está hecha en HTML, CSS y JavaScript puro, se publica dentro de SharePoint y no requiere
> licencias adicionales. Todo el contenido es editable desde archivos de configuración, y el sistema
> marca explícitamente lo que aún está pendiente de validar, para no publicar información falsa.”

### 10.2 Demostración en 5 minutos (ruta sugerida)

1. **Portada** (40 s): hero, 3 accesos destacados y comunicaciones expandibles.
2. **Ecosistema Digital** (40 s): clic en un área → abre su carpeta de SharePoint.
3. **Centro de Formatos** (50 s): buscar “vacaciones”, descargar el F-120, abrir el formulario de solicitud.
4. **Micrositio de Gestión Humana** (60 s): accesos, guía con modal, equipo, proceso, políticas.
5. **Micrositio de TI** (40 s): guías y Mesa de Ayuda.
6. **Accesibilidad** (40 s): cambiar a tema oscuro, subir tamaño de texto, activar alto contraste.
7. **Móvil / responsive** (30 s): menú hamburguesa y reflujo de tarjetas.
8. **Cierre** (40 s): estado, pendientes y siguiente fase (SPFx).

### 10.3 Preguntas frecuentes y cómo responderlas

**¿Por qué no está hecho en SharePoint Framework?**
> Porque primero había que validar diseño y contenido. Se construyó sin dependencias para iterar
> rápido y sin costos de aprovisionamiento. La arquitectura ya separa datos, presentación y estilos,
> que es justo lo que pide la migración a SPFx.

**¿Cómo se actualiza el contenido?**
> Cada micrositio tiene un archivo de configuración. Cambiar un texto, una foto o un enlace es editar
> una línea en ese bloque y volver a subir el archivo. No hay que tocar el diseño.

**¿La información es real?**
> Todo lo que está publicado como enlace funciona. Lo que aún no está validado se marca como
> “pendiente” en la interfaz: no se inventaron URLs ni datos de contacto.

**¿Es segura?**
> No maneja autenticación propia ni almacena datos de usuarios: se apoya en la sesión de SharePoint.
> Lo único que guarda en el navegador son preferencias visuales y los eventos del calendario.

**¿Funciona en celular?**
> Sí. Hay menú hamburguesa, tarjetas en una columna y tamaños tipográficos adaptados.

**¿Y si SharePoint bloquea scripts?**
> El iframe tiene altura base de 3.550 px, así que la página se ve completa aunque el ajuste
> automático no se ejecute.

**¿Quién la mantiene?**
> Al ser archivos de configuración legibles, cualquier persona del área puede actualizar textos
> siguiendo el documento `MICROSITIO-TI.md`; los cambios estructurales quedan para desarrollo.

**¿Cuánto pesa / qué tan rápida es?**
> Sin frameworks: HTML+CSS+JS propio pesa menos de 150 KB. El punto a optimizar son las imágenes,
> que ya identificamos como deuda técnica (conversión a WebP).

**¿Qué falta para producción?**
> Completar los formularios faltantes del Centro de Formatos, la foto de bienestar, datos oficiales
> del equipo y validar los KPIs con Financiera.

**¿Qué sigue?**
> Migrar a SPFx, reemplazar los datos estáticos por listas y bibliotecas de SharePoint, y conectar
> los formularios internos.

### 10.4 Errores que conviene no cometer al presentar

- No decir “está terminada”: hay pendientes de dato documentados. Decir **“lista para validación”**.
- No prometer cifras de ahorro o adopción que no estén medidas.
- No llamar “app” al calendario: es un módulo que guarda eventos en el navegador, no un servicio compartido.

---

## 11. Glosario

| Término | Significado |
|---|---|
| **Iframe** | Ventana que incrusta una página dentro de otra (así vive la intranet dentro de SharePoint) |
| **Mismo origen (same-origin)** | Página y contenedor en el mismo dominio; permite `postMessage` sin restricciones de seguridad |
| **PostMessage** | Canal de mensajes entre iframe y página padre; aquí se usa para la autoaltura |
| **Caché + `Ctrl+Shift+R`** | El navegador guarda CSS/JS; la recarga forzada trae la versión nueva |
| **Cache busting (`?v=`)** | Número de versión en la URL del CSS/JS para forzar la descarga del archivo nuevo |
| **Token de diseño** | Variable CSS (`--orange`) que define color, radio, sombra, etc. |
| **SPFx** | SharePoint Framework: modelo oficial de Microsoft para extensiones con React/TypeScript |
| **`.sppkg`** | Paquete de despliegue de una solución SPFx en el App Catalog |
| **`localStorage`** | Almacenamiento local del navegador (preferencias, eventos del calendario) |
| **`aria-label` / `aria-expanded`** | Atributos que describen elementos a los lectores de pantalla |

---

## 12. Checklist antes de cada entrega

- [ ] Los enlaces nuevos tienen destino real y `status: "ok"`.
- [ ] No hay textos “pendiente” que ya deberían estar resueltos.
- [ ] `?v=` actualizado si se tocó CSS o JS.
- [ ] Probado en página **publicada** (no en modo edición) con `Ctrl+Shift+R`.
- [ ] Sin errores en consola (F12).
- [ ] Revisado en móvil y en tema oscuro.
- [ ] Archivos viejos eliminados de la biblioteca de SharePoint.
