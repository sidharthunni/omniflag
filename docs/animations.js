/**
 * OmniFlag 6-Pillar Animation Engine
 * Native implementation of Shakir Cheppali's design catalog:
 * 1. Smooth Branded Intro Loader
 * 2. 3D Drag & Orbit Motion
 * 3. Card Stack Fan Reveal on Hover
 * 4. Pixel Grid Entrance Reveal
 * 5. Magnetic Button Micro-Interactions
 * 6. Multi-Layer Depth Parallax
 */

class OmniAnimations {
  static init() {
    this.initPreloader();
    this.initMagneticButtons();
    this.initCardStackHover();
    this.initMultiLayerParallax();
    this.initPixelReveal();
  }

  /**
   * 1. Smooth Branded Intro Loader
   * Displays high-tech logo pulse and counter (0 -> 100%), then smoothly dissolves.
   */
  static initPreloader() {
    const preloader = document.getElementById('preloader');
    const counter = document.getElementById('preloaderCounter');
    if (!preloader || !counter) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 12;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        counter.textContent = '100%';
        setTimeout(() => {
          preloader.classList.add('fade-out');
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 600);
        }, 200);
      } else {
        counter.textContent = `${progress}%`;
      }
    }, 40);
  }

  /**
   * 2. Magnetic Button Micro-Interactions
   * Buttons smoothly gravitate toward the user's cursor within a magnetic radius.
   */
  static initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.magnetic-btn, .btn-primary, .btn-secondary');

    magneticElements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) * 0.28;
        const deltaY = (e.clientY - centerY) * 0.28;

        el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        el.style.transition = 'transform 0.1s ease-out';
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
        el.style.transition = 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      });
    });
  }

  /**
   * 3. Card Stack Fan Reveal on Hover
   * Stacked cards fan out smoothly with perspective upon hovering over the container.
   */
  static initCardStackHover() {
    const stackContainer = document.getElementById('cardStackContainer');
    if (!stackContainer) return;

    const cards = stackContainer.querySelectorAll('.stack-card');
    if (cards.length === 0) return;

    // Reset default stacked state
    const applyStackState = (isHovered) => {
      cards.forEach((card, idx) => {
        if (isHovered) {
          // Fan out horizontally with staggered rotation
          const offsets = [
            { x: -140, r: -7, y: 10 },
            { x: -45, r: -2.5, y: -5 },
            { x: 50, r: 3, y: -5 },
            { x: 145, r: 8, y: 10 }
          ];
          const cfg = offsets[idx] || { x: idx * 80, r: 0, y: 0 };
          card.style.transform = `translateX(${cfg.x}px) translateY(${cfg.y}px) rotate(${cfg.r}deg) scale(1)`;
          card.style.zIndex = 10 + idx;
          card.style.boxShadow = '0 16px 36px -4px rgba(0, 0, 0, 0.7), 0 0 20px rgba(6, 182, 212, 0.15)';
        } else {
          // Closed deck stack
          const stackedRotation = (idx - 1.5) * 3.5;
          const stackedY = idx * 4;
          card.style.transform = `translateX(0px) translateY(${stackedY}px) rotate(${stackedRotation}deg) scale(0.96)`;
          card.style.zIndex = idx;
          card.style.boxShadow = '0 10px 24px -2px rgba(0, 0, 0, 0.6)';
        }
      });
    };

    applyStackState(false);
    stackContainer.addEventListener('mouseenter', () => applyStackState(true));
    stackContainer.addEventListener('mouseleave', () => applyStackState(false));
  }

  /**
   * 4. Pixel Grid Entrance Reveal
   * Unveils the headline with high-tech dissolving canvas pixel blocks.
   */
  static initPixelReveal() {
    const canvas = document.getElementById('pixelRevealCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width = canvas.parentElement.clientWidth || 500;
    const height = canvas.height = canvas.parentElement.clientHeight || 120;

    const blockSize = 14;
    const cols = Math.ceil(width / blockSize);
    const rows = Math.ceil(height / blockSize);

    const blocks = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        blocks.push({
          x: c * blockSize,
          y: r * blockSize,
          alpha: 1.0,
          delay: Math.random() * 25
        });
      }
    }

    let frame = 0;
    function animateReveal() {
      ctx.clearRect(0, 0, width, height);
      let allDissolved = true;

      blocks.forEach(b => {
        if (frame > b.delay) {
          b.alpha = Math.max(0, b.alpha - 0.08);
        }
        if (b.alpha > 0) {
          allDissolved = false;
          ctx.fillStyle = `rgba(8, 12, 20, ${b.alpha})`;
          ctx.fillRect(b.x, b.y, blockSize - 1, blockSize - 1);
          // High-tech cyan edge highlight
          if (b.alpha > 0.2 && b.alpha < 0.8) {
            ctx.strokeStyle = `rgba(6, 182, 212, ${b.alpha * 0.4})`;
            ctx.strokeRect(b.x, b.y, blockSize - 1, blockSize - 1);
          }
        }
      });

      frame++;
      if (!allDissolved) {
        requestAnimationFrame(animateReveal);
      } else {
        canvas.style.display = 'none';
      }
    }

    setTimeout(() => {
      animateReveal();
    }, 400);
  }

  /**
   * 5. Multi-Layer Depth Parallax
   * Smoothly shifts background ambient lights and foreground elements at varying speeds.
   */
  static initMultiLayerParallax() {
    window.addEventListener('mousemove', (e) => {
      const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

      document.querySelectorAll('[data-parallax]').forEach(el => {
        const factor = parseFloat(el.getAttribute('data-parallax')) || 10;
        const x = mouseX * factor;
        const y = mouseY * factor;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  OmniAnimations.init();
});
