/**
 * OmniFlag 3D Telemetry Canvas Suite (Three.js WebGL)
 * Modular, mathematically sound, kinetic 3D visualizers:
 * 1. attachDragOrbit (Smooth physics-damped orbit & touch inertia)
 * 2. HeroGateway3D (Executive device model with multi-arm orbits & particle stream)
 * 3. BayesianManifold3D (Track 01 dynamic parametric joint Beta probability surface)
 * 4. SentryShield3D (Track 02 sentinel shield with incident shockwaves & gyroscopes)
 * 5. NetworkTopology3D (Track 03 self-hosted cluster with active spline traffic packets)
 * 6. AstTree3D (Track 04 AST syntax branch pruning tree with collapse physics)
 * 7. TelemetryVisualizer (Cockpit full-suite mesh)
 */

function attachDragOrbit(container, targetGroup, callback) {
  if (!container || !targetGroup) return;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let vx = 0;
  let vy = 0;

  function onDown(x, y) {
    isDragging = true;
    prevX = x;
    prevY = y;
    vx = 0;
    vy = 0;
  }

  function onMove(x, y) {
    if (!isDragging) return;
    const dx = x - prevX;
    const dy = y - prevY;
    vx = dx * 0.008;
    vy = dy * 0.008;
    targetGroup.rotation.y += vx;
    targetGroup.rotation.x += vy;
    prevX = x;
    prevY = y;
    if (callback) callback();
  }

  function onUp() {
    isDragging = false;
  }

  container.addEventListener('mousedown', (e) => onDown(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', onUp);

  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) onDown(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchend', onUp);

  // Inertia damping loop
  function applyInertia() {
    if (!isDragging && (Math.abs(vx) > 0.0001 || Math.abs(vy) > 0.0001)) {
      targetGroup.rotation.y += vx;
      targetGroup.rotation.x += vy;
      vx *= 0.92;
      vy *= 0.92;
    }
    requestAnimationFrame(applyInertia);
  }
  applyInertia();
}

/**
 * 2. HeroGateway3D: Executive Device Model on Landing Page
 */
class HeroGateway3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.speedMultiplier = 1.0;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 700;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 4, 24);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Inner Glowing Core (Flagsmith Evaluation Core)
    const coreGeo = new THREE.IcosahedronGeometry(3.2, 1);
    this.coreMat = new THREE.MeshBasicMaterial({
      color: 0x06B6D4,
      wireframe: true,
      transparent: true,
      opacity: 0.75
    });
    this.core = new THREE.Mesh(coreGeo, this.coreMat);
    this.group.add(this.core);

    const solidCoreGeo = new THREE.SphereGeometry(1.6, 16, 16);
    this.solidCoreMat = new THREE.MeshBasicMaterial({
      color: 0x10B981,
      transparent: true,
      opacity: 0.6
    });
    this.solidCore = new THREE.Mesh(solidCoreGeo, this.solidCoreMat);
    this.group.add(this.solidCore);

    // 3 Concentric Multivariate Orbital Rings
    // Ring 1: Control (Silver/Slate)
    const r1Geo = new THREE.TorusGeometry(6.5, 0.08, 16, 80);
    const r1Mat = new THREE.MeshBasicMaterial({ color: 0x94A3B8, transparent: true, opacity: 0.35 });
    this.ring1 = new THREE.Mesh(r1Geo, r1Mat);
    this.ring1.rotation.x = Math.PI / 3;
    this.group.add(this.ring1);

    // Ring 2: Speculative Winner (Emerald)
    const r2Geo = new THREE.TorusGeometry(8.5, 0.12, 16, 90);
    const r2Mat = new THREE.MeshBasicMaterial({ color: 0x10B981, transparent: true, opacity: 0.65 });
    this.ring2 = new THREE.Mesh(r2Geo, r2Mat);
    this.ring2.rotation.y = Math.PI / 4;
    this.ring2.rotation.x = -Math.PI / 6;
    this.group.add(this.ring2);

    // Ring 3: Ensemble (Purple)
    const r3Geo = new THREE.TorusGeometry(10.5, 0.08, 16, 100);
    const r3Mat = new THREE.MeshBasicMaterial({ color: 0x8B5CF6, transparent: true, opacity: 0.4 });
    this.ring3 = new THREE.Mesh(r3Geo, r3Mat);
    this.ring3.rotation.z = Math.PI / 2.5;
    this.group.add(this.ring3);

    // Active Orbiting Particle Constellation (Traffic Packets)
    const particleCount = 80;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    this.particleAngles = [];
    this.particleRadii = [];
    this.particleSpeeds = [];
    this.particleRingIndices = [];

    const cSlate = new THREE.Color(0x94A3B8);
    const cEmerald = new THREE.Color(0x10B981);
    const cPurple = new THREE.Color(0x8B5CF6);

    for (let i = 0; i < particleCount; i++) {
      const ringIdx = i % 3;
      const radius = ringIdx === 0 ? 6.5 : (ringIdx === 1 ? 8.5 : 10.5);
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.2;
      const speed = (0.012 + Math.random() * 0.008) * (ringIdx === 1 ? 1.4 : 1.0);

      this.particleAngles.push(angle);
      this.particleRadii.push(radius);
      this.particleSpeeds.push(speed);
      this.particleRingIndices.push(ringIdx);

      const col = ringIdx === 1 ? cEmerald : (ringIdx === 2 ? cPurple : cSlate);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });
    this.particleSystem = new THREE.Points(particleGeo, particleMat);
    this.group.add(this.particleSystem);

    attachDragOrbit(this.container, this.group);

    // Mouse tilt interaction
    this.container.addEventListener('mousemove', (e) => {
      const rect = this.container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      this.group.rotation.x = ny * 0.25;
      this.group.rotation.y = nx * 0.35;
    });

    window.addEventListener('resize', () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.02 * this.speedMultiplier;

      // Pulse core breathing
      const pulse = 1 + 0.08 * Math.sin(time * 2.5);
      this.core.scale.set(pulse, pulse, pulse);
      this.core.rotation.y += 0.008 * this.speedMultiplier;
      this.core.rotation.z += 0.004 * this.speedMultiplier;

      this.ring1.rotation.z += 0.004 * this.speedMultiplier;
      this.ring2.rotation.z += 0.007 * this.speedMultiplier;
      this.ring3.rotation.z += 0.003 * this.speedMultiplier;

      // Update orbital particles
      const posAttr = this.particleSystem.geometry.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        this.particleAngles[i] += this.particleSpeeds[i] * this.speedMultiplier;
        const ang = this.particleAngles[i];
        const rad = this.particleRadii[i];
        const rIdx = this.particleRingIndices[i];

        let px = Math.cos(ang) * rad;
        let py = Math.sin(ang) * rad;
        let pz = Math.sin(ang * 2) * 1.2;

        if (rIdx === 0) {
          // Tilt ring 1
          const y2 = py * Math.cos(Math.PI / 3) - pz * Math.sin(Math.PI / 3);
          const z2 = py * Math.sin(Math.PI / 3) + pz * Math.cos(Math.PI / 3);
          py = y2; pz = z2;
        } else if (rIdx === 1) {
          // Tilt ring 2
          const x2 = px * Math.cos(Math.PI / 4) + pz * Math.sin(Math.PI / 4);
          const z2 = -px * Math.sin(Math.PI / 4) + pz * Math.cos(Math.PI / 4);
          px = x2; pz = z2;
        }

        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;

      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  pulseTraffic() {
    this.speedMultiplier = 3.2;
    this.coreMat.color.setHex(0x10B981);
    setTimeout(() => {
      let step = () => {
        if (this.speedMultiplier > 1.05) {
          this.speedMultiplier *= 0.94;
          requestAnimationFrame(step);
        } else {
          this.speedMultiplier = 1.0;
          this.coreMat.color.setHex(0x06B6D4);
        }
      };
      step();
    }, 1200);
  }
}

