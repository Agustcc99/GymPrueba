# Kronos Strength

Landing page de Kronos Strength construida con **React 18 + Vite 5 + Tailwind CSS 3**, lista para desplegar en Netlify.

## Estructura

```
kronos-strength/
├── index.html                 # Shell HTML: fuentes, meta tags, preconnects
├── netlify.toml               # Build, SPA fallback, cache y headers
├── package.json
├── vite.config.js
├── tailwind.config.js         # Tokens de marca, sombras y animaciones
├── postcss.config.js
├── eslint.config.js
├── public/
│   ├── favicon.svg
│   └── robots.txt
└── src/
    ├── main.jsx               # Entry point: monta App e importa los estilos
    ├── App.jsx                # Composición de secciones
    ├── styles/
    │   ├── tailwind.css       # Directivas @tailwind
    │   └── kronos.css         # Sistema visual: tokens, tipografía, motion
    ├── data/
    │   └── content.js         # Textos, precios, horarios, imágenes
    ├── lib/
    │   └── format.js          # money(), clockFace()
    ├── hooks/
    │   ├── useScrolled.js     # Estado sólido/transparente de la nav
    │   └── useRoundTimer.js   # Cronómetro trabajo/descanso del HUD
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── RoundHud.jsx       # Elemento firma
        ├── StatsBand.jsx
        ├── Disciplines.jsx
        ├── DisciplineCard.jsx
        ├── Pricing.jsx
        ├── PlanCard.jsx
        ├── Footer.jsx
        └── ui/
            ├── Shot.jsx           # Imagen con fallback si el CDN falla
            └── SectionHeading.jsx
```

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/ para revisar el build
npm run lint
```

## Despliegue en Netlify

**Opción A — desde Git (recomendada, deploys automáticos):**

```bash
git init && git add . && git commit -m "Kronos Strength"
git remote add origin git@github.com:TU_USUARIO/kronos-strength.git
git push -u origin main
```

En Netlify: *Add new site → Import an existing project*, elegí el repo. `netlify.toml` ya define
`npm run build`, `publish = dist` y Node 20, así que no hay que tocar nada en el panel.

**Opción B — desde la terminal:**

```bash
npm i -g netlify-cli
netlify login
netlify init      # o: netlify link  si el sitio ya existe
netlify deploy --build --prod
```

**Opción C — arrastrar y soltar:** ejecutá `npm run build` y soltá la carpeta `dist/` en
[app.netlify.com/drop](https://app.netlify.com/drop). En este caso subí también el archivo
`public/_redirects` o creá la regla de SPA a mano, porque `netlify.toml` sólo se lee en builds
que corren en Netlify.

## Notas de mantenimiento

- **Todo el contenido está en `src/data/content.js`.** Cambiar precios, horarios o disciplinas
  no requiere tocar componentes.
- **Los colores viven en `:root` dentro de `src/styles/kronos.css`** y `tailwind.config.js` los
  referencia con `var()`. Cambiás un hex ahí y se propaga a CSS y a las utilidades de Tailwind.
  Como son variables CSS, los modificadores de opacidad (`text-ash/50`) no aplican; usá
  `rgba()` en CSS si necesitás transparencia.
- **Las imágenes apuntan a Unsplash.** Para producción, descargalas a `public/img/` y
  actualizá `IMAGES` en `content.js`: evita depender de un CDN externo y mejora el LCP.
