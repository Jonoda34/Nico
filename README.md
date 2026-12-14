# Una sorpresa para Nicol

Abre **index.html** con doble clic en un navegador moderno. Mantén juntas las carpetas `assets`, `css`, `js` y el archivo HTML. Si recibiste un ZIP, extrae primero la carpeta completa.

Abre el regalo para iniciar el sonido. El altavoz de la esquina superior derecha permite silenciarlo antes de empezar y durante todo el recorrido. Las ocho marcas de abajo indican el avance. Las escenas y la música original funcionan sin conexión y sin instalar paquetes.

## Publicación en GitHub Pages

El sitio [Jonoda34/Nico](https://github.com/Jonoda34/Nico) usa HTML, CSS y JavaScript sin compilación. La portada se encuentra en [jonoda34.github.io/Nico/](https://jonoda34.github.io/Nico/). Las rutas son relativas y el archivo `.nojekyll` permite servir directamente los archivos estáticos.

En **Settings → Pages → Build and deployment**, la fuente es **Deploy from a branch**, la rama es **`main`** y la carpeta es **`/ (root)`**. Los cambios enviados a `main` actualizan el sitio. No se necesita un flujo personalizado de GitHub Actions ni instalar paquetes.

Mantén `index.html`, `.nojekyll`, `css/`, `js/` y `assets/` en la raíz del repositorio. Revisa cada archivo antes de subirlo. El contenido del repositorio es público, incluidos la carta y los archivos de audio.

## Personalización

Abre **js/config.js** en un editor de texto, guarda en UTF-8 y recarga la página. Conserva las comas y las comillas. Dentro de los textos, `{nombre}` se reemplaza por el valor de `name`.

| Campo | Qué cambia |
| --- | --- |
| `intro`, `birthday`, `reveal` | Las dos líneas del título, tres mensajes, el saludo y la revelación |
| `awards` | Cada premio tiene un símbolo, un título, una descripción y un veredicto |
| `questions`, `analysis`, `results` | Preguntas, proceso y tres diagnósticos del test |
| `chase` | Pregunta, botones, tres bromas y dos desenlaces del botón que escapa |
| `missions`, `diploma` | Decisiones, reacciones, puntos y certificado |
| `prelude`, `letter`, `farewell` | Entrada a la carta, párrafos y despedida |

El test asigna 0, 1 y 2 puntos a las tres opciones de cada pregunta. La suma se convierte en un porcentaje de broma entre 0 y 97. Repetir el test borra ese puntaje. El rescate comienza con 40 puntos y suma o resta el valor de cada opción en `points`. Todas las rutas conducen al diploma y la carta.

## Fotos en la carta

1. Copia tus fotos en **assets/images/**. Conviene usar archivos JPG o WebP ligeros, de unos 1200 píxeles de ancho.
2. Dentro de `photos`, quita el prefijo `//` del ejemplo y modifica los datos. Repite el objeto por cada foto, con comas entre ellos.

```js
photos: [
  { src: "assets/images/paseo.jpg", alt: "Nicol y yo en el paseo", caption: "Mi foto favorita" },
],
```

La galería aparece después del último párrafo. Deja `photos` vacío para ocultarla. Usa una breve descripción en `alt` y omite `caption` si no quieres pie de foto.

## Música de la corona y la carta

Al aparecer la corona suena **Tu falta de querer** de Mon Laferte desde **1:10**. La canción continúa durante los premios y juegos. Cada vez que termina, se repite desde **0:00**. Silenciar y reactivar el sonido conserva el punto de reproducción. Al volver a celebrar, la siguiente coronación empieza de nuevo en 1:10.

El archivo está en `assets/audio/tu-falta-de-querer.mp3`. Para cambiar el punto de inicio, edita `music.crownStart` en `js/config.js`. El valor se expresa en segundos. Usa 0 si quieres empezar siempre desde el principio.

El momento serio comienza con un piano suave generado por el navegador. La melodía continúa durante la escritura y vuelve al releer la carta. Deja `letter` vacío para conservarla.

Copia las pistas que tengas permiso de usar en **assets/audio/**. En `music`, indica las rutas con la extensión y las mayúsculas exactas. Por ejemplo,

```js
music: {
  dream: "assets/audio/inicio.mp3",
  party: "assets/audio/fiesta.mp3",
  game: "", letter: "",
  crown: "assets/audio/tu-falta-de-querer.mp3",
  crownStart: 70
},
```

`dream` acompaña la portada y el inicio de la despedida. `party` suena en el saludo y el remate. `game` acompaña la interrupción. Las pistas locales se repiten en bucle. Utiliza únicamente pistas que tengas permiso de compartir.

## Controles y estructura

- Usa Tab y Mayús + Tab para recorrer los controles. Activa una opción con Intro o Espacio. El botón escapa tres veces con ratón o pantalla táctil y se puede activar directamente con teclado o movimiento reducido.
- **Omitir** adelanta las secuencias largas. **Ver completa** termina la escritura. **Volver a celebrar** reinicia la experiencia. Recargar la página también la reinicia.
- `js/main.js` organiza las escenas, los temporizadores y la carta. `js/games.js` contiene los juegos. `js/effects.js` genera el sonido y las partículas. Las etiquetas de controles están en estos archivos y en `index.html`.
- `css/styles.css` define la apariencia. `css/animations.css` controla animaciones, tamaños de pantalla y movimiento reducido.
- El sitio es estático y usa rutas relativas. Cuando decidas publicarlo, la raíz del sitio debe contener el archivo `index.html` y sus carpetas. Antes de hacerlo revisa el contenido de las fotos, la carta y los archivos de configuración. Cualquier persona con acceso al sitio puede leerlos.

El juego no guarda ni envía tus respuestas. La música funciona sin conexión.
