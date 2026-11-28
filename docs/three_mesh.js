/**
 * OmniFlag 3D Telemetry Canvas Suite (Three.js WebGL)
 * Modular kinetic 3D visualizers for all dedicated track pages:
 * 1. TelemetryVisualizer (Cockpit full-suite mesh)
 * 2. HeroGateway3D (Executive device model box on index.html)
 * 3. BayesianManifold3D (Track 01 dynamic parametric probability surface)
 * 4. SentryShield3D (Track 02 sentinel shield with incident shockwaves)
 * 5. NetworkTopology3D (Track 03 self-hosted particle traffic cluster)
 * 6. AstTree3D (Track 04 AST syntax branch pruning tree)
 */

// Helper to attach drag-orbit to any container
function attachDragOrbit(container, targetGroup, callback) {
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging || !targetGroup) return;
    const deltaX = e.clientX - prevX;
    const deltaY = e.clientY - prevY;
    targetGroup.rotation.y += deltaX * 0.008;
    targetGroup.rotation.x += deltaY * 0.008;
    prevX = e.clientX;
    prevY = e.clientY;
    if (callback) callback();
  });
}

/**
 * 1. TelemetryVisualizer: Unified Cockpit Mesh
 */
class TelemetryVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.meshGroup = null;
    this.particles = null;
    this.isEmergencyMode = false;

    this.init();
  }

  init() {
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 340;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.z = 24;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.meshGroup = new THREE.Group();
    this.scene.add(this.meshGroup);

    // Central Wireframe Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(6.5, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    this.coreMesh = new THREE.Mesh(sphereGeo, sphereMat);
    this.meshGroup.add(this.coreMesh);

    // Inner Core Sphere
    const innerGeo = new THREE.SphereGeometry(3.5, 16, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    this.innerMesh = new THREE.Mesh(innerGeo, innerMat);
    this.meshGroup.add(this.innerMesh);

    // Particle Swarm
    const partCount = 180;
    const partGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(partCount * 3);
    for (let i = 0; i < partCount * 3; i += 3) {
      const r = 8 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);
    }
    partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.35,
      transparent: true,
      opacity: 0.7
    });
    this.particles = new THREE.Points(partGeo, partMat);
    this.meshGroup.add(this.particles);

    attachDragOrbit(this.container, this.meshGroup);
    window.addEventListener('resize', () => this.onResize());
    this.animate();
  }

  setEmergencyMode(isEmergency) {
    this.isEmergencyMode = isEmergency;
    if (this.innerMesh) {
      this.innerMesh.material.color.setHex(isEmergency ? 0xef4444 : 0x10b981);
    }
  }

  onResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    if (this.meshGroup) {
      this.meshGroup.rotation.y += this.isEmergencyMode ? 0.025 : 0.003;
      this.meshGroup.rotation.x += 0.001;
    }
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

/**
 * 2. HeroGateway3D: Interactive Device Box on Landing Page
 */
class HeroGateway3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 700;
    const height = this.container.clientHeight || 280;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.z = 20;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Sleek Monochromatic Torus Knot / Gateway Ring
    const torusGeo = new THREE.TorusKnotGeometry(4.8, 1.2, 100, 16);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    this.torus = new THREE.Mesh(torusGeo, torusMat);
    this.group.add(this.torus);

    // Surrounding Satellite Rings
    const ringGeo = new THREE.RingGeometry(7.2, 7.3, 48);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.15 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    this.group.add(ring);

    attachDragOrbit(this.container, this.group);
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
      this.group.rotation.y += 0.005;
      this.group.rotation.x += 0.002;
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }
}

/**
 * 3. BayesianManifold3D: Track 01 Probability Surface
 */
class BayesianManifold3D {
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
    this.camera.position.set(0, 12, 22);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Parametric Gaussian/Beta Surface Wireframe
    const planeGeo = new THREE.PlaneGeometry(16, 16, 32, 32);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const z = Math.exp(-dist * 0.18) * 5.5 * Math.cos(dist * 0.4);
      pos.setZ(i, z);
    }
    planeGeo.computeVertexNormals();

    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    this.surface = new THREE.Mesh(planeGeo, planeMat);
    this.surface.rotation.x = -Math.PI / 2.5;
    this.group.add(this.surface);

    attachDragOrbit(this.container, this.group);

    const animate = () => {
      requestAnimationFrame(animate);
      this.group.rotation.y += 0.004;
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  modulatePeak(factor) {
    if (!this.surface) return;
    const pos = this.surface.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const z = Math.exp(-dist * 0.18) * (5.5 * factor) * Math.cos(dist * 0.4);
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  }
}

/**
 * 4. SentryShield3D: Track 02 Sentinel Shield with Shockwaves
 */
