// Main animation logic for the butterfly path using Anime.js v4
// We import as ESM from jsDelivr to keep GitHub Pages simple (no bundler)
import { animate, svg } from 'https://cdn.jsdelivr.net/npm/animejs/+esm';

// Helper: respect reduced motion
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

if (!prefersReduced) {
  const path = document.querySelector('#path');
  const butterfly = document.getElementById('butterfly');

  // Create motion path helpers
  const { translateX, translateY, rotate } = svg.createMotionPath(path);

  // Looping animation: the butterfly continuously flies the path
  const flight = animate(butterfly, {
    duration: 16000,
    loop: true,
    ease: 'linear',
    ...translateX,
    ...translateY,
    ...rotate
  });

  // Optional: React to scroll — speed up a bit while scrolling
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    flight.update({ speed: 1.5 });
    scrollTimeout = setTimeout(() => flight.update({ speed: 1 }), 200);
  });

  // Easter egg: hover to make the butterfly wiggle
  butterfly.addEventListener('pointerenter', () => {
    animate(butterfly, { rotate: { from: -10, to: 10 }, duration: 400, direction: 'alternate', iterations: 6 });
  });
}
