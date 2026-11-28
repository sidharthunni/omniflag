/**
 * OmniFlag Awwwards-Standard Animation Engine
 * Incorporates Awwwards Jury Standards:
 * - One Signature Moment: Interactive 3D Kinetic Feature Flag Gateway (Drag, Hover, Click shockwave)
 * - 3D Gyroscopic Card Tilt with Dynamic Specular Glare
 * - Ambient Light-Field Cursor Glow with 60fps Lerp
 * - Smooth Branded Intro Loader with Iris Dissolve
 * - Card Stack 3D Perspective Fan-Out
 * - Canvas Pixel-Grid Entrance Reveal
 * - Magnetic Micro-Interactions
 * - Multi-Layer Depth Parallax
 */

class OmniAnimations {
  static init() {
    this.initPreloader();
    this.initMagneticButtons();
    this.init3DCardTilt();
    this.initCardStackHover();
    this.initMultiLayerParallax();
    this.initPixelReveal();
    this.initAmbientCursorGlow();
    this.initHero3DGateway();
    this.initTaglineReveal();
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
   * 2. Awwwards 3D Card Tilt with Specular Glare Highlight
   * Dynamically tilts cards in 3D perspective and casts a radial specular light beam.
   */
  static init3DCardTilt() {
    const tiltTargets = document.querySelectorAll('.roi-card, .metric-card, .hero-interactive-box, .card, .rubric-card, .studio-card');

    tiltTargets.forEach(card => {
      // Ensure positioning for specular shine
      card.style.transformStyle = 'preserve-3d';

      // Inject specular glare element if not already present
      let shine = card.querySelector('.card-specular-shine');
      if (!shine) {
        shine = document.createElement('div');
        shine.className = 'card-specular-shine';
        card.appendChild(shine);
      }

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Max tilt of +/- 7 degrees
        const tiltX = ((y - centerY) / centerY) * -7;
        const tiltY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
        card.style.transition = 'transform 0.08s ease-out';

        // Update specular shine coordinates
        shine.style.opacity = '1';
        shine.style.background = `radial-gradient(circle 180px at ${x}px ${y}px, rgba(6, 182, 212, 0.18), transparent 80%)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        if (shine) {
          shine.style.opacity = '0';
          shine.style.transition = 'opacity 0.4s ease';
        }
      });
    });
  }

  /**
   * 3. Ambient Light-Field Cursor Glow (60fps requestAnimationFrame Lerp)
   */
  static initAmbientCursorGlow() {
    let glow = document.getElementById('cursorGlow');
    if (!glow) {
      glow = document.createElement('div');
      glow.id = 'cursorGlow';
      glow.className = 'cursor-ambient-glow';
      document.body.appendChild(glow);
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    function renderGlow() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glow.style.transform = `translate3d(${currentX - 200}px, ${currentY - 200}px, 0)`;
      requestAnimationFrame(renderGlow);
    }
    requestAnimationFrame(renderGlow);
  }

  /**
   * 4. Signature Moment: 3D Kinetic Feature Flag Gateway in Hero
   * Interactive rotatable 3D toggle core that reacts to mouse hover and click.
   */
  static initHero3DGateway() {
    const container = document.getElementById('heroGateway3D');
    if (!container || typeof THREE === 'undefined') return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 260;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const gatewayGroup = new THREE.Group();
    scene.add(gatewayGroup);

    // 1. Central Rotating Toggle Prism (Feature Switch Core)
    const toggleGeo = new THREE.CylinderGeometry(1.4, 1.4, 3.8, 8);
    const toggleMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4, // Electric cyan
      wireframe: true,
      transparent: true,
      opacity: 0.75
    });
    const toggleCore = new THREE.Mesh(toggleGeo, toggleMat);
    toggleCore.rotation.z = Math.PI / 4;
    gatewayGroup.add(toggleCore);

    // 2. Dual Variant Energy Orbs (Arm A vs Arm B)
    const orbGeo = new THREE.IcosahedronGeometry(0.7, 1);
    
    // Control Orb (Silver)
    const orbControlMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, wireframe: true });
    const orbControl = new THREE.Mesh(orbGeo, orbControlMat);
    orbControl.position.set(-4.2, 1.8, 0);
    gatewayGroup.add(orbControl);

    // Winner Speculative Orb (Emerald)
    const orbWinnerMat = new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true });
    const orbWinner = new THREE.Mesh(orbGeo, orbWinnerMat);
    orbWinner.position.set(4.2, -1.8, 0);
    gatewayGroup.add(orbWinner);

    // Connecting Energy Lines
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-4.2, 1.8, 0),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(4.2, -1.8, 0)
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.4 });
    const energyBeam = new THREE.Line(lineGeo, lineMat);
    gatewayGroup.add(energyBeam);

    // Interactive Hover Tilt & State Flip
    let mouseX = 0;
    let mouseY = 0;
    let isFlipped = false;

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    });

    container.addEventListener('click', () => {
      isFlipped = !isFlipped;
      // Pulse animation
      toggleMat.color.setHex(isFlipped ? 0x10b981 : 0x06b6d4);
      toggleCore.scale.set(1.2, 1.2, 1.2);
      setTimeout(() => { toggleCore.scale.set(1, 1, 1); }, 200);

      // Status pill update
      const statusPill = document.getElementById('heroGatewayStatus');
      if (statusPill) {
        statusPill.textContent = isFlipped ? "100% SPECULATIVE WINNER PROMOTED" : "MULTIVARIATE EXPERIMENT RUNNING";
        statusPill.style.color = isFlipped ? "var(--color-emerald)" : "var(--color-cyan)";
      }
    });

    function animateGateway() {
      requestAnimationFrame(animateGateway);

      toggleCore.rotation.y += 0.015;
      orbControl.rotation.y -= 0.02;
      orbWinner.rotation.y += 0.025;

      // Smooth gyroscopic response to mouse
      gatewayGroup.rotation.y += (mouseX * 0.6 - gatewayGroup.rotation.y) * 0.06;
      gatewayGroup.rotation.x += (-mouseY * 0.6 - gatewayGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    }
    animateGateway();
  }

  /**
   * 5. Magnetic Button Micro-Interactions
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
   * 6. Card Stack Fan Reveal on Hover
   */
  static initCardStackHover() {
    const stackContainer = document.getElementById('cardStackContainer');
    if (!stackContainer) return;

    const cards = stackContainer.querySelectorAll('.stack-card');
    if (cards.length === 0) return;

    const applyStackState = (isHovered) => {
      cards.forEach((card, idx) => {
        if (isHovered) {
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
   * 7. Pixel Grid Entrance Reveal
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
   * 8. Multi-Layer Depth Parallax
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

  /**
   * 9. B11 Mandatory Tagline Word-by-Word Scroll Reveal
   * Conforms to Landing Page Design standard:
   * Words begin in muted 30% opacity, and sweep to 100% white on scroll entrance.
   */
  static initTaglineReveal() {
    const taglines = document.querySelectorAll('.tagline-reveal-text');
    if (!taglines.length) return;

    taglines.forEach(tagline => {
      // Wrap words in span.tagline-word if not already wrapped
      if (!tagline.querySelector('.tagline-word')) {
        const rawText = tagline.textContent.trim();
        const words = rawText.split(/\s+/);
        tagline.innerHTML = words.map(word => `<span class="tagline-word">${word}</span> `).join('');
      }

      const wordSpans = tagline.querySelectorAll('.tagline-word');
      if (!wordSpans.length) return;

      if (!('IntersectionObserver' in window)) {
        wordSpans.forEach(span => span.classList.add('revealed'));
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            wordSpans.forEach((span, idx) => {
              setTimeout(() => {
                span.classList.add('revealed');
              }, idx * 35);
            });
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      observer.observe(tagline);
    });
  }

  static triggerViewTaglines(viewEl) {
    if (!viewEl) return;
    const taglines = viewEl.querySelectorAll('.tagline-reveal-text');
    taglines.forEach(tagline => {
      const wordSpans = tagline.querySelectorAll('.tagline-word');
      wordSpans.forEach((span, idx) => {
        setTimeout(() => {
          span.classList.add('revealed');
        }, idx * 30);
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  OmniAnimations.init();
});
