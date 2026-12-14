# Micrositio TI / Sistemas — TRANES · Documentación del proyecto

> Página corporativa del área de TI / Sistemas. Sirve como **referencia de
> diseño** para los micrositios de las demás áreas (cada uno tendrá sus
> propias secciones; lo compartido son los tokens, la navegación y el pie).

## 1. Mapa de archivos

| Archivo | Rol | Qué tocar / qué NO tocar |
|---|---|---|
| `ti-sistemas.html` | Estructura (esqueleto). Los contenedores con `id` los llena el JS. | Solo estructura. Los textos van en el JS (config). |
| `ti-sistemas.js` | Datos (bloque `TI_CONFIG` arriba, marcado) + lógica de render. | **Tus ediciones diarias van aquí**, en el bloque de configuración. |
| `ti-sistemas.css` | Apariencia. Reutiliza los tokens de `styles.css`. | Estilos. No dupliques reglas: revisa si existe antes de crear. |
| `app.js`, `styles.css` | Base compartida de la intranet (menús, tokens). | Evita cambios: afectan a todas las páginas. |
| `modal-viewport.js`, `modal-viewport.css` | Centran las ventanas en la parte visible del iframe y limitan su altura. | Se comparten con la portada y los demás micrositios. |
| `*.jpg` (raíz) | Imágenes en plano (sin subcarpetas, decisión de despliegue). | Nombres exactos: las rutas no llevan carpeta. |
| `sharepoint-snippet.html` | Marco compartido para Inicio y los micrositios. | Solo referencia. El que manda es el pegado en SharePoint. |
| `index.html` | Intranet principal. Entrada al micrositio (menú + tarjeta dual). | Solo sus dos puntos de entrada a TI. |

## 2. Recetas de edición (todo en el bloque `TI_CONFIG` de `ti-sistemas.js`)

- **Cambiar un texto**: edita el campo (`title`, `desc`, `summary`). Recarga.
- **Cambiar un color de etiqueta**: campo `tagColor` (hex, ej. `'#2e7d32'`).
- **Cambiar una foto**: sube la `.jpg` optimizada (~500 px de ancho) y cambia `photo`. Ajusta el encuadre con `photoPosition` (`'center 37%'` = rostro).
- **Agregar una guía**: duplica un bloque del arreglo `guides` con `id` único. Aparece sola en la cuadrícula + modal.
- **Conectar un documento**: en la tarjeta, `doc: { status: 'ok', href: 'URL', label: 'Ver documento', external: true }`.
- **Marcar algo pendiente**: `status: 'pending'` + `note`. La interfaz avisa sola; nada se inventa como real.

> ⚠️ Regla de oro: después de editar llaves `{}` o corchetes `[]`, verifica
> que cada apertura tenga su cierre antes de subir (un cierre perdido vacía
> secciones enteras sin mostrar error visible).

## 3. Flujo de trabajo (git)

```bash
git status            # 1. ¿qué cambió?
git diff              # 2. lee cada línea cambiada
git add -A            # 3. revisa la lista que stagea (¡nada de más!)
git commit -m "..."   # 4. mensaje claro, en español, qué + por qué
git push origin main  # 5. un solo canal (no mezclar con subidas web)
```

## 4. GitHub Pages y SharePoint moderno

1. Publica los archivos actualizados en GitHub Pages, incluidos `footer.css`, `iframe-height.js` y `portal-sharepoint.js`.
2. En Edit HTML Code, reemplaza todo el bloque de la intranet por `sharepoint-snippet.html`. El editor debe ejecutar JavaScript en la página publicada y permitir que el contenedor crezca. El elemento Incrustar nativo no admite ese script.
3. El marco abre Inicio. Cada micrositio comunica su ruta y altura. El editor debe permitir el script externo de GitHub Pages, que se ejecuta en el contexto de SharePoint. Solo usa un origen de confianza. El ajuste reserva 55 px al final de cada página. Si falta la comunicación, conserva desplazamiento interno para evitar cortes. No uses mínimos fijos ni el bloque antiguo.
4. Prueba la página publicada, verifica que el pie quede completo y abre y cierra una sección.

## 5. Diagnóstico rápido

| Síntoma | Causa probable | Dónde mirar |
|---|---|---|
| Secciones vacías ("No hay guías…") | No cargó el bloque de datos / error de sintaxis | Consola (F12) + nombres exactos de archivo |
| Página cortada abajo | Altura del iframe desactualizada | Quita `scrolling="no"` y los mínimos fijos. Reemplaza el código anterior por el bloque completo de `sharepoint-snippet.html`. |
| Ventana desplazada o cortada | Archivos de centrado ausentes o en caché | Comprueba que cargan ambos archivos `modal-viewport`. Abre una guía, desplaza SharePoint y verifica que la ventana sigue centrada y permite llegar al último botón. |
| Imagen rota (icono roto) | Nombre o ubicación distinta | La ruta en el código debe ser idéntica al archivo |

## 6. Glosario (✍️ TU TURNO: completa con tus palabras)

- Iframe:
- Mismo origen (same-origin):
- Caché del navegador + `Ctrl + Shift + R`:
- Commit / push / pull --rebase:
- Conflicto add/add:
- CSP (Content Security Policy):

## 7. Bitácora de cambios (✍️ TU TURNO: anota cada cambio que subas)

| Fecha | Qué cambió | Archivos | Verificado en |
|---|---|---|---|
| | | | |