/**
 * 3. BayesianManifold3D: Track 01 Dynamic Parametric Probability Surface
 */
class BayesianManifold3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.alpha0 = 80;
    this.beta0 = 920;
    this.alpha1 = 120;
    this.beta1 = 880;
    this.isSkewed = false;
    this.skewRatio = 0.0;
    this.pulseEnergy = 0.0;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 16, 24);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Parametric Joint Beta Distribution Surface
    const size = 18;
    const segments = 40;
    this.planeGeo = new THREE.PlaneGeometry(size, size, segments, segments);
    this.planeMat = new THREE.MeshBasicMaterial({
      color: 0x10B981,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    this.surface = new THREE.Mesh(this.planeGeo, this.planeMat);
    this.surface.rotation.x = -Math.PI / 2.3;
    this.group.add(this.surface);

    // Posterior Mode Marker (Sphere)
    const markerGeo = new THREE.SphereGeometry(0.5, 16, 16);
    this.markerMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
    this.peakMarker = new THREE.Mesh(markerGeo, this.markerMat);
    this.surface.add(this.peakMarker);

    this.recalculateSurface();
    attachDragOrbit(this.container, this.group);

    window.addEventListener('resize', () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.02;
      this.group.rotation.y += 0.003;
      if (this.pulseEnergy > 0.01) {
        this.pulseEnergy *= 0.93;
        this.surface.position.y = Math.sin(time * 10) * (0.35 * this.pulseEnergy);
      } else {
        this.surface.position.y = 0;
      }
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  recalculateSurface() {
    if (!this.surface) return;
    const pos = this.surface.geometry.attributes.position;
    const modeX = (this.alpha1 - 1) / (this.alpha1 + this.beta1 - 2); // Speculative peak
    const modeY = (this.alpha0 - 1) / (this.alpha0 + this.beta0 - 2); // Control peak

    // Map mode (0.05 - 0.16) into mesh space (-9 to +9)
    const centerNormX = ((modeX - 0.05) / 0.11) * 14 - 7;
    const centerNormY = ((modeY - 0.05) / 0.11) * 14 - 7;

    let maxZ = 0;
    const totalN = (this.alpha0 + this.beta0 + this.alpha1 + this.beta1);
    // Dynamic height scale grows visibly with sample size N (representing statistical precision)
    const precisionBoost = Math.min(2.5, Math.max(0.6, (totalN / 1200)));
    const sr = (typeof this.skewRatio === 'number') ? this.skewRatio : (this.isSkewed ? 1.0 : 0.0);
    const heightScale = (5.5 * precisionBoost) * (1 - sr) + 2.8 * sr;
    const spreadFactor = (0.12 * precisionBoost) * (1 - sr) + 0.08 * sr;

    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const dx = px - centerNormX;
      const dy = py - centerNormY;
      const distSq = dx * dx + dy * dy;
      
      const skewDistort = Math.sin(px * 0.5) * (2.2 * sr);
      const z = Math.exp(-distSq * spreadFactor) * heightScale + skewDistort;
      if (z > maxZ) maxZ = z;
      pos.setZ(i, Math.max(0, z));
    }
    pos.needsUpdate = true;
    this.surface.geometry.computeVertexNormals();

    if (this.peakMarker) {
      this.peakMarker.position.set(centerNormX, centerNormY, maxZ + 0.3);
    }
  }

  updateParameters(alpha0, beta0, alpha1, beta1, skewInput = 0) {
    this.alpha0 = alpha0;
    this.beta0 = beta0;
    this.alpha1 = alpha1;
    this.beta1 = beta1;
    if (typeof skewInput === 'boolean') {
      this.skewRatio = skewInput ? 1.0 : 0.0;
      this.isSkewed = skewInput;
    } else {
      this.skewRatio = Math.max(0, Math.min(1, skewInput));
      this.isSkewed = this.skewRatio > 0.4;
    }

    // Smooth color interpolation: Emerald (0x10B981) -> Amber (0xF59E0B) -> Red (0xEF4444)
    if (this.planeMat) {
      if (this.skewRatio <= 0.5) {
        const t = this.skewRatio / 0.5;
        const r = (16 + (245 - 16) * t) / 255;
        const g = (185 + (158 - 185) * t) / 255;
        const b = (129 + (11 - 129) * t) / 255;
        this.planeMat.color.setRGB(r, g, b);
      } else {
        const t = (this.skewRatio - 0.5) / 0.5;
        const r = (245 + (239 - 245) * t) / 255;
        const g = (158 + (68 - 158) * t) / 255;
        const b = (11 + (68 - 11) * t) / 255;
        this.planeMat.color.setRGB(r, g, b);
      }
    }
    this.recalculateSurface();
  }

  pulseEvaluation() {
    this.pulseEnergy = 1.0;
    if (this.peakMarker) {
      this.peakMarker.scale.set(1.8, 1.8, 1.8);
      this.markerMat.color.setHex(0x06B6D4);
      setTimeout(() => {
        if (this.peakMarker) {
          this.peakMarker.scale.set(1.0, 1.0, 1.0);
          this.markerMat.color.setHex(0xFFFFFF);
        }
      }, 500);
    }
    this.recalculateSurface();
  }

  modulateArm(variantKey, stepFrac, armHex) {
    this.pulseEnergy = Math.sin(stepFrac * Math.PI) * 1.5;
    if (this.planeMat && armHex) {
      const tc = new THREE.Color(armHex);
      this.planeMat.color.lerp(tc, 0.45);
    }
    if (this.peakMarker) {
      const s = 1.0 + Math.sin(stepFrac * Math.PI) * 1.3;
      this.peakMarker.scale.set(s, s, s);
      if (armHex) this.markerMat.color.set(armHex);
    }
    this.recalculateSurface();
  }

  resetArmHighlight() {
    if (this.peakMarker) {
      this.peakMarker.scale.set(1.0, 1.0, 1.0);
      this.markerMat.color.setHex(0xFFFFFF);
    }
    if (this.planeMat && !this.isSkewed) {
      this.planeMat.color.setHex(0x10B981);
    }
    this.recalculateSurface();
  }

  modulatePeak(factor) {
    this.pulseEvaluation();
  }
}

/**
 * 4. SentryShield3D: Track 02 Sentinel Shield with Gyroscopic Shockwaves
 */
class SentryShield3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.isAlert = false;
    this.alarmFrac = 0.0;
    this.loadFactor = 1.0;
    this.mcpPulse = 0.0;
    this.shockwaves = [];
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 3, 23);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Central Crystalline Sensor Core
    const coreGeo = new THREE.OctahedronGeometry(3.6, 0);
    this.coreMat = new THREE.MeshBasicMaterial({ color: 0x10B981, wireframe: true });
    this.core = new THREE.Mesh(coreGeo, this.coreMat);
    this.group.add(this.core);

    // Outer Geodesic Shield
    const shieldGeo = new THREE.DodecahedronGeometry(5.8, 1);
    this.shieldMat = new THREE.MeshBasicMaterial({
      color: 0x10B981,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    this.shield = new THREE.Mesh(shieldGeo, this.shieldMat);
    this.group.add(this.shield);

    // Concentric Gyroscope Rings
    const r1Geo = new THREE.TorusGeometry(8.2, 0.12, 16, 64);
    this.r1Mat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.3 });
    this.r1 = new THREE.Mesh(r1Geo, this.r1Mat);
    this.group.add(this.r1);

    const r2Geo = new THREE.TorusGeometry(9.6, 0.1, 16, 64);
    this.r2Mat = new THREE.MeshBasicMaterial({ color: 0x06B6D4, transparent: true, opacity: 0.35 });
    this.r2 = new THREE.Mesh(r2Geo, this.r2Mat);
    this.r2.rotation.x = Math.PI / 3;
    this.group.add(this.r2);

    // Dynamic Shockwave Rings
    for (let s = 0; s < 3; s++) {
      const swGeo = new THREE.RingGeometry(6.0, 6.2, 48);
      const swMat = new THREE.MeshBasicMaterial({
        color: 0xEF4444,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide
      });
      const sw = new THREE.Mesh(swGeo, swMat);
      sw.visible = false;
      this.group.add(sw);
      this.shockwaves.push({ mesh: sw, scale: 1.0, opacity: 0 });
    }

    attachDragOrbit(this.container, this.group);

    window.addEventListener('resize', () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.015;
      const baseSpeed = 0.016 * (this.loadFactor || 1.0);
      const alertSpeed = 0.045 * (0.8 + this.alarmFrac * 0.8);
      const speed = baseSpeed * (1 - this.alarmFrac) + alertSpeed * this.alarmFrac;

      // Active 3D Group Orbiting (Ensures the model is continuously in 3D motion)
      this.group.rotation.y += 0.008 * (this.loadFactor || 1.0);
      this.group.rotation.x = Math.sin(time * 0.7) * 0.22;
      this.group.rotation.z = Math.cos(time * 0.5) * 0.12;

      // Dynamic Gyroscopic Tumbling
      this.core.rotation.y += speed * 2.2;
      this.core.rotation.x += speed * 1.5;
      this.shield.rotation.y -= speed * 1.4;
      this.shield.rotation.z += speed * 0.8;
      this.r1.rotation.x += speed * 2.0;
      this.r1.rotation.y += speed * 1.4;
      this.r2.rotation.y += speed * 1.8;
      this.r2.rotation.z += speed * 1.2;

      if (this.mcpPulse > 0.02) {
        this.mcpPulse *= 0.93;
      } else {
        this.mcpPulse = 0;
      }

      if (this.isAlert || this.alarmFrac > 0.05) {
        const pulse = 1 + Math.sin(time * (10 + this.alarmFrac * 12)) * (0.2 * this.alarmFrac) + (this.mcpPulse * 0.4);
        this.core.scale.set(pulse, pulse, pulse);

        // Animate expanding shockwave rings
        this.shockwaves.forEach((sw) => {
          sw.mesh.visible = true;
          sw.scale += 0.035 * (0.6 + this.alarmFrac * 0.6);
          sw.mesh.scale.set(sw.scale, sw.scale, sw.scale);
          sw.mesh.material.opacity = Math.max(0, (0.85 - (sw.scale - 1) * 0.45) * this.alarmFrac);
          if (sw.scale > 2.8) {
            sw.scale = 1.0;
          }
        });
      } else {
        const pulse = 1 + Math.sin(time * 3 * (this.loadFactor || 1.0)) * 0.06 + (this.mcpPulse * 0.4);
        this.core.scale.set(pulse, pulse, pulse);
        this.shockwaves.forEach((sw) => {
          sw.mesh.visible = false;
        });
      }

      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  setLoad(load) {
    this.loadFactor = Math.max(0.3, Math.min(3.5, load / 2500));
  }

  setGradualAlarm(frac) {
    this.alarmFrac = Math.max(0, Math.min(1, frac));
    this.isAlert = this.alarmFrac > 0.05;

    // Smooth color interpolation: Emerald (0x10B981) -> Amber (0xF59E0B) -> Red (0xEF4444)
    let r, g, b;
    if (this.alarmFrac <= 0.5) {
      const t = this.alarmFrac / 0.5;
      r = (16 + (245 - 16) * t) / 255;
      g = (185 + (158 - 185) * t) / 255;
      b = (129 + (11 - 129) * t) / 255;
    } else {
      const t = (this.alarmFrac - 0.5) / 0.5;
      r = (245 + (239 - 245) * t) / 255;
      g = (158 + (68 - 158) * t) / 255;
      b = (11 + (68 - 11) * t) / 255;
    }

    if (this.coreMat) this.coreMat.color.setRGB(r, g, b);
    if (this.shieldMat) this.shieldMat.color.setRGB(r, g, b);
    if (this.r1Mat) {
      if (this.alarmFrac > 0.1) this.r1Mat.color.setRGB(r, g, b);
      else this.r1Mat.color.setHex(0xFFFFFF);
    }
    if (this.r2Mat) {
      if (this.alarmFrac > 0.1) this.r2Mat.color.setRGB(r, g, b);
      else this.r2Mat.color.setHex(0x06B6D4);
    }
  }

  setAlarmState(alarm) {
    this.setGradualAlarm(alarm ? 1.0 : 0.0);
  }

  pulseMcpQuery() {
    this.pulseTier(0x06B6D4);
  }

  pulseTier(tierColorHex) {
    this.mcpPulse = 1.4;
    if (tierColorHex && !this.isAlert) {
      const c = new THREE.Color(tierColorHex);
      if (this.coreMat) this.coreMat.color.copy(c);
      if (this.shieldMat) this.shieldMat.color.copy(c);
      if (this.r2Mat) this.r2Mat.color.copy(c);
      setTimeout(() => {
        if (!this.isAlert) {
          if (this.coreMat) this.coreMat.color.setHex(0x10B981);
          if (this.shieldMat) this.shieldMat.color.setHex(0x10B981);
          if (this.r2Mat) this.r2Mat.color.setHex(0x06B6D4);
        }
      }, 900);
    }
  }
}

