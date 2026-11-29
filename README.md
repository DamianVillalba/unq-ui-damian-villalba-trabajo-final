# Palabras Encadenadas

Trabajo Final Integrador de Construcción de Interfaces de Usuario (UNQ). Juego de palabras encadenadas contra reloj hecho con React.

## Descarga e instalación

Requiere Node.js 22.13 o superior y [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/DamianVillalba/unq-ui-damian-villalba-trabajo-final.git
cd unq-ui-damian-villalba-trabajo-final
pnpm install
```

## Variables de entorno

El proyecto usa un archivo `.env` en la raíz, que no se sube al repositorio. Hay que crearlo con el siguiente contenido:

```
VITE_API_URL=https://word-api-hmlg.vercel.app/api
```

| Variable | Descripción | Valor |
|----------|-------------|-------|
| `VITE_API_URL` | URL base de la API de validación de palabras provista por la cátedra | `https://word-api-hmlg.vercel.app/api` |

## Ejecución local

```bash
pnpm dev
```

Abrir la URL que muestra la consola (por defecto `http://localhost:5173`).

## Decisiones de diseño

### Reglas del juego

- **El reloj arranca con la primera palabra válida.** La cadena empieza ahí y las palabras inválidas no deben reiniciar el contador, así que un primer intento fallido no consume tiempo.
- **Una palabra enviada antes de llegar a 0 cuenta**, aunque la API responda después. Si es válida, la partida sigue.
- **La comparación ignora mayúsculas y tildes, pero respeta la ñ**, tanto para detectar repetidas como para encadenar.
- **No se muestra la letra con la que hay que empezar.** La regla se explica en el botón "?" del inicio y la cadena queda a la vista como guía.

### Validación

- Antes de llamar a la API se descartan en el momento las entradas que no son solo letras, las palabras repetidas y las que no encadenan, porque la API puede demorar.
- Si falla la conexión, la palabra no se pierde: se puede reintentar mientras quede tiempo.
- La existencia de cada palabra la decide el diccionario de la API de la cátedra, que no reconoce algunas palabras correctas (por ejemplo, "pirómano" o "rúcula").

### Código

- No hay rutas: la pantalla (inicio, partida o final) se deriva del estado de `App`, porque no se navega por URL.
- La cadena usa la palabra como `key`: nunca se repite y la lista solo crece al final.
- El ranking usa el índice como `key`, porque la lista no cambia mientras se muestra.
- El ranking de los 10 mejores puntajes, la mejor marca por nombre y el último nombre usado se guardan en `localStorage`.

### Interfaz

- La ambientación es el bar de Shakky (One Piece) en pixel art: la recompensa en berries (฿) es el puntaje.
- Los números usan la fuente Tiny5, porque en Pixelify Sans el 5 se confunde con el 8.
- Las animaciones se desactivan si el sistema pide reducir el movimiento.
- La escena del bar ocupa buena parte de la pantalla, así que en pantallas bajas se compactan títulos, carteles y espacios para que los botones queden a la vista, sin recortar el dibujo.
- En celulares en horizontal o con pantallas muy chicas hace falta scrollear.
