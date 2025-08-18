// Main animation logic for the butterfly path using Anime.js v4
// We import as ESM from jsDelivr to keep GitHub Pages simple (no bundler)
import { animate, svg } from 'https://cdn.jsdelivr.net/npm/animejs/+esm';

// Helper: respect reduced motion (allow override via ?motion=on)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const forceMotionOn = new URLSearchParams(window.location.search).get('motion') === 'on';

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

if (!prefersReduced || forceMotionOn) {
  const path = document.querySelector('#path');
  const butterfly = document.getElementById('butterfly');

  // Create motion path helpers
  let flight;
  try {
    const { translateX, translateY, rotate } = svg.createMotionPath(path);
    // Looping animation: the butterfly continuously flies the path
    flight = animate(butterfly, {
      duration: 16000,
      loop: true,
      ease: 'linear',
      ...translateX,
      ...translateY,
      ...rotate
    });
  } catch (e) {
    // Fallback: gentle float if motion-path is not available
    console.warn('Motion path fallback used:', e);
    flight = animate(butterfly, {
      translateY: { from: -6, to: 6 },
      duration: 1500,
      direction: 'alternate',
      loop: true,
      ease: 'easeInOutSine'
    });
  }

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

  // Subtle entrance animations for sections and timeline items
  const sections = Array.from(document.querySelectorAll('.section'));
  const onIntersect = (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target, { opacity: { from: 0, to: 1 }, translateY: { from: 16, to: 0 }, duration: 600, ease: 'easeOutQuad' });
        obs.unobserve(entry.target);
      }
    });
  };
  const io = new IntersectionObserver(onIntersect, { threshold: 0.15 });
  sections.forEach((el) => {
    el.style.opacity = '0';
    io.observe(el);
  });
}
