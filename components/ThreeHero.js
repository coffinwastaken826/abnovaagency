'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Animated WebGL hero: floating burnt orange, amber, cream and ink orbs, rings and particles on cream.
// Performance-safe: capped DPR, fewer particles on mobile, pauses when
// the tab is hidden, respects prefers-reduced-motion, and silently
// falls back to the cream CSS gradient hero if WebGL is unavailable.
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

    const palette = [0xc7511f, 0xf08a4b, 0xe9a13b, 0x93360f, 0x1c130b];

    // Floating orbs
    const orbs = [];
    const orbCount = isMobile ? 7 : 13;
    for (let i = 0; i < orbCount; i++) {
      const r = 0.22 + Math.random() * 0.75;
      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        roughness: 0.38,
        metalness: 0.05,
        emissive: palette[i % palette.length],
        emissiveIntensity: 0.12,
        transparent: true,
        opacity: 0.96,
      });
      const orb = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32), mat);
      orb.position.set(
        (Math.random() - 0.28) * 13,
        (Math.random() - 0.5) * 6.4,
        (Math.random() - 0.5) * 4
      );
      orb.userData = { baseY: orb.position.y, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * Math.PI * 2 };
      group.add(orb);
      orbs.push(orb);
    }

    // Gradient-toned rings
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: palette[(i + 1) % palette.length],
        transparent: true,
        opacity: 0.45 - i * 0.09,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1 + i * 0.85, 0.022, 12, 140), mat);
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
      new THREE.PointsMaterial({ color: 0xb3481a, size: 0.045, transparent: true, opacity: 0.5 })
    );
    group.add(particles);

    scene.add(new THREE.AmbientLight(0xfff6e9, 1.05));
    const key = new THREE.PointLight(0xf08a4b, 42, 30);
    key.position.set(5, 4, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0xe9a13b, 26, 30);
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
        o.rotation.y = t * 0.25;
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
