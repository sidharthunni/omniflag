---
name: awwwards-antigravity-design
description: Master design system and engineering methodology combining the AntiGravity Pro-Level Blueprint, the 6 Website Animation Primitives (Shakir Cheppali catalog), and the Awwwards Jury Standards (SOTD/Developer Award). Use to design, build, or audit world-class web applications, landing pages, and interactive SaaS frontends with zero emojis, 3D WebGL motion, 60fps performance, and venture-backed visual polish.
---

# AntiGravity x Awwwards Master Design System & Web Blueprint

A universal, battle-tested design framework and front-end engineering standard that fuses:
1. **The AntiGravity Pro-Level Blueprint**: High-density cyber-slate aesthetics, executive telemetry, zero emojis, crisp Lucide SVG vector paths, and collaborative founder attribution.
2. **The 6 Website Animation Primitives** (from Shakir Cheppali's motion catalog): Branded Intro Loader, 3D Drag & Orbit Motion, Card Stack Fan Reveal, Pixel Grid Entrance Reveal, Magnetic Button Micro-Interactions, and Multi-Layer Depth Parallax.
3. **The Awwwards Jury Standards** (Site of the Day / Developer Award): 40% Design, 30% Usability, 20% Creativity, 10% Content. One signature hero moment, gyroscopic 3D card tilt with dynamic specular glare, ambient cursor light-field, and strict 60fps performance budgets.

---

## 1. Core Philosophies & Non-Negotiables

### The Awwwards Scoring Reality
Awwwards is an objective scoring system evaluated by working designers and engineers:

| Criterion | Weight | What It Actually Measures |
| :--- | :--- | :--- |
| **Design** | **40%** | Visual hierarchy, typography scales, color intent, rhythm, detail consistency across every viewport. |
| **Usability** | **30%** | Navigation clarity, speed, accessibility (WCAG AA), Core Web Vitals, sustained 60fps. |
| **Creativity** | **20%** | One unforgettable signature interaction; original engineering implementation. |
| **Content** | **10%** | Real product copy, real data metrics, zero placeholder text, zero generic template smell. |

> [!IMPORTANT]
> **Usability kills bloated sites.** A visually stunning site that takes 4 seconds to load or stutters on mobile will score below 6.0. Usability is an active architectural constraint, not a QA afterthought.

### Hard Rules for Every Build
1. **Strictly Zero Emojis**: Complete ban on emojis (`🚀`, `🔥`, `✨`, `💡`, `🎉`) across all user interfaces, code comments, markdown docs, and commit messages. Replace 100% of icons with crisp **Lucide SVG vector paths** (`stroke-width="2"`, `fill="none"`).
2. **One Signature Moment, Not Twenty Scatter-Brained Effects**: Every award-winning website has *one* hero interaction people describe out loud (e.g. an interactive 3D Kinetic Feature Switch with click state mutations and shockwaves). All other animations must remain quiet, subtle, and supportive.
3. **Sustained 60fps Performance Budget**:
   - Largest Contentful Paint (LCP) < 1.5s
   - Cumulative Layout Shift (CLS) < 0.05
   - Interaction to Next Paint (INP) < 100ms
   - Total initial page weight < 2.0MB
4. **`prefers-reduced-motion` Compliance**: Every transform or WebGL animation must respect the user's OS accessibility settings with clean static fallbacks.
5. **Collaborative Co-Founder Attribution**: Attribution in footers and documentation must list team members equally as **Co-Founders** with zero artificial hierarchy.

---

## 2. Design Tokens & Visual Hierarchy

### The Cyber-Slate Color Palette
```css
:root {
  /* Surfaces */
  --bg-deep: #080C14;               /* Primary canvas (Obsidian) */
  --bg-surface: #0E1422;            /* Elevation 1 (Cards, panels) */
  --bg-surface-elevated: #151D30;   /* Elevation 2 (Hover states, modals) */
  --bg-glass: rgba(14, 20, 34, 0.75);/* Frosted glassmorphism backdrop */
  
  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-highlight: rgba(255, 255, 255, 0.16);
  --border-focus: rgba(6, 182, 212, 0.45);

  /* Typography */
  --text-primary: #F8FAFC;          /* High contrast headings */
  --text-secondary: #94A3B8;        /* Body text & descriptors */
  --text-muted: #64748B;            /* Captions, labels, timestamps */

  /* Accents & Signals */
  --color-cyan: #06B6D4;            /* Primary action, telemetry streams */
  --color-cyan-glow: rgba(6, 182, 212, 0.22);
  --color-emerald: #10B981;         /* Positive state, winner, verified */
  --color-emerald-glow: rgba(16, 185, 129, 0.20);
  --color-amber: #F59E0B;           /* Warning, human approval gate */
  --color-ruby: #EF4444;            /* Critical incident, error spike */
  --color-purple: #8B5CF6;          /* Challenger variant, secondary */

  /* Radii */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Typography Stacks */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}
```

---

## 3. The 6 Website Animation Primitives

### Primitive 1: Smooth Branded Intro Loader
A preloader overlay displaying a pulsing brand emblem and percentage counter (0% &rarr; 100%) that dissolves smoothly via cubic-bezier exit easing once page assets are ready.

```html
<div id="preloader" class="preloader-overlay">
  <div class="preloader-content">
    <div class="preloader-logo-ring">
      <div class="preloader-logo" data-icon="activity"></div>
    </div>
    <div class="preloader-text">
      <h2>BrandName</h2>
      <p>Initializing System Engine...</p>
    </div>
    <div class="preloader-bar-bg">
      <div id="preloaderBar" class="preloader-bar-fill"></div>
    </div>
    <div id="preloaderCounter" class="preloader-counter">0%</div>
  </div>
</div>
```

```javascript
// Preloader Execution
let progress = 0;
const interval = setInterval(() => {
  progress += Math.floor(Math.random() * 18) + 12;
  if (progress >= 100) {
    progress = 100;
    clearInterval(interval);
    document.getElementById('preloaderCounter').textContent = '100%';
    setTimeout(() => {
      const p = document.getElementById('preloader');
      p.classList.add('fade-out');
      setTimeout(() => { p.style.display = 'none'; }, 600);
    }, 200);
  } else {
    document.getElementById('preloaderCounter').textContent = `${progress}%`;
  }
}, 40);
```

---

### Primitive 2: 3D Motion (Scroll & Drag Orbit via Three.js)
A hardware-accelerated WebGL scene allowing full 360-degree click-and-drag angular momentum rotation and mouse-wheel zoom.

```javascript
// Drag and Orbit Pointer Listeners
container.addEventListener('pointerdown', (e) => {
  isDragging = true;
  prevX = e.clientX;
  prevY = e.clientY;
  container.style.cursor = 'grabbing';
});

window.addEventListener('pointerup', () => {
  isDragging = false;
  container.style.cursor = 'grab';
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - prevX;
  const deltaY = e.clientY - prevY;
  angularVelY = deltaX * 0.005;
  angularVelX = deltaY * 0.005;
  meshGroup.rotation.y += angularVelY;
  meshGroup.rotation.x += angularVelX;
  prevX = e.clientX;
  prevY = e.clientY;
});

// Render Loop with Velocity Decay
function animate() {
  requestAnimationFrame(animate);
  if (!isDragging) {
    meshGroup.rotation.y += baseSpeed + angularVelY;
    meshGroup.rotation.x += angularVelX;
    angularVelX *= 0.94; // Momentum friction
    angularVelY *= 0.94;
  }
  renderer.render(scene, camera);
}
```

---

### Primitive 3: Card Stack Fan Reveal on Hover
Cards stacked together in 3D perspective that fan out smoothly across horizontal and rotational offsets when hovered.

```css
.card-stack-container {
  position: relative;
  height: 280px;
  perspective: 1200px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stack-card {
  position: absolute;
  width: 250px;
  height: 230px;
  transition: transform 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.45s ease;
  transform-origin: center bottom;
}
```

```javascript
// Fan out on mouseenter
const offsets = [
  { x: -140, r: -7, y: 10 },
  { x: -45, r: -2.5, y: -5 },
  { x: 50, r: 3, y: -5 },
  { x: 145, r: 8, y: 10 }
];
cards.forEach((card, idx) => {
  const o = offsets[idx];
  card.style.transform = `translateX(${o.x}px) translateY(${o.y}px) rotate(${o.r}deg)`;
});
```

---

### Primitive 4: Pixel Grid Entrance Reveal
An HTML5 Canvas pixel decoder that renders a dense grid of geometric pixel blocks over headlines or imagery, dissolving block-by-block with glowing border artifacts.

```javascript
function animatePixelDecode(canvas) {
  const ctx = canvas.getContext('2d');
  const blockSize = 14;
  // Initialize blocks with randomized reveal delays
  // In render loop: decrement block.alpha until 0, then remove canvas.
}
```

---

### Primitive 5: Magnetic Button Micro-Interactions
Interactive CTA buttons with physics spring attraction toward cursor coordinates within hover range.

```javascript
btn.addEventListener('mousemove', (e) => {
  const rect = btn.getBoundingClientRect();
  const deltaX = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
  const deltaY = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
  btn.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
});
btn.addEventListener('mouseleave', () => {
  btn.style.transform = 'translate(0px, 0px)';
});
```

---

### Primitive 6: Multi-Layer Depth Parallax
Coordinated differential velocity mapping across background, midground, and foreground elements.

```javascript
window.addEventListener('mousemove', (e) => {
  const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  document.querySelectorAll('[data-parallax]').forEach(el => {
    const factor = parseFloat(el.getAttribute('data-parallax')) || 10;
    el.style.transform = `translate3d(${mouseX * factor}px, ${mouseY * factor}px, 0)`;
  });
});
```

---

## 4. The Awwwards Gyroscopic Card Tilt & Specular Shine

To achieve genuine Awwwards-standard tactile depth, cards must respond to 3D cursor position and cast dynamic specular reflections:

```css
.card-specular-shine {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  z-index: 10;
  mix-blend-mode: overlay;
  transition: opacity 0.2s ease;
}
```

```javascript
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const tiltX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
  const tiltY = ((x - rect.width / 2) / (rect.width / 2)) * 7;

  card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
  shine.style.opacity = '1';
  shine.style.background = `radial-gradient(circle 180px at ${x}px ${y}px, rgba(6, 182, 212, 0.18), transparent 80%)`;
});
```

---

## 5. Enterprise Page Architecture Standard

Every full-stack web application or landing page built under this system must adhere to this section hierarchy:

1. **Top Navigation Bar**: Glassmorphic pill (`backdrop-filter: blur(16px)`), brand mark, zero-reload view switcher (`nav-tab`), status pills with pulsing indicators, and a magnetic primary CTA.
2. **Executive Hero**: High-contrast typography scale, pixel decode canvas, value proposition subtext, and the **Signature 3D Interactive Moment**.
3. **Quantifiable ROI / Problem Matrix**: 3-column card grid demonstrating customer business metrics (e.g., latency drop, token savings, cost avoidance).
4. **Interactive Sandbox / Live Cockpit**: Hands-on playground where users and judges can test real inputs, drag traffic sliders, or trigger live actions.
5. **Telemetry & Real-Time Console**: High-density metrics, SVG statistical distribution charts, and a streaming CLI terminal (`STDOUT / JSON-RPC`).
6. **Co-Founders & Open-Source Footer**: Equal attribution to all team members as Co-Founders, repository links, license, and community channels.

---

## 6. How to Apply This Skill in Antigravity

To instruct Antigravity to build or redesign any project using this standard:
- **Reference**: Tell Antigravity: *"Apply the `awwwards-antigravity-design` blueprint to this project."*
- **Automatic Discovery**: Placing this file in `.agents/skills/awwwards-antigravity-design/SKILL.md` ensures Antigravity recognizes it automatically on every interaction.
