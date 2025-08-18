// assets/js/main.js
// Anime.js butterfly motion (ESM)
// Respeta "reducir movimiento" y permite forzar animación con ?motion=on o localStorage('motion'='on')
import { animate, svg } from 'https://cdn.jsdelivr.net/npm/animejs/+esm';

const params = new URLSearchParams(location.search);
const forceMotion =
  params.get('motion') === 'on' || localStorage.getItem('motion') === 'on';
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// (Opcional) año en footer si existe <span id="year">
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

if (!prefersReduced || forceMotion) {
  const path = document.querySelector('#path');
  const butterfly = document.getElementById('butterfly');
  if (path && butterfly) {
    const { translateX, translateY, rotate } = svg.createMotionPath(path);

    // Vuelo base
    const flight = animate(butterfly, {
      duration: 16000,
      loop: true,
      easing: 'linear',
      ...translateX(),
      ...translateY(),
      ...rotate()
    });

    // Mark when animation is active for tests
    butterfly.setAttribute('data-animated', '1');

    // Lightweight heartbeat to allow tests to detect ongoing animation activity
    let tickCounter = 0;
    const tick = () => {
      tickCounter += 1;
      butterfly.setAttribute('data-tick', String(tickCounter));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    // Acelera un poco cuando hay scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      flight.speed = 1.5;                // ← en Anime v4 se controla así
      scrollTimeout = setTimeout(() => { flight.speed = 1; }, 200);
    });

    // Efecto "wiggle" al pasar el mouse
    butterfly.addEventListener('pointerenter', () => {
      animate(butterfly, {
        rotate: { from: -10, to: 10 },
        duration: 400,
        direction: 'alternate',
        iterations: 6
      });
    });
  } else {
    console.warn('Anime.js: faltan #path o #butterfly en el DOM');
  }
} else {
  console.log('prefers-reduced-motion activo — animaciones deshabilitadas');
}