/**
 * 5. NetworkTopology3D: Track 03 Self-Hosted Flagsmith Cluster
 */
class NetworkTopology3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.set(0, 3, 24);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Central Flagsmith API Engine Node
    const coreGeo = new THREE.OctahedronGeometry(3.6, 0);
    this.coreMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, wireframe: true });
    this.core = new THREE.Mesh(coreGeo, this.coreMat);
    this.group.add(this.core);

    // 3 Variant Arm Nodes
    const armColors = [0x94A3B8, 0x10B981, 0x8B5CF6];
    this.armNodes = [];
    this.dataPackets = [];

    const angles = [Math.PI / 2, (7 * Math.PI) / 6, (11 * Math.PI) / 6];
    const radius = 9.5;

    angles.forEach((ang, idx) => {
      const nodeGeo = new THREE.IcosahedronGeometry(2.0, 0);
      const nodeMat = new THREE.MeshBasicMaterial({ color: armColors[idx], wireframe: true });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(Math.cos(ang) * radius, Math.sin(ang) * radius, 0);
      this.group.add(node);
      this.armNodes.push(node);

      // Connecting Spline Edge
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(node.position.x * 0.5, node.position.y * 0.5, 2.0),
        new THREE.Vector3(node.position.x, node.position.y, 0)
      ]);
      const lineMat = new THREE.LineBasicMaterial({ color: armColors[idx], transparent: true, opacity: 0.35 });
      const line = new THREE.Line(lineGeo, lineMat);
      this.group.add(line);

      // Traveling Data Packets along each edge
      for (let p = 0; p < 4; p++) {
        const pGeo = new THREE.SphereGeometry(0.35, 8, 8);
        const pMat = new THREE.MeshBasicMaterial({ color: armColors[idx] });
        const packet = new THREE.Mesh(pGeo, pMat);
        this.group.add(packet);
        this.dataPackets.push({
          mesh: packet,
          targetNode: node,
          progress: (p / 4),
          speed: 0.012 + (idx === 1 ? 0.008 : 0)
        });
      }
    });

    attachDragOrbit(this.container, this.group);

    window.addEventListener('resize', () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    this.probePulse = 0.0;
    let time = 0;

    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.015;

      // Active 3D Compound Orbiting
      this.group.rotation.y += 0.006;
      this.group.rotation.x = Math.sin(time * 0.6) * 0.22;
      this.group.rotation.z += 0.003;

      // Core spinning
      this.core.rotation.y += 0.015;
      this.core.rotation.x += 0.008;

      // Arm nodes local tumbling
      if (this.armNodes.length >= 3) {
        this.armNodes[0].rotation.y += 0.012;
        this.armNodes[1].rotation.x += 0.015;
        this.armNodes[2].rotation.z += 0.014;
      }

      if (this.probePulse > 0.02) {
        this.probePulse *= 0.92;
        const s = 1.0 + this.probePulse * 0.45;
        this.core.scale.set(s, s, s);
      } else {
        this.probePulse = 0;
        this.core.scale.set(1, 1, 1);
      }

      // Animate flowing data packets along each spline
      this.dataPackets.forEach((pkt) => {
        pkt.progress += pkt.speed;
        if (pkt.progress > 1) pkt.progress = 0;
        const tx = pkt.targetNode.position.x;
        const ty = pkt.targetNode.position.y;
        pkt.mesh.position.set(
          tx * pkt.progress,
          ty * pkt.progress,
          Math.sin(pkt.progress * Math.PI) * 2.2
        );
      });

      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  updateTrafficSplit(ctrl, spec, ens) {
    if (this.armNodes.length < 3) return;
    this.armNodes[0].scale.setScalar(0.6 + (ctrl / 100) * 2.2);
    this.armNodes[1].scale.setScalar(0.6 + (spec / 100) * 2.2);
    this.armNodes[2].scale.setScalar(0.6 + (ens / 100) * 2.2);

    // Dynamically adjust packet speeds along each branch according to weight!
    if (this.dataPackets.length >= 12) {
      for (let i = 0; i < 4; i++) {
        this.dataPackets[i].speed = 0.006 + (ctrl / 100) * 0.038;
      }
      for (let i = 4; i < 8; i++) {
        this.dataPackets[i].speed = 0.006 + (spec / 100) * 0.038;
      }
      for (let i = 8; i < 12; i++) {
        this.dataPackets[i].speed = 0.006 + (ens / 100) * 0.038;
      }
    }
  }

  pulseProbe(colorHex) {
    this.probePulse = 1.2;
    if (colorHex && this.coreMat) {
      const c = new THREE.Color(colorHex);
      this.coreMat.color.copy(c);
      setTimeout(() => {
        if (this.coreMat) this.coreMat.color.setHex(0xFFFFFF);
      }, 800);
    }
  }
}

