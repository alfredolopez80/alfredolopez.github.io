# MCP Quick Checks (Puppeteer MCP en Cursor)

Estas verificaciones se ejecutan desde el chat de Cursor usando el MCP de Puppeteer. No van en archivos del repo.

## Cómo usar

1. Arranca el servidor local:

```bash
npm run dev
```

2. En el chat de Cursor (dentro del repo), pide:

- "Usa puppeteer_navigate y abre <http://127.0.0.1:8080/>."
- Luego ejecuta cualquiera de los `puppeteer_evaluate` de abajo.

## Snippets para `puppeteer_evaluate`

### 1) ¿La mariposa se está moviendo?

```js
(async () => {
  const b = document.querySelector('#butterfly');
  if (!b) return { error: 'No existe #butterfly' };
  const t0 = getComputedStyle(b).transform;
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const t1 = getComputedStyle(b).transform;
  return { moved: t0 !== t1, t0, t1 };
})()
```

### 2) Reduced motion activo

```js
(() => ({ prefersReduced: matchMedia('(prefers-reduced-motion: reduce)').matches }))()
```

### 3) Bounding box de la hero (CLS)

```js
(() => {
  const el = document.querySelector('.hero') || document.querySelector('h1');
  if (!el) return { error: 'No hay .hero ni h1' };
  const r = el.getBoundingClientRect();
  return { top: r.top, left: r.left, width: r.width, height: r.height };
})()
```

### 4) FPS aproximado (60 rAF)

```js
(async () => {
  const frames = 60;
  const t0 = performance.now();
  for (let i = 0; i < frames; i++) await new Promise(r => requestAnimationFrame(r));
  const t1 = performance.now();
  const fps = Math.round(frames / ((t1 - t0) / 1000));
  return { fps };
})()
```

### 5) Sanity check del módulo Anime y del DOM

```js
(() => {
  const okScript = !!document.querySelector('script[type="module"][src*="assets/js/main.js"]');
  const okPath = !!document.querySelector('#path');
  const okButterfly = !!document.querySelector('#butterfly');
  const year = document.getElementById('year')?.textContent || null;
  return { okScript, okPath, okButterfly, year };
})()
```

## Notas

- Si no ves movimiento, añade `?motion=on` al URL o en consola:

```js
localStorage.setItem('motion','on'); location.reload();
```

## ¿Por qué Playwright para unit/e2e?

- Playwright corre en CI, soporta Axe para a11y y múltiples navegadores.
- Puppeteer MCP es ideal para inspecciones ad-hoc desde el chat.
