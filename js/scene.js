import * as THREE from 'three';

export function initScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  // ── Setup ─────────────────────────────────────────────────────────
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 38;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // ── Particle field ────────────────────────────────────────────────
  const COUNT = 750;
  const positions  = new Float32Array(COUNT * 3);
  const colors     = new Float32Array(COUNT * 3);
  const velocities = [];

  for (let i = 0; i < COUNT; i++) {
    const x = (Math.random() - 0.5) * 95;
    const y = (Math.random() - 0.5) * 58;
    const z = (Math.random() - 0.5) * 22;

    positions[i * 3]     = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    velocities.push({
      x: (Math.random() - 0.5) * 0.018,
      y: (Math.random() - 0.5) * 0.018,
    });

    // Orange ~60%, dim white ~40%
    if (Math.random() < 0.6) {
      colors[i * 3]     = 1.0;
      colors[i * 3 + 1] = 0.38 + Math.random() * 0.18;
      colors[i * 3 + 2] = 0.0;
    } else {
      const b = 0.22 + Math.random() * 0.35;
      colors[i * 3]     = b;
      colors[i * 3 + 1] = b;
      colors[i * 3 + 2] = b;
    }
  }

  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pointGeo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

  const pointMat = new THREE.PointsMaterial({
    size:            0.2,
    vertexColors:    true,
    transparent:     true,
    opacity:         0.8,
    blending:        THREE.AdditiveBlending,
    depthWrite:      false,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(pointGeo, pointMat);
  scene.add(particles);

  // ── Connection lines ──────────────────────────────────────────────
  const MAX_LINES     = 90;
  const CONNECT_DIST  = 13;
  const linePositions = new Float32Array(MAX_LINES * 6);
  const lineColors    = new Float32Array(MAX_LINES * 6);

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
  lineGeo.setAttribute('color',    new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));
  lineGeo.setDrawRange(0, 0);

  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent:  true,
    opacity:      0.18,
    blending:     THREE.AdditiveBlending,
    depthWrite:   false,
  });

  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  // ── Mouse parallax ────────────────────────────────────────────────
  let targetRotX = 0;
  let targetRotY = 0;

  window.addEventListener('mousemove', (e) => {
    targetRotY =  (e.clientX / window.innerWidth  - 0.5) * 0.06;
    targetRotX = -(e.clientY / window.innerHeight - 0.5) * 0.04;
  });

  // ── Resize ────────────────────────────────────────────────────────
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  // ── Animation loop ────────────────────────────────────────────────
  let tick = 0;

  function animate() {
    requestAnimationFrame(animate);
    tick++;

    const pos = pointGeo.attributes.position.array;

    // Move particles
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     += velocities[i].x;
      pos[i * 3 + 1] += velocities[i].y;

      // Wrap
      if (pos[i * 3]     >  47) pos[i * 3]     = -47;
      if (pos[i * 3]     < -47) pos[i * 3]     =  47;
      if (pos[i * 3 + 1] >  29) pos[i * 3 + 1] = -29;
      if (pos[i * 3 + 1] < -29) pos[i * 3 + 1] =  29;
    }

    pointGeo.attributes.position.needsUpdate = true;

    // Rebuild connections every other frame (performance)
    if (tick % 2 === 0) {
      let connCount = 0;

      outer: for (let i = 0; i < COUNT; i += 3) {
        for (let j = i + 3; j < COUNT; j += 3) {
          if (connCount >= MAX_LINES) break outer;

          const dx = pos[i * 3]     - pos[j * 3];
          const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          const d  = Math.sqrt(dx * dx + dy * dy);

          if (d < CONNECT_DIST) {
            const base  = connCount * 6;
            const alpha = (1 - d / CONNECT_DIST) * 0.9;

            linePositions[base]     = pos[i * 3];
            linePositions[base + 1] = pos[i * 3 + 1];
            linePositions[base + 2] = pos[i * 3 + 2];
            linePositions[base + 3] = pos[j * 3];
            linePositions[base + 4] = pos[j * 3 + 1];
            linePositions[base + 5] = pos[j * 3 + 2];

            lineColors[base]     = alpha;
            lineColors[base + 1] = alpha * 0.4;
            lineColors[base + 2] = 0;
            lineColors[base + 3] = alpha;
            lineColors[base + 4] = alpha * 0.4;
            lineColors[base + 5] = 0;

            connCount++;
          }
        }
      }

      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate    = true;
      lineGeo.setDrawRange(0, connCount * 2);
    }

    // Smooth parallax
    particles.rotation.y += (targetRotY - particles.rotation.y) * 0.05;
    particles.rotation.x += (targetRotX - particles.rotation.x) * 0.05;
    lines.rotation.y = particles.rotation.y;
    lines.rotation.x = particles.rotation.x;

    renderer.render(scene, camera);
  }

  animate();
}