/**
 * 6. AstTree3D: Track 04 Syntax Tree Pruner with Detach Collapse
 */
class AstTree3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.isPruned = false;
    this.pulseEnergy = 0;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.set(0, 1.5, 20);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Root AST Node: FunctionDef (Dual layer: inner solid + outer wireframe)
    const rootGeo = new THREE.BoxGeometry(4.2, 1.6, 1.6);
    const rootWireMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, wireframe: true });
    const rootSolidMat = new THREE.MeshBasicMaterial({ color: 0x1E293B, transparent: true, opacity: 0.85 });
    this.root = new THREE.Mesh(rootGeo, rootWireMat);
    this.rootInner = new THREE.Mesh(rootGeo, rootSolidMat);
    this.root.add(this.rootInner);
    this.root.position.set(0, 5.5, 0);
    this.group.add(this.root);

    // Root indicator
    const sphereGeo = new THREE.SphereGeometry(0.5, 16, 16);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x38BDF8 });
    this.rootSphere = new THREE.Mesh(sphereGeo, sphereMat);
    this.rootSphere.position.set(0, 0, 0);
    this.root.add(this.rootSphere);

    // Active Code Branch (Emerald)
    const activeGeo = new THREE.BoxGeometry(3.6, 1.4, 1.4);
    this.activeMat = new THREE.MeshBasicMaterial({ color: 0x10B981, wireframe: true });
    this.activeInnerMat = new THREE.MeshBasicMaterial({ color: 0x064E3B, transparent: true, opacity: 0.85 });
    this.activeBranch = new THREE.Mesh(activeGeo, this.activeMat);
    this.activeInner = new THREE.Mesh(activeGeo, this.activeInnerMat);
    this.activeBranch.add(this.activeInner);
    this.activeBranch.position.set(-6, -0.5, 0);
    this.group.add(this.activeBranch);

    // Active Sub-Node: Return(vault_process)
    const childGeo = new THREE.BoxGeometry(2.4, 1.0, 1.0);
    this.activeChildMat = new THREE.MeshBasicMaterial({ color: 0x34D399, wireframe: true });
    this.activeChild = new THREE.Mesh(childGeo, this.activeChildMat);
    this.activeChild.position.set(-6, -5.0, 0);
    this.group.add(this.activeChild);

    // Active Child Connecting Line
    const activeChildLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-6, -0.5, 0),
      new THREE.Vector3(-6, -5.0, 0)
    ]);
    this.activeChildLine = new THREE.Line(activeChildLineGeo, new THREE.LineBasicMaterial({ color: 0x10B981, transparent: true, opacity: 0.6 }));
    this.group.add(this.activeChildLine);

    // Stale Dormant Branch (Crimson)
    const staleGeo = new THREE.BoxGeometry(3.6, 1.4, 1.4);
    this.staleMat = new THREE.MeshBasicMaterial({ color: 0xEF4444, wireframe: true });
    this.staleInnerMat = new THREE.MeshBasicMaterial({ color: 0x450A0A, transparent: true, opacity: 0.85 });
    this.staleBranch = new THREE.Mesh(staleGeo, this.staleMat);
    this.staleInner = new THREE.Mesh(staleGeo, this.staleInnerMat);
    this.staleBranch.add(this.staleInner);
    this.staleBranch.position.set(6, -0.5, 0);
    this.group.add(this.staleBranch);

    // Stale Sub-Node: Return(legacy_token)
    this.staleChildMat = new THREE.MeshBasicMaterial({ color: 0xF87171, wireframe: true });
    this.staleChild = new THREE.Mesh(childGeo, this.staleChildMat);
    this.staleChild.position.set(6, -5.0, 0);
    this.group.add(this.staleChild);

    // Stale Child Connecting Line
    const staleChildLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(6, -0.5, 0),
      new THREE.Vector3(6, -5.0, 0)
    ]);
    this.staleChildLineMat = new THREE.LineBasicMaterial({ color: 0xEF4444, transparent: true, opacity: 0.6 });
    this.staleChildLine = new THREE.Line(staleChildLineGeo, this.staleChildLineMat);
    this.group.add(this.staleChildLine);

    // Connecting Branch Lines (Root to Branches)
    const leftLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 5.5, 0),
      new THREE.Vector3(-6, -0.5, 0)
    ]);
    this.leftLineMat = new THREE.LineBasicMaterial({ color: 0x10B981, transparent: true, opacity: 0.8 });
    this.leftLine = new THREE.Line(leftLineGeo, this.leftLineMat);
    this.group.add(this.leftLine);

    const rightLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 5.5, 0),
      new THREE.Vector3(6, -0.5, 0)
    ]);
    this.rightLineMat = new THREE.LineBasicMaterial({ color: 0xEF4444, transparent: true, opacity: 0.8 });
    this.rightLine = new THREE.Line(rightLineGeo, this.rightLineMat);
    this.group.add(this.rightLine);

    // Streaming Data Packets
    const packetGeo = new THREE.SphereGeometry(0.22, 8, 8);
    this.activePackets = [];
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Mesh(packetGeo, new THREE.MeshBasicMaterial({ color: 0x34D399 }));
      this.group.add(p);
      this.activePackets.push({ mesh: p, progress: i * 0.25 });
    }

    attachDragOrbit(this.container, this.group);

    window.addEventListener('resize', () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.02;

      // Gentle continuous ambient oscillation & compound rotation
      this.group.rotation.y += 0.005;
      this.group.rotation.x = Math.sin(time * 0.4) * 0.04;

      // Pulse decay & energy reaction
      if (this.pulseEnergy > 0.01) {
        this.pulseEnergy *= 0.94;
        const s = 1.0 + Math.sin(time * 15) * 0.12 * this.pulseEnergy;
        this.root.scale.set(s, s, s);
      } else {
        this.root.scale.set(1, 1, 1);
      }

      // Stream packets along active line
      const leftTargetX = this.activeBranch.position.x;
      this.activePackets.forEach(pkt => {
        pkt.progress = (pkt.progress + 0.012) % 1.0;
        const prog = pkt.progress;
        pkt.mesh.position.x = (1 - prog) * 0 + prog * leftTargetX;
        pkt.mesh.position.y = (1 - prog) * 5.5 + prog * (-0.5);
        pkt.mesh.position.z = 0;
      });

      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  pulseProbe(colorHex) {
    this.pulseEnergy = 1.0;
    if (this.rootSphere && colorHex) {
      this.rootSphere.material.color.setHex(colorHex);
    }
  }

  reset() {
    this.isPruned = false;
    this.activeBranch.position.set(-6, -0.5, 0);
    this.activeChild.position.set(-6, -5.0, 0);
    this.activeChildLine.geometry.setFromPoints([
      new THREE.Vector3(-6, -0.5, 0),
      new THREE.Vector3(-6, -5.0, 0)
    ]);
    this.leftLine.geometry.setFromPoints([
      new THREE.Vector3(0, 5.5, 0),
      new THREE.Vector3(-6, -0.5, 0)
    ]);

    this.staleBranch.visible = true;
    this.staleBranch.position.set(6, -0.5, 0);
    this.staleBranch.rotation.set(0, 0, 0);
    this.staleMat.opacity = 1.0;
    this.staleMat.transparent = false;
    this.staleInnerMat.opacity = 0.85;

    this.staleChild.visible = true;
    this.staleChild.position.set(6, -5.0, 0);
    this.staleChild.rotation.set(0, 0, 0);

    this.rightLine.visible = true;
    this.rightLineMat.opacity = 0.8;
    this.staleChildLine.visible = true;
    this.staleChildLineMat.opacity = 0.6;
  }

  pruneStaleBranch(onComplete) {
    if (this.isPruned) return;
    this.isPruned = true;

    this.staleMat.transparent = true;
    this.staleChildMat.transparent = true;

    let vy = 0.05;
    let opacity = 1.0;
    const collapse = () => {
      vy += 0.05;
      this.staleBranch.position.y -= vy;
      this.staleBranch.position.x += 0.12;
      this.staleBranch.rotation.z += 0.1;

      this.staleChild.position.y -= vy * 1.2;
      this.staleChild.position.x += 0.15;
      this.staleChild.rotation.z += 0.14;

      opacity -= 0.04;
      this.staleMat.opacity = Math.max(0, opacity);
      this.staleInnerMat.opacity = Math.max(0, opacity * 0.85);
      this.staleChildMat.opacity = Math.max(0, opacity);
      this.rightLineMat.opacity = Math.max(0, opacity);
      this.staleChildLineMat.opacity = Math.max(0, opacity);

      // Re-center active branch smoothly to center (x = 0)
      this.activeBranch.position.x += (0 - this.activeBranch.position.x) * 0.08;
      this.activeChild.position.x += (0 - this.activeChild.position.x) * 0.08;

      this.leftLine.geometry.setFromPoints([
        new THREE.Vector3(0, 5.5, 0),
        new THREE.Vector3(this.activeBranch.position.x, -0.5, 0)
      ]);
      this.activeChildLine.geometry.setFromPoints([
        new THREE.Vector3(this.activeBranch.position.x, -0.5, 0),
        new THREE.Vector3(this.activeChild.position.x, -5.0, 0)
      ]);

      if (opacity > 0) {
        requestAnimationFrame(collapse);
      } else {
        this.staleBranch.visible = false;
        this.staleChild.visible = false;
        this.rightLine.visible = false;
        this.staleChildLine.visible = false;
        if (onComplete) onComplete();
      }
    };
    collapse();
  }
}

