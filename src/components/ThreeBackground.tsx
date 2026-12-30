"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeBackgroundProps {
  isDimmed?: boolean;
  festive?: boolean;
}

function createHeartTexture(color: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = color;
    ctx.translate(size / 2, size / 2 + 6);
    ctx.beginPath();
    const s = 34;
    ctx.moveTo(0, s * 0.65);
    ctx.bezierCurveTo(-s * 1.15, -s * 0.1, -s * 0.95, -s * 1.05, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 0.95, -s * 1.05, s * 1.15, -s * 0.1, 0, s * 0.65);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createSparkleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255, 245, 220, 1)");
    grad.addColorStop(0.35, "rgba(255, 210, 225, 0.7)");
    grad.addColorStop(1, "rgba(255, 200, 220, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function ThreeBackground({ isDimmed = false, festive = false }: ThreeBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const festiveRef = useRef(festive);

  useEffect(() => {
    festiveRef.current = festive;
  }, [festive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      // Gracefully skip if WebGL is unavailable
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 14;

    const isMobile = width < 768;
    const heartCount = isMobile ? 16 : 26;
    const sparkleCount = isMobile ? 28 : 48;

    const heartTextures = [
      createHeartTexture("rgba(232, 107, 144, 0.42)"),
      createHeartTexture("rgba(244, 152, 180, 0.38)"),
      createHeartTexture("rgba(216, 46, 92, 0.25)"),
    ];
    const sparkleTexture = createSparkleTexture();

    interface FloatingHeart {
      sprite: THREE.Sprite;
      speedY: number;
      swayAmp: number;
      swaySpeed: number;
      phase: number;
      baseX: number;
    }

    const hearts: FloatingHeart[] = [];
    for (let i = 0; i < heartCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: heartTextures[i % heartTextures.length],
        transparent: true,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const baseX = (Math.random() - 0.5) * 24;
      const startY = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 8 - 2;
      const scale = 0.45 + Math.random() * 0.65;

      sprite.position.set(baseX, startY, z);
      sprite.scale.set(scale, scale, 1);
      scene.add(sprite);

      hearts.push({
        sprite,
        speedY: 0.008 + Math.random() * 0.014,
        swayAmp: 0.25 + Math.random() * 0.45,
        swaySpeed: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        baseX,
      });
    }

    // Soft glowing bokeh sparkles
    const positions = new Float32Array(sparkleCount * 3);
    const sparkleSpeeds = new Float32Array(sparkleCount);
    for (let i = 0; i < sparkleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      sparkleSpeeds[i] = 0.004 + Math.random() * 0.009;
    }

    const sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const sparkleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.55 : 0.72,
      map: sparkleTexture,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparkles = new THREE.Points(sparkleGeo, sparkleMat);
    scene.add(sparkles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 0.9;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const speedMult = prefersReduced ? 0.25 : festiveRef.current ? 1.55 : 1.0;

      // Subtle camera parallax
      pointer.x += (pointer.targetX - pointer.x) * 0.03;
      pointer.y += (pointer.targetY - pointer.y) * 0.03;
      camera.position.x = pointer.x * 0.85;
      camera.position.y = pointer.y * 0.65;
      camera.lookAt(0, 0, 0);

      for (const h of hearts) {
        h.sprite.position.y += h.speedY * speedMult;
        h.sprite.position.x = h.baseX + Math.sin(t * h.swaySpeed + h.phase) * h.swayAmp;
        h.sprite.material.rotation = Math.sin(t * 0.5 + h.phase) * 0.16;

        if (h.sprite.position.y > 10.5) {
          h.sprite.position.y = -10.5;
          h.baseX = (Math.random() - 0.5) * 24;
        }
      }

      const posAttr = sparkleGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < sparkleCount; i++) {
        let y = posAttr.getY(i) + sparkleSpeeds[i] * speedMult;
        if (y > 10) y = -10;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      sparkleMat.opacity = 0.62 + Math.sin(t * 1.4) * 0.18;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      hearts.forEach((h) => {
        h.sprite.material.dispose();
        scene.remove(h.sprite);
      });
      heartTextures.forEach((tex) => tex.dispose());
      sparkleTexture.dispose();
      sparkleGeo.dispose();
      sparkleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      />
      {/* Dreamy twilight dim overlay when blowing out the candle */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-10 transition-opacity duration-1000 ease-in-out ${
          isDimmed ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 224, 178, 0.14) 0%, rgba(56, 30, 42, 0.56) 62%, rgba(28, 14, 22, 0.78) 100%)",
        }}
      />
    </>
  );
}
