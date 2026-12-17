# Fabio Rondón — Portfolio de automatización industrial

Web estática (HTML, CSS y JavaScript sin frameworks ni compilación).
Se publica en **Netlify** (https://fabiorondon.netlify.app) y también funciona en **GitHub Pages**.

## Estructura

```
├── index.html            Inicio: presentación, sobre mí, proyectos, formación, herramientas, contacto
├── proyecto.html         Plantilla única de proyecto (proyecto.html?id=...)
├── 404.html              Página de error con el mismo estilo
├── favicon.ico, favicon-192.png, apple-touch-icon.png   Icono "F" de Fabio
├── data/
│   ├── projects.js       ← CATEGORÍAS Y PROYECTOS (el archivo que más vas a tocar)
│   ├── projects/         ← Página completa de cada proyecto (un archivo por proyecto)
│   │   └── clasificacion-cajas.js
│   ├── profile.js        ← FORMACIÓN y HERRAMIENTAS
│   └── site.js           ← Nombre, correo, LinkedIn, CV, foto
├── js/
│   ├── i18n.js           ← Textos de la interfaz en ES y EN
│   ├── symbols.js        Simbología PLC en SVG (contactos, bobinas, puertas, TON, GRAFCET…)
│   ├── common.js         Idioma, traducciones, copiar correo
│   ├── home.js           Lógica de la página de inicio
│   └── project.js        Lógica de la plantilla de proyecto y del visor de imágenes
├── css/
│   ├── base.css          Colores (claro y oscuro), tipografías y estilos comunes
│   ├── styles.css        Página de inicio y 404
│   └── project.css       Página de proyecto
├── assets/
│   ├── img/  video/  docs/  cv/   Tus archivos
│   └── og-image.png      Imagen al compartir el enlace en redes
└── tools/og-image.html   Plantilla para regenerar og-image.png
```

## Añadir un proyecto

Abre `data/projects.js`, copia un bloque de `PROJECTS` y cambia los datos. Esto crea la tarjeta del inicio y una página de proyecto básica (título, vídeo y un aviso de "descripción en preparación").

```js
{
  id: 'mi-proyecto',              // aparece en la URL: proyecto.html?id=mi-proyecto
  category: 'plc',                // id de una categoría
  code: 'ST-05',
  led: '#16A34A',                 // verde funcionando · '#F59E0B' en curso · '#9CA3AF' pendiente
  title:   { es: '...', en: '...' },
  summary: { es: '...', en: '...' },   // texto de la tarjeta (y de la cabecera si no hay detalle)
  tags: 'S7-1200 · KOP',
  thumb: 'assets/img/mi-proyecto.jpg',
  video: 'https://youtu.be/XXXXXXXX',
  detail: true,                   // true = carga data/projects/mi-proyecto.js
  pdf: ''                         // ruta a un PDF; vacío = el botón no aparece
}
```

- Los textos llevan versión `es` y `en`. Los nombres técnicos que no se traducen (S7-300, Factory I/O) pueden ir como texto simple.
- Un salto de línea `\n` dentro de un texto se convierte en un salto de línea en la web.
- **Si un campo falta o está vacío, su sección se oculta sola.**
- Las tarjetas van de 4 en 4 (2×2). Desde el 5.º proyecto aparece otra página a la derecha (flechas ← →, puntos o deslizando con el dedo).
- El contador "PROYECTOS PLC" del inicio se calcula solo.

### Página completa de un proyecto

Con `detail: true`, crea `data/projects/<id>.js` copiando `data/projects/clasificacion-cajas.js`. Campos principales:

- `kicker`, `status`, `titleTail` (parte del título en gris), `intro`, `badges: [{ t, accent }]`, `videoLabel`.
- `specs: [{ k, v }]` (fichas técnicas) y `highlight: { k, v, x }` (la ficha verde ancha).
- `chapters: [{ id, nav, toc, title, lead, blocks: [...] }]`: los capítulos con su índice lateral.
- `cta: { title, text }` y `footerTags`.

Tipos de bloque dentro de un capítulo: `prose`, `tldr`, `cols`, `pipe`, `route`, `tableProse`, `table` (tabla genérica: `head`, `rows`, `legend`, `prose` opcional), `register`, `proseCode`, `chips`, `seq`, `guard`, `gallery`, `io`. El archivo de cajas tiene un ejemplo de casi todos.

Formato de texto: `**negrita**`, `*cursiva*` `` `código` ``, `[texto](enlace)` y `[[término|definición]]` (muestra la definición al pasar el ratón).

### Formato técnico (`layout: 'paper'`)

Variante más sobria de la plantilla para proyectos más académicos: el archivo de detalle lleva `layout: 'paper'` (ejemplo: `data/projects/ordenacion-cajas-kuka.js`). Cabecera como la de los demás proyectos con la ficha técnica a la derecha (`meta`), texto de entrada (`abstract`) y etiquetas (`keywords`), vídeos en fila bajo el título (`figure.videos: [{ src, caption }]`, el hueco muestra "pendiente" mientras `src` esté vacío), `sections` numeradas con bloques `p`, `table` (`caption`, `head`, `rows`, `note`), `steps` y `note`, y `references`.

## Añadir formación o herramientas

En `data/profile.js`:

```js
// EDUCATION: una fila por estudio, en el orden en que quieras mostrarlos
{ title: { es: '...', en: '...' }, institution: '...', dates: '2025', pill: '40 h' }
// current: true  → píldora verde con LED (p. ej. "EN CURSO")

// TOOLS: una tarjeta por herramienta
{ icon: 'motor', title: {es,en}, subtitle: {es,en}, tags: ['TIA Portal', { es: 'KOP', en: 'LAD' }] }
// iconos: contact, hmi, motor, panel, cylinder, code
```

Los textos de "Sobre mí" y de la presentación están en `js/i18n.js` (claves `about.*` y `hero.*`).

## Añadir una categoría

En `CATEGORIES` (mismo archivo), añade una línea:

```js
{ id: 'scada', icon: 'and', label: { es: 'SCADA', en: 'SCADA' } }
```

Iconos disponibles: `contact`, `robot`, `relay`, `coil`, `and`, `ton`, `grafcet`.
Una categoría sin proyectos muestra el estado "Próximamente".

## Poner un vídeo o una imagen

- **Imagen de tarjeta:** súbela a `assets/img/` y pon su ruta en `thumb`. Si no hay `thumb` y el vídeo es de YouTube, se usa la portada del vídeo. Sin imagen se ve un pequeño esquema de escalera o de puertas con el texto de `thumbPlaceholder`.
- **Vídeo:** en `video` puedes poner
  - un MP4 propio: `'assets/video/cajas.mp4'` (y opcionalmente `videoPoster: 'assets/img/cajas.jpg'`),
  - un enlace de YouTube (`https://youtu.be/...` o `https://www.youtube.com/watch?v=...`),
  - un enlace de Vimeo (`https://vimeo.com/123456`).
  El reproductor solo se carga al pulsar ▶. Sin vídeo se muestra un espacio reservado.
- **Galería:** bloque `gallery` dentro de un capítulo, con `items: [{ src, alt }]`. Las imágenes se abren a pantalla completa (flechas, Esc, deslizar).
- **Tu foto, CV, correo y LinkedIn:** en `data/site.js`. Sube el CV como `assets/cv/cv.pdf`.

Consejo: imágenes en `.jpg` o `.webp` de unos 1600 px de ancho como máximo. Los vídeos largos mejor en YouTube.

## Editar las traducciones

- Textos de la interfaz (menú, botones, títulos): `js/i18n.js`, una clave por texto en `es` y en `en`.
- Textos de proyectos y categorías: `data/projects.js`.

El botón ES/EN cambia el idioma, se recuerda entre visitas y actualiza el `lang` de la página.
La primera visita usa el idioma del navegador (inglés si es inglés; si no, español).

## Modo oscuro

La web sigue el tema del sistema (claro u oscuro) y el visitante puede cambiarlo con el botón ☾ / ☀ de la cabecera; la elección se recuerda.
Los colores de los dos temas están como variables al principio de `css/styles.css` (`:root` y `:root[data-theme="dark"]`).

## Simbología PLC

`js/symbols.js` reúne los símbolos como funciones reutilizables. Devuelven SVG con trazo de 1,5 px y `currentColor`:

```js
el.innerHTML = SYM.contactNO({ size: 32 });   // —| |—
SYM.contactNC(), SYM.coil(), SYM.coilS(), SYM.coilR(), SYM.ladderRung()
SYM.gateAND(), SYM.gateOR(), SYM.gateXOR(), SYM.gateNOT(), SYM.gateDiagram()
SYM.fb('TON' | 'TOF' | 'CTU'), SYM.grafcet(), SYM.timing(), SYM.pulse(), SYM.ramp()
SYM.divider()                                  // separador de sección
```

En HTML: `<span data-sym="gateAND" data-size="44"></span>`.

## Ver en local

Abre la carpeta con un servidor sencillo (hace falta para que funcionen las rutas):

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

## Publicar

**Netlify (actual):** cada `push` a `main` publica la web sola. Los pull requests generan una vista previa.
La configuración está en `netlify.toml` (`publish = "."`, sin compilación). Netlify usa `404.html` automáticamente.

**GitHub Pages (alternativa):** en el repositorio, *Settings → Pages → Deploy from a branch → `main` / root*.
El archivo `.nojekyll` ya está incluido. Nota: la página 404 usa rutas absolutas (`/css/...`), así que se ve bien en
un dominio propio o en `usuario.github.io`; en una dirección tipo `usuario.github.io/repositorio/` la 404 saldría sin estilos.

Al cambiar de dirección, actualiza `url` en `data/site.js` y las etiquetas `canonical` / `og:url` / `og:image` de `index.html` y `proyecto.html`.

## Autor

Fabio Rondón — [@fabinodev](https://github.com/fabinodev)
