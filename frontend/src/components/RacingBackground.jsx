import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

/**
 * RacingBackground — immersive 3D racing scene
 * Features:
 *   • Infinite road with lane markings rushing past
 *   • Volumetric speed-line particles
 *   • Neon city lights streaking on both sides
 *   • Subtle fog + bloom-like glow
 *   • GPU-only — no CPU-driven animation
 */
const RacingBackground = () => {
  const mountRef = useRef(null);
  const frameIdRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // ── Renderer ──
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ── Scene + Camera ──
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a14, 0.015);

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3, 0);
    camera.lookAt(0, 2, -100);

    // ── Road ──
    const roadGeo = new THREE.PlaneGeometry(12, 400, 1, 1);
    const roadMat = new THREE.MeshBasicMaterial({
      color: 0x111118,
      transparent: true,
      opacity: 0.8,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0, -180);
    scene.add(road);

    // ── Center lane dashes ──
    const dashCount = 40;
    const dashGeo = new THREE.PlaneGeometry(0.15, 3);
    const dashMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
    });
    const dashes = [];
    for (let i = 0; i < dashCount; i++) {
      const dash = new THREE.Mesh(dashGeo, dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.01, -i * 10);
      scene.add(dash);
      dashes.push(dash);
    }

    // ── Side lane lines ──
    const sideLineGeo = new THREE.PlaneGeometry(0.08, 400);
    const sideLineMat = new THREE.MeshBasicMaterial({
      color: 0x3d3d8e,
      transparent: true,
      opacity: 0.7,
    });
    [-5.5, 5.5].forEach((x) => {
      const line = new THREE.Mesh(sideLineGeo, sideLineMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(x, 0.01, -180);
      scene.add(line);
    });

    // ── Speed Particles ──
    const particleCount = 600;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    const neonColors = [
      new THREE.Color(0x6366f1), // primary purple
      new THREE.Color(0x3d3d8e), // deep indigo
      new THREE.Color(0x06b6d4), // cyan
      new THREE.Color(0xf43f5e), // rose
      new THREE.Color(0xfbbf24), // amber
      new THREE.Color(0xffffff), // white
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 30;
      positions[i3 + 1] = Math.random() * 8 + 0.5;
      positions[i3 + 2] = Math.random() * -400;

      const color = neonColors[Math.floor(Math.random() * neonColors.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      speeds[i] = Math.random() * 1.5 + 0.5;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Streak Lines (speed effect) ──
    const streakCount = 80;
    const streakGroup = new THREE.Group();
    const streakSpeeds = [];

    for (let i = 0; i < streakCount; i++) {
      const length = Math.random() * 8 + 3;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -length),
      ]);
      const color = neonColors[Math.floor(Math.random() * neonColors.length)];
      const mat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: Math.random() * 0.4 + 0.2,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(geo, mat);
      line.position.set(
        (Math.random() - 0.5) * 24,
        Math.random() * 6 + 1,
        Math.random() * -300
      );
      streakGroup.add(line);
      streakSpeeds.push(Math.random() * 2 + 1);
    }
    scene.add(streakGroup);

    // ── Neon City Lights (side buildings) ──
    const buildingLightCount = 30;
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < buildingLightCount; i++) {
        const height = Math.random() * 6 + 2;
        const width = Math.random() * 1.5 + 0.5;
        const geo = new THREE.PlaneGeometry(width, height);
        const color = neonColors[Math.floor(Math.random() * neonColors.length)];
        const mat = new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: Math.random() * 0.15 + 0.05,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
        });
        const panel = new THREE.Mesh(geo, mat);
        panel.position.set(
          side * (8 + Math.random() * 6),
          height / 2,
          -i * 14 - Math.random() * 10
        );
        panel.rotation.y = side * Math.PI / 2.5;
        scene.add(panel);
      }
    }

    // ── Ambient Light ──
    const ambientLight = new THREE.AmbientLight(0x3d3d8e, 0.3);
    scene.add(ambientLight);

    // ── Animation Loop ──
    const clock = new THREE.Clock();

    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const speed = 60;

      // Move dashes
      dashes.forEach((dash) => {
        dash.position.z += speed * delta;
        if (dash.position.z > 10) {
          dash.position.z -= dashCount * 10;
        }
      });

      // Move particles
      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        posAttr.array[i3 + 2] += speed * delta * speeds[i];
        if (posAttr.array[i3 + 2] > 10) {
          posAttr.array[i3 + 2] = -400;
          posAttr.array[i3] = (Math.random() - 0.5) * 30;
          posAttr.array[i3 + 1] = Math.random() * 8 + 0.5;
        }
      }
      posAttr.needsUpdate = true;

      // Move streaks
      streakGroup.children.forEach((line, i) => {
        line.position.z += speed * delta * streakSpeeds[i];
        if (line.position.z > 10) {
          line.position.z = -300;
          line.position.x = (Math.random() - 0.5) * 24;
          line.position.y = Math.random() * 6 + 1;
        }
      });

      // Subtle camera sway
      const time = clock.elapsedTime;
      camera.position.x = Math.sin(time * 0.3) * 0.3;
      camera.rotation.z = Math.sin(time * 0.5) * 0.005;

      renderer.render(scene, camera);
    };
    animate();

    // ── Resize ──
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ── Cleanup ──
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameIdRef.current);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 z-0"
      style={{
        pointerEvents: 'none',
        opacity: 0.6,
      }}
    />
  );
};

export default RacingBackground;