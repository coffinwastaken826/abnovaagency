'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Animated WebGL hero: glossy / metallic red, white and chrome shapes kept
// to the edges and corners of the dark agency banner, so the centred
// headline, subtext and buttons always sit on a calm, readable area
// (a CSS scrim above the canvas darkens the centre further).
// Realism: MeshPhysicalMaterial clearcoat + chrome metalness lit by a
// procedural room environment (PMREM) plus red/white point lights, soft
// depth particles in two parallax layers.
// Performance-safe: capped DPR, fewer shapes/particles on mobile, pauses
// when the tab is hidden, respects prefers-reduced-motion, and silently
// falls back to the dark CSS diagonal hero if WebGL is unavailable.
export default function ThreeHero() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return; // CSS gradient fallback stays visible
    }

    const isMobile = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    // Procedural studio reflections for glossy/metallic realism.
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.5;

    const parent = canvas.parentElement;
    const aspect0 = Math.max(parent.clientWidth, 1) / Math.max(parent.clientHeight, 1);
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfW = halfH * aspect0;

    const group = new THREE.Group();
    scene.add(group);

    // Materials: glossy red lacquer, pearl white, chrome, satin grey.
    const mats = [
      () => new THREE.MeshPhysicalMaterial({ color: 0xe0104e, roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12, emissive: 0xe0104e, emissiveIntensity: 0.12 }),
      () => new THREE.MeshPhysicalMaterial({ color: 0xf4f4f8, roughness: 0.28, metalness: 0.05, clearcoat: 0.7, clearcoatRoughness: 0.25 }),
      () => new THREE.MeshStandardMaterial({ color: 0xd9d9e4, roughness: 0.14, metalness: 1 }),
      () => new THREE.MeshPhysicalMaterial({ color: 0xff5c86, roughness: 0.22, metalness: 0.08, clearcoat: 1, clearcoatRoughness: 0.15, emissive: 0xff5c86, emissiveIntensity: 0.08 }),
      () => new THREE.MeshStandardMaterial({ color: 0x55555f, roughness: 0.38, metalness: 0.85 }),
    ];
    const geos = [
      () => new THREE.SphereGeometry(0.52, 48, 32),
      () => new THREE.IcosahedronGeometry(0.58, 0),
      () => new THREE.TorusGeometry(0.44, 0.17, 24, 64),
      () => new THREE.OctahedronGeometry(0.58, 0),
      () => new THREE.TorusKnotGeometry(0.34, 0.12, 96, 16),
      () => new THREE.BoxGeometry(0.68, 0.68, 0.68),
    ];

    // Placement: edges/corners only. The central safe zone (where the
    // headline, subtext and buttons sit) is never crossed — shapes live
    // in the left/right margins or above/below the text block.
    const edgePos = (i) => {
      const side = i % 2 === 0 ? -1 : 1;
      if (i % 4 === 3) {
        // top / bottom band, offset toward a corner
        return [
          side * halfW * (0.45 + Math.random() * 0.5),
          (i % 8 === 3 ? 1 : -1) * halfH * (0.82 + Math.random() * 0.3),
          -1.5 - Math.random() * 2.5,
        ];
      }
      return [
        side * halfW * (0.52 + Math.random() * 0.48),
        (Math.random() - 0.5) * halfH * 1.75,
        -0.8 - Math.random() * 3,
      ];
    };

    const orbs = [];
    const orbCount = isMobile ? 6 : 12;
    for (let i = 0; i < orbCount; i++) {
      const wire = i === orbCount - 1; // one delicate wireframe accent, far corner
      const mat = wire
        ? new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.32 })
        : mats[i % mats.length]();
      if (!wire && i % geos.length === 1) mat.flatShading = true; // faceted gem
      const orb = new THREE.Mesh(geos[i % geos.length](), mat);
      orb.scale.setScalar((isMobile ? 0.5 : 0.65) + Math.random() * 0.85);
      orb.position.set(...edgePos(i));
      orb.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      orb.userData = {
        baseY: orb.position.y,
        baseX: orb.position.x,
        speed: 0.35 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        spin: 0.12 + Math.random() * 0.3,
      };
      group.add(orb);
      orbs.push(orb);
    }

    // Slim metallic rings tucked into the right edge / bottom-left corner —
    // never crossing the text.
    const rings = [];
    const ringDefs = [
      { x: halfW * 0.88, y: halfH * 0.42, z: -2.6, r: 1.5, mat: 0 },
      { x: halfW * 0.95, y: halfH * 0.3, z: -3.2, r: 2.05, mat: 2 },
      { x: -halfW * 0.92, y: -halfH * 0.78, z: -2.8, r: 1.25, mat: 3 },
    ];
    ringDefs.forEach((d, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(d.r, 0.032, 16, 140), mats[d.mat]());
      ring.position.set(d.x, d.y, d.z);
      ring.rotation.set(1.05 + i * 0.3, 0.45, 0);
      group.add(ring);
      rings.push(ring);
    });

    // Depth particles: a dim distant layer + a sparse brighter near layer,
    // both thinned out behind the central text zone.
    const makeParticles = (count, size, color, opacity, zBase) => {
      const positions = new Float32Array(count * 3);
      let placed = 0;
      while (placed < count) {
        const x = (Math.random() - 0.5) * halfW * 2.3;
        const y = (Math.random() - 0.5) * halfH * 2.2;
        // keep the centre calm: reject most points inside the text zone
        if (Math.abs(x) < halfW * 0.46 && Math.abs(y) < halfH * 0.78 && Math.random() < 0.88) continue;
        positions[placed * 3] = x;
        positions[placed * 3 + 1] = y;
        positions[placed * 3 + 2] = zBase - Math.random() * 3;
        placed++;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pts = new THREE.Points(
        geo,
        new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false })
      );
      group.add(pts);
      return pts;
    };
    const farDust = makeParticles(isMobile ? 140 : 340, 0.045, 0xff8fab, 0.4, -3.5);
    const nearDust = makeParticles(isMobile ? 40 : 90, 0.075, 0xffffff, 0.5, -0.5);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.PointLight(0xe0104e, 55, 34);
    key.position.set(halfW * 0.8, 4, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0xcfe0ff, 34, 34);
    fill.position.set(-halfW * 0.8, -3, 5);
    scene.add(fill);
    const rim = new THREE.PointLight(0xffffff, 22, 30);
    rim.position.set(0, halfH, 4);
    scene.add(rim);

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMouse, { passive: true });

    const resize = () => {
      const w = parent.clientWidth, h = parent.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0, running = true;
    const clock = new THREE.Clock();
    const tick = () => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      orbs.forEach((o) => {
        o.position.y = o.userData.baseY + Math.sin(t * o.userData.speed + o.userData.phase) * 0.22;
        o.position.x = o.userData.baseX + Math.cos(t * o.userData.speed * 0.7 + o.userData.phase) * 0.12;
        o.rotation.y = t * o.userData.spin;
        o.rotation.x = t * o.userData.spin * 0.6;
      });
      rings.forEach((r, i) => {
        r.rotation.z = t * (0.06 + i * 0.03);
        r.rotation.x = 1.05 + i * 0.3 + Math.sin(t * 0.25 + i) * 0.1;
      });
      farDust.rotation.y = t * 0.012;
      nearDust.rotation.y = t * 0.02;
      // gentle parallax only — small enough that edge shapes never drift
      // into the central text zone
      group.rotation.y += ((mouseX * 0.07) - group.rotation.y) * 0.04;
      group.rotation.x += ((mouseY * 0.045) - group.rotation.x) * 0.04;
      renderer.render(scene, camera);
    };
    tick();

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        clock.getDelta();
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMouse);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
      if (scene.environment) scene.environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
