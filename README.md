# Portfolio de Iker Francia Bravo

**Web:** <https://ikerfrancia.vercel.app>

Portfolio con estética de plano técnico: una intro que dibuja el monograma IFB, lo estira hasta el nombre y pliega
la línea superior en el marco de un retrato calcado a línea. Tres idiomas (ES, CA, EN) y dos temas
(papel con tinta negra y acento rojo; casi negro con tinta clara y acento verde).

## Arrancar

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

| Comando | Qué hace |
|---|---|
| `npm run check` | Lint, tipos, pruebas unitarias, build y pruebas de extremo a extremo |
| `npm test` | Pruebas unitarias (Vitest) |
| `npm run e2e` | Playwright en escritorio y móvil, con auditoría de accesibilidad (requiere `npm run build` y `npx playwright install chromium`) |
| `npm run assets -- http://localhost:3000` | Regenera los CV en PDF y la imagen para compartir desde la web en marcha |

## Editar el contenido

| Qué | Dónde |
|---|---|
| Correo, LinkedIn, GitHub, **Instagram y X** | `src/content/profile.ts` (escribe el usuario sin `@` y el enlace aparece solo) |
| Textos de la web en los tres idiomas | `src/content/dictionary.ts` |
| Proyectos y capturas | `src/content/projects.ts` y `public/projects/` |

Después de cambiar textos o proyectos, regenera los CV:

```bash
NEXT_PUBLIC_SITE_URL=https://ikerfrancia.vercel.app npm run build
npm start
npm run assets -- http://localhost:3000
```

## Cómo está hecho

Next.js (App Router, todo prerenderizado), TypeScript, CSS propio sobre Tailwind y GSAP para la intro.
Sin base de datos, sin cookies, sin analítica y sin formularios: el contacto es por correo.

```mermaid
flowchart LR
  content["src/content<br/>textos, proyectos, perfil"] --> pages["app/[lang]<br/>inicio, fichas, CV, privacidad"]
  lib["src/lib<br/>letras y geometría de la intro"] --> hero
  data["src/data/portrait.json<br/>retrato calcado"] --> hero
  pages --> hero["Hero: Intro, GlyphField,<br/>Rotator, Portrait"]
  pages --> static["HTML estático en Vercel"]
  static --> pdf["scripts/build-assets<br/>CV en PDF e imagen social"]
```

Decisiones que conviene conocer antes de tocar nada:

- **La intro anima hacia la maqueta final.** El servidor entrega el hero terminado; el script mide, desplaza los
  elementos y los devuelve a su sitio. Así funciona en cualquier pantalla y sin JavaScript.
- **El nombre no es una fuente.** Son letras de un solo trazo (`src/lib/glyphs.ts`) para poder dibujarlas.
- **El retrato son trazos vectoriales** hechos a mano sobre una foto (`scripts/trace-portrait.py`). La foto no está en el repo.
- **El fondo solo gasta cuando se usa:** la rejilla se pinta una vez y el bucle se detiene al enfriarse la última celda.
- **Movimiento reducido:** con `prefers-reduced-motion` no hay intro ni palabras cambiantes. Sin esa preferencia,
  las palabras tienen botón de pausa (WCAG 2.2.2) y la flecha solo se mueve dos veces.
- **Escritura de la palabra cambiante:** por defecto un trazo lineal; la versión máquina de escribir se ve con
  `?escritura=maquina`.

## Despliegue

Cada `push` a `main` publica en Vercel. La integración continua (`.github/workflows/ci.yml`) ejecuta las mismas
comprobaciones que `npm run check`, más `npm audit`.

## Derechos

El código, los textos, el retrato y las capturas son de Iker Francia Bravo. Repositorio visible como muestra de
trabajo; no se concede licencia de reutilización.
