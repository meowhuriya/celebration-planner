"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { HeroDecorationConfig } from "@/lib/hero-decoration";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
  gravity: number;
  rotation?: number;
  rotSpeed?: number;
}

export function useHeroParticleBurst(
  containerRef: RefObject<HTMLDivElement | null>,
  decoration: HeroDecorationConfig,
  prefersReducedMotion: boolean
) {
  const [isBurstActive, setIsBurstActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const triggerBurst = useCallback(() => {
    if (prefersReducedMotion || isBurstActive) return;

    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;

    // Create canvas
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.className = "absolute inset-0 pointer-events-none z-20";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);
    canvasRef.current = canvas;
    setIsBurstActive(true);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      setIsBurstActive(false);
      return;
    }

    // Origin: center-left below intro
    const originX = width < 640 ? width / 2 : Math.min(width * 0.28, 300);
    const originY = Math.min(height * 0.45, 240);

    const particleCount = 60;
    const isSparkler = decoration.burstType === "sparkler";
    const colors = decoration.paletteColors;

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = isSparkler
        ? 2.5 + Math.random() * 5.5
        : 2 + Math.random() * 4.5;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isSparkler ? 1.5 : 2.5),
        color: colors[i % colors.length],
        size: isSparkler ? 2 + Math.random() * 2.5 : 4 + Math.random() * 4,
        alpha: 1,
        decay: isSparkler
          ? 0.018 + Math.random() * 0.015
          : 0.015 + Math.random() * 0.012,
        gravity: isSparkler ? 0.12 : 0.15,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
      });
    }

    const startTime = performance.now();
    const durationMs = 1500; // 1.5 seconds

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      if (elapsed > durationMs) {
        if (canvasRef.current) {
          canvasRef.current.remove();
          canvasRef.current = null;
        }
        setIsBurstActive(false);
        rafRef.current = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.98; // air resistance
        p.alpha = Math.max(0, p.alpha - p.decay);

        if (p.alpha <= 0) continue;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (isSparkler) {
          // Sparkler points with subtle glow
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Small sparkler trail
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 2, p.y - p.vy * 2);
          ctx.stroke();
        } else {
          // Confetti fluttering rectangle
          ctx.translate(p.x, p.y);
          if (p.rotation !== undefined && p.rotSpeed !== undefined) {
            p.rotation += p.rotSpeed;
            ctx.rotate(p.rotation);
          }
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
  }, [
    prefersReducedMotion,
    isBurstActive,
    containerRef,
    decoration.burstType,
    decoration.paletteColors,
  ]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      if (canvasRef.current) {
        canvasRef.current.remove();
        canvasRef.current = null;
      }
    };
  }, []);

  return { triggerBurst, isBurstActive };
}
