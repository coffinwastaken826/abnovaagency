'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Animated WebGL hero: bold black / acid-yellow geometric shapes (icosahedra,
// torus rings, cubes) and particles on off-white — Bold Studio Brutalist.
// Performance-safe: capped DPR, fewer shapes/particles on mobile, pauses when
// the tab is hidden, respects prefers-reduced-motion, and silently
// falls back to the off-white CSS grid hero if WebGL is unavailable.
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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    const group = new THREE.Group();
    scene.add(group);

    const palette = [0xd8ff3e, 0x0a0a0a, 0xfffdf6, 0xd8ff3e, 0x0a0a0a];

    // Floating geometric shapes
    const orbs = [];
    const orbCount = isMobile ? 7 : 13;
    const geos = [
      () => new THREE.IcosahedronGeometry(0.55, 0),
      () => new THREE.BoxGeometry(0.72, 0.72, 0.72),
      () => new THREE.TorusGeometry(0.42, 0.16, 10, 28),
      () => new THREE.OctahedronGeometry(0.55, 0),
      () => new THREE.ConeGeometry(0.45, 0.85, 4),
    ];
    for (let i = 0; i < orbCount; i++) {
      const scale = 0.55 + Math.random() * 1.15;
      const wire = i % 5 === 3;
      const mat = wire
        ? new THREE.MeshBasicMaterial({ color: 0x0a0a0a, wireframe: true, transparent: true, opacity: 0.75 })
        : new THREE.MeshStandardMaterial({
            color: palette[i % palette.length],
            roughness: 0.42,
            metalness: 0.04,
            flatShading: true,
            emissive: palette[i % palette.length],
            emissiveIntensity: palette[i % palette.length] === 0xd8ff3e ? 0.18 : 0.02,
            transparent: true,
            opacity: 0.97,
          });
      const orb = new THREE.Mesh(geos[i % geos.length](), mat);
      orb.scale.setScalar(scale);
      orb.position.set(
        (Math.random() - 0.28) * 13,
        (Math.random() - 0.5) * 6.4,
        (Math.random() - 0.5) * 4
      );
      orb.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      orb.userData = { baseY: orb.position.y, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * Math.PI * 2, spin: 0.15 + Math.random() * 0.35 };
      group.add(orb);
      orbs.push(orb);
    }

    // Bold rings
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: palette[(i + 1) % palette.length],
        transparent: true,
        opacity: 0.85 - i * 0.22,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1 + i * 0.85, 0.045, 10, 120), mat);
      ring.position.set(3.9, 0.4, -1.6);
      ring.rotation.set(1.1 + i * 0.35, 0.4, 0);
      group.add(ring);
      rings.push(ring);
    }

    // Particles
    const pCount = isMobile ? 220 : 550;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ color: 0x0a0a0a, size: 0.05, transparent: true, opacity: 0.55 })
    );
    group.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));
    const key = new THREE.PointLight(0xd8ff3e, 38, 30);
    key.position.set(5, 4, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0xffffff, 30, 30);
    fill.position.set(-6, -3, 5);
    scene.add(fill);

    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMouse, { passive: true });

    const resize = () => {
      const parent = canvas.parentElement;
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
        o.position.y = o.userData.baseY + Math.sin(t * o.userData.speed + o.userData.phase) * 0.28;
        o.rotation.y = t * o.userData.spin;
        o.rotation.x = t * o.userData.spin * 0.6;
      });
      rings.forEach((r, i) => {
        r.rotation.z = t * (0.08 + i * 0.04);
        r.rotation.x = 1.1 + i * 0.35 + Math.sin(t * 0.3 + i) * 0.12;
      });
      particles.rotation.y = t * 0.02;
      group.rotation.y += ((mouseX * 0.16) - group.rotation.y) * 0.04;
      group.rotation.x += ((mouseY * 0.1) - group.rotation.x) * 0.04;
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
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