class SentryShield3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.isAlert = false;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    this.camera.position.z = 22;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Sentinel Shield Polyhedron
    const shieldGeo = new THREE.DodecahedronGeometry(5.5, 1);
    this.shieldMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.5
    });
    this.shield = new THREE.Mesh(shieldGeo, this.shieldMat);
    this.group.add(this.shield);

    // Floating Sentinel Ring
    const ringGeo = new THREE.TorusGeometry(8.5, 0.15, 16, 64);
    this.ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 });
    this.ring = new THREE.Mesh(ringGeo, this.ringMat);
    this.group.add(this.ring);

    attachDragOrbit(this.container, this.group);

    const animate = () => {
      requestAnimationFrame(animate);
      const speed = this.isAlert ? 0.03 : 0.005;
      this.group.rotation.y += speed;
      this.group.rotation.x += speed * 0.5;
      if (this.isAlert) {
        const scale = 1 + Math.sin(Date.now() * 0.01) * 0.12;
        this.shield.scale.set(scale, scale, scale);
      } else {
        this.shield.scale.set(1, 1, 1);
      }
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  setAlarmState(alarm) {
    this.isAlert = alarm;
    if (this.shieldMat && this.ringMat) {
      this.shieldMat.color.setHex(alarm ? 0xef4444 : 0x10b981);
      this.ringMat.color.setHex(alarm ? 0xef4444 : 0xffffff);
    }
  }
}

/**
 * 5. NetworkTopology3D: Track 03 Flagsmith Cluster Mesh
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
    this.camera.position.z = 24;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Central Flagsmith Node
    const coreGeo = new THREE.OctahedronGeometry(4, 0);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.6 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    this.group.add(core);

    // 3 Multivariate Branch Nodes (Control, Speculative, Ensemble)
    const angles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
    this.nodes = [];
    angles.forEach((angle, i) => {
      const nodeGeo = new THREE.IcosahedronGeometry(2, 0);
      const color = i === 1 ? 0x10b981 : (i === 2 ? 0x8b5cf6 : 0x71717a);
      const nodeMat = new THREE.MeshBasicMaterial({ color: color, wireframe: true });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.x = Math.cos(angle) * 9;
      node.position.y = Math.sin(angle) * 9;
      this.group.add(node);
      this.nodes.push(node);

      // Connecting Line to Core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(node.position.x, node.position.y, 0)
      ]);
      const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 });
      const line = new THREE.Line(lineGeo, lineMat);
      this.group.add(line);
    });

    attachDragOrbit(this.container, this.group);

    const animate = () => {
      requestAnimationFrame(animate);
      this.group.rotation.z += 0.003;
      this.group.rotation.y += 0.002;
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }
}

/**
 * 6. AstTree3D: Track 04 Syntax Tree Pruner Mesh
 */
class AstTree3D {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') return;
    this.staleBranch = null;
    this.init();
  }

  init() {
    const width = this.container.clientWidth || 500;
    const height = this.container.clientHeight || 300;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.z = 20;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Root AST Node
    const rootGeo = new THREE.BoxGeometry(3, 1.2, 1.2);
    const rootMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
    const root = new THREE.Mesh(rootGeo, rootMat);
    root.position.y = 6;
    this.group.add(root);

    // Active Branch
    const activeGeo = new THREE.BoxGeometry(2.5, 1, 1);
    const activeMat = new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true });
    const activeNode = new THREE.Mesh(activeGeo, activeMat);
    activeNode.position.set(-5, 0, 0);
    this.group.add(activeNode);

    // Stale Flag Branch (To be pruned)
    const staleGeo = new THREE.BoxGeometry(2.5, 1, 1);
    this.staleMat = new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true });
    this.staleBranch = new THREE.Mesh(staleGeo, this.staleMat);
    this.staleBranch.position.set(5, 0, 0);
    this.group.add(this.staleBranch);

    // Connecting Branches
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-5, 0, 0),
      new THREE.Vector3(0, 6, 0),
      new THREE.Vector3(5, 0, 0)
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 });
    const line = new THREE.Line(lineGeo, lineMat);
    this.group.add(line);

    attachDragOrbit(this.container, this.group);

    const animate = () => {
      requestAnimationFrame(animate);
      this.group.rotation.y += 0.003;
      this.renderer.render(this.scene, this.camera);
    };
    animate();
  }

  pruneStaleBranch() {
    if (!this.staleBranch) return;
    let scale = 1;
    const shrink = () => {
      scale -= 0.05;
      if (scale <= 0) {
        this.staleBranch.visible = false;
      } else {
        this.staleBranch.scale.set(scale, scale, scale);
        requestAnimationFrame(shrink);
      }
    };
    shrink();
  }
}
