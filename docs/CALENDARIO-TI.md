# Publicar eventos corporativos

El calendario consulta `data/eventos.json`. Los visitantes pueden consultar fechas y actualizar la agenda; la edición se hace desde el repositorio con una cuenta autorizada de GitHub. No hay contraseña ni credenciales en la página. Los permisos de escritura del repositorio deben concederse solo a los responsables autorizados; el código no identifica por sí mismo quién pertenece a TI.

## Pasos para TI

1. Abrir `data/eventos.json` en el repositorio de GitHub y pulsar el lápiz para editar.
2. Agregar o modificar los eventos en `events`, siguiendo el ejemplo de abajo. Separar los objetos con comas, sin coma después del último.
3. Guardar el cambio mediante un commit en la rama que publica GitHub Pages (o mediante el proceso de revisión del repositorio).
4. Esperar a que termine correctamente la publicación de Pages.
5. Abrir el calendario y pulsar **Actualizar eventos**. Comprobar el día, título, hora y nota publicados. Los demás usuarios recibirán la agenda al abrir el calendario o actualizarla.

Ejemplo de estructura, con un evento ficticio que debe reemplazarse antes de publicar:

```json
{
  "version": 1,
  "events": [
    {
      "id": "reunion-2027-01-20",
      "date": "2027-01-20",
      "title": "Reunión de coordinación",
      "time": "09:00",
      "note": "Sala de juntas",
      "color": 0
    }
  ]
}
```

- `id`: identificador único y estable del evento.
- `date`: fecha real en formato `AAAA-MM-DD`.
- `title`: título obligatorio, máximo 90 caracteres.
- `time`: hora de Colombia en formato de 24 horas `HH:MM`; usar `""` para un evento sin hora. No se convierte a la zona del visitante.
- `note`: texto opcional, máximo 120 caracteres.
- `color`: 0 naranja, 1 azul, 2 verde, 3 morado.

Para eliminar un evento, borrar su objeto completo. Para dejar la agenda vacía, usar `"events": []`. Se incluyó un evento de prueba de Reunión de TI para el 15 de diciembre de 2026; retirarlo al terminar la validación.

## Alcance

Los datos de GitHub Pages son públicos. Publicar únicamente información apta para acceso público, sin datos personales o internos restringidos.

Los eventos que antes se crearon en cada navegador mediante `localStorage` no se migran automáticamente. El almacenamiento anterior no se borra, pero ya no alimenta la agenda compartida. TI debe revisar y trasladar manualmente los eventos que corresponda publicar.

Si falla la conexión o el archivo contiene datos inválidos, el calendario muestra un aviso y permite reintentar. Si ya había cargado una agenda, la conserva en memoria hasta que se cierre o recargue la página. No se presentan eventos inventados como respaldo.

Para probar localmente, servir el proyecto mediante HTTP; no abrir `calendario.html` directamente como `file://`.
