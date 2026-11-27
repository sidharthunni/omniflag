/**
 * OmniFlag 3D Telemetry Canvas (Three.js WebGL)
 * Renders an interactive 3D Experimentation Mesh with dynamic particle routing,
 * variant pulse nodes, and responsive mouse parallax.
 */

class TelemetryVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container || typeof THREE === 'undefined') {
      console.warn('Three.js container or library not found. Falling back to 2D view.');
      return;
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.meshGroup = null;
    this.particles = null;
    this.nodes = [];
    this.mouseX = 0;
    this.mouseY = 0;
    this.isEmergencyMode = false;

    this.init();
  }

  init() {
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 380;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    this.camera.position.z = 24;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);

    this.meshGroup = new THREE.Group();
    this.scene.add(this.meshGroup);

    // 1. Central Core Wireframe Sphere (Flagsmith Remote Gateway)
    const sphereGeo = new THREE.IcosahedronGeometry(6.5, 2);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4, // Electric cyan
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    this.coreMesh = new THREE.Mesh(sphereGeo, sphereMat);
    this.meshGroup.add(this.coreMesh);

    // 2. Inner Glow Sphere
    const innerGeo = new THREE.SphereGeometry(3.5, 16, 16);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    this.innerMesh = new THREE.Mesh(innerGeo, innerMat);
    this.meshGroup.add(this.innerMesh);

    // 3. Variant Gateway Orbit Nodes
    const nodeConfigs = [
      { name: 'Control (Standard)', color: 0x94a3b8, pos: [-9, 3, 2] },
      { name: 'Variant Speculative (Winner)', color: 0x10b981, pos: [9, 4, 3] },
      { name: 'Variant Ensemble', color: 0x8b5cf6, pos: [0, -8, -1] }
    ];

    nodeConfigs.forEach(cfg => {
      const nodeGeo = new THREE.OctahedronGeometry(1.2, 0);
      const nodeMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        wireframe: true
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(...cfg.pos);
      this.meshGroup.add(node);
      this.nodes.push(node);

      // Connecting laser lines to core
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...cfg.pos)
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.3
      });
      const line = new THREE.Line(lineGeo, lineMat);
      this.meshGroup.add(line);
    });

    // 4. Floating Particle Cloud (Simulated Users / Requests)
    const particleCount = 240;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 28;
      positions[i + 1] = (Math.random() - 0.5) * 22;
      positions[i + 2] = (Math.random() - 0.5) * 20;

      // Cyan / emerald gradient
      colors[i] = 0.05 + Math.random() * 0.1;
      colors[i + 1] = 0.7 + Math.random() * 0.3;
      colors[i + 2] = 0.8 + Math.random() * 0.2;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.22,
      vertexColors: true,
      transparent: true,
      opacity: 0.75
    });

    this.particles = new THREE.Points(particleGeo, particleMat);
    this.meshGroup.add(this.particles);

    // Interactive Drag & Momentum Orbit
    this.isDragging = false;
    this.previousPointerX = 0;
    this.previousPointerY = 0;
    this.angularVelocityX = 0;
    this.angularVelocityY = 0;

    // Event Listeners
    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('mousemove', (e) => this.onMouseMove(e));

    this.container.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.previousPointerX = e.clientX;
      this.previousPointerY = e.clientY;
      this.container.style.cursor = 'grabbing';
    });

    window.addEventListener('pointerup', () => {
      this.isDragging = false;
      if (this.container) this.container.style.cursor = 'grab';
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousPointerX;
      const deltaY = e.clientY - this.previousPointerY;

      this.angularVelocityY = deltaX * 0.005;
      this.angularVelocityX = deltaY * 0.005;

      this.meshGroup.rotation.y += this.angularVelocityY;
      this.meshGroup.rotation.x += this.angularVelocityX;

      this.previousPointerX = e.clientX;
      this.previousPointerY = e.clientY;
    });

    this.container.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomSpeed = 0.02;
      this.camera.position.z = Math.max(12, Math.min(38, this.camera.position.z + e.deltaY * zoomSpeed));
    }, { passive: false });

    this.animate();
  }

  onResize() {
    if (!this.container || !this.renderer) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  onMouseMove(e) {
    const rect = this.container.getBoundingClientRect();
    this.mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  setEmergencyMode(enabled) {
    this.isEmergencyMode = enabled;
    if (this.coreMesh) {
      this.coreMesh.material.color.setHex(enabled ? 0xef4444 : 0x06b6d4);
      this.coreMesh.material.opacity = enabled ? 0.6 : 0.25;
    }
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const baseSpeed = this.isEmergencyMode ? 0.025 : 0.004;

    if (!this.isDragging) {
      this.meshGroup.rotation.y += baseSpeed + (this.angularVelocityY || 0);
      this.meshGroup.rotation.x += (this.angularVelocityX || 0);

      // Dampen velocity
      this.angularVelocityX *= 0.94;
      this.angularVelocityY *= 0.94;

      // Responsive parallax towards mouse
      this.meshGroup.rotation.y += (this.mouseX * 0.25 - this.meshGroup.rotation.y) * 0.03;
      this.meshGroup.rotation.x += (-this.mouseY * 0.25 - this.meshGroup.rotation.x) * 0.03;
    }

    // Node rotation
    this.nodes.forEach(node => {
      node.rotation.x += 0.02;
      node.rotation.y += 0.03;
    });

    this.renderer.render(this.scene, this.camera);
  }
}
