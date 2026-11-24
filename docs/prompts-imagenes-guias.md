# Guía visual y prompts — imágenes de las tarjetas de Gestión Humana

Archivo de referencia para producir/reemplazar las imágenes de las tarjetas `ti-guide-card`
en `gestion-humana.html` (sección "Guías y tutoriales").

---

## 1. Diagnóstico del set actual

| Tarjeta | Imagen actual | Estilo | Problema |
|---|---|---|---|
| Certificados laborales | `gh-guide-tramites.jpg` | foto stock (sello y documentos) | genérica, luz fría |
| Cómo usar el Centro de Formatos | `guide-firma.jpg` | foto stock (pluma firmando) | texto en inglés visible |
| Beneficios y auxilios | *(vacía — pendiente)* | — | — |
| Desprendible de nómina | `guide-firma.jpg` | foto stock (pluma firmando) | repetida, no habla de nómina |

Conclusión: el set no tiene familia visual. Hay que definir **un solo estilo** y aplicarlo a las cuatro.

---

## 2. Sistema visual TRANES (aplicar a todas)

- **Formato:** 16:10 exacto (1200 × 750 px). El contenedor recorta con `object-fit: cover`.
- **Peso:** JPG/WebP < 300 KB. Nada de 900 KB.
- **Paleta:** naranja `#ff6600`, verde bienestar `#0b6b45`, arena `#f6b06a`,
  crema `#fff8f2`, texto oscuro `#222222`.
- **Luz:** cálida, natural, lateral suave. Nada de azules fríos ni HDR.
- **Composición:** sujeto en el tercio central-izquierdo, aire arriba y a la derecha
  (ahí caen el tag y el título en HTML).
- **Sin texto quemado** dentro de la imagen. El título ya está en HTML.
- **Sin marcas de terceros**, sin uniformes de otra empresa, sin alcohol.
- **Profundidad de campo:** fondo ligeramente desenfocado, ayuda a que el texto resalte.

---

## 3. Prompts listos para copiar

> Todos están en inglés porque los modelos responden mejor; el resultado debe ser
> **sin texto** en la imagen.

### A. Fotografía realista — Beneficios y bienestar (RECOMENDADO)

```
Editorial corporate photograph, 16:10 horizontal. A small group of latin american
office colleagues (men and women, 25-45 years old) sharing an informal celebration
around a wooden table in a bright modern office in Medellín, Colombia. Warm natural
window light from the left, large windows with soft city view, green plants.
People laughing naturally, mid-conversation, nobody looking at the camera.
On the table: fruit, coffee cups, a simple cake, colorful paper decorations.
Muted warm color palette with orange and green accents. Shallow depth of field,
35mm lens, f/2.0, subtle film grain, documentary style, authentic, candid.
No text, no logos, no banner, no alcohol. Leave negative space in the upper right area.
```

**Negative prompt:** `text, letters, words, watermark, logo, banner, poster, alcohol,
wine, suits and ties, stock-photo smiles, over-saturated, HDR, plastic skin, extra
fingers, deformed hands, blue tint, empty office, corporate handshake`

### B. Variante con marca visible (si quieren identidad TRANES)

```
Same scene as before, but one person wearing an orange polo shirt with a small
embroidered chest logo area left blank, and one detail of an orange truck parked
outside the window, softly blurred in the background. Warm orange and green
accents, cream walls. Documentary corporate photography, 16:10, soft daylight,
natural expressions, no text, no readable logos.
```

### C. Ilustración editorial flat (sin personas reales)

```
Modern flat vector editorial illustration, 16:10 horizontal, 1200x750.
Abstract diverse people celebrating together: simple rounded silhouettes, raised
arms, balloons and confetti. Warm palette: orange #ff6600, deep green #0b6b45,
sand #f6b06a on a creamy #fff8f2 background with soft blurred blobs.
Geometric, minimal, generous negative space on the right side, no outlines,
subtle grain texture, corporate but friendly, Behance-quality vector art.
No text, no letters, no faces details.
```

### D. Las otras tres tarjetas (para que el set quede parejo)

**D1 — Certificados laborales**
```
Documentary corporate photograph, 16:10. Close-up of hands of a latin american HR
professional stamping and organizing a small stack of official documents on a warm
wooden desk, orange folder and a pen beside, soft daylight from a window, shallow
depth of field, warm cream and orange tones, no readable text.
```

**D2 — Centro de Formatos**
```
Documentary corporate photograph, 16:10. Over-the-shoulder view of a latin american
employee at a laptop browsing a clean document library interface, two printed forms
and a folder on the desk, warm office light, orange accent objects, blurred
background, no readable text.
```

**D3 — Desprendible de nómina**
```
Documentary corporate photograph, 16:10. Close-up of a person's hands holding a
smartphone showing a blurred payslip-like interface next to a laptop, coffee cup and
notebook on a warm desk, soft window light, orange and cream tones, shallow depth
of field, no readable numbers or text.
```

---

## 4. Parámetros por herramienta

| Herramienta | Ajustes |
|---|---|
| Midjourney | `--ar 16:10 --style raw --stylize 150` |
| DALL·E / ChatGPT | pedir "sin texto" explícitamente y luego recortar a 1200×750 |
| Adobe Firefly | *Photo*, relación 16:10, "Photographic" alto, sin texto |
| Ideogram | desactivar "Magic Prompt" si mete texto |
| Canva / Figma | usar el SVG base y sustituir los elementos |

---

## 5. Checklist antes de publicar

1. ¿Se lee el título sobre la imagen? (contraste)
2. ¿Hay texto o logos legibles dentro de la foto? → descartar
3. ¿Pesa menos de 300 KB?
4. ¿Se ve la misma luz y paleta que las otras tres tarjetas?
5. ¿Hay autorización de uso de imagen de las personas que aparecen?

---

## 6. Recomendación

- Para **Beneficios y bienestar**, la foto debe ser **real** (evento de la empresa).
  Es el bloque que promete bienestar; una imagen generada se nota y resta credibilidad.
- La IA es excelente para: **fondos, ilustraciones y las 3 tarjetas de trámites**.
- Mientras no exista la foto real, usar la ilustración vectorial
  `assets/guia-bienestar.svg` (ya creada, en paleta de marca).