/**
 * 7. TelemetryVisualizer: Cockpit Full Suite Mesh
 */
class TelemetryVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.isEmergencyMode = false;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 340;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.set(0, 3, 23);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.meshGroup = new THREE.Group();
    this.scene.add(this.meshGroup);

    const outerGeo = new THREE.IcosahedronGeometry(7, 1);
    this.outerMat = new THREE.MeshBasicMaterial({
      color: 0x06B6D4,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    this.outerMesh = new THREE.Mesh(outerGeo, this.outerMat);
    this.meshGroup.add(this.outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(3.8, 0);
    this.innerMat = new THREE.MeshBasicMaterial({
      color: 0x10B981,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });
    this.innerMesh = new THREE.Mesh(innerGeo, this.innerMat);
    this.meshGroup.add(this.innerMesh);

    attachDragOrbit(this.container, this.meshGroup);

    window.addEventListener('resize', () => {
      if (!this.container || !this.renderer || !this.camera) return;
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });

    const animate = () => {
      requestAnimationFrame(animate);
      this.meshGroup.rotation.y += this.isEmergencyMode ? 0.025 : 0.004;
      this.meshGroup.rotation.x += 0.002;
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  setEmergencyMode(isEmergency) {
    this.isEmergencyMode = isEmergency;
    if (this.innerMesh) {
      this.innerMesh.material.color.setHex(isEmergency ? 0xEF4444 : 0x10B981);
    }
  }
}
