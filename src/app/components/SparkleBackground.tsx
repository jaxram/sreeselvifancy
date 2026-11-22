"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  pulseSpeed: number;
  pulsePhase: number;
  type: "sparkle" | "star" | "orb" | "heart" | "petal";
  color: string;
  rotation: number;
  rotationSpeed: number;
}

export default function SparkleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    const colors = [
      "rgba(244, 114, 182, 0.8)", // Pink 400
      "rgba(236, 72, 153, 0.75)", // Pink 500
      "rgba(251, 165, 200, 0.85)", // Pink 300
      "rgba(251, 191, 36, 0.8)",  // Amber Gold
      "rgba(103, 232, 249, 0.75)", // Cyan (matching logo)
      "rgba(255, 255, 255, 0.9)", // Pure white shimmer
    ];

    const types: Particle["type"][] = ["sparkle", "star", "orb", "heart", "petal"];

    // Initialize 55 particles for lightweight, smooth 60fps performance
    const particles: Particle[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 4 + 2,
      speedY: -(Math.random() * 0.7 + 0.3),
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.7 + 0.2,
      pulseSpeed: Math.random() * 0.04 + 0.01,
      pulsePhase: Math.random() * Math.PI * 2,
      type: types[Math.floor(Math.random() * types.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
    }));

    // Helper functions for drawing custom fancy shapes
    const drawSparkle = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.fillStyle = color;
      c.globalAlpha = alpha;

      c.beginPath();
      for (let i = 0; i < 4; i++) {
        c.lineTo(Math.cos((i * Math.PI) / 2) * size * 2.2, Math.sin((i * Math.PI) / 2) * size * 2.2);
        c.lineTo(
          Math.cos((i * Math.PI) / 2 + Math.PI / 4) * (size * 0.35),
          Math.sin((i * Math.PI) / 2 + Math.PI / 4) * (size * 0.35)
        );
      }
      c.closePath();
      c.fill();

      // Center glowing core
      c.beginPath();
      c.arc(0, 0, size * 0.45, 0, Math.PI * 2);
      c.fillStyle = "#ffffff";
      c.fill();

      c.restore();
    };

    const drawHeart = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.scale(size * 0.2, size * 0.2);
      c.fillStyle = color;
      c.globalAlpha = alpha;

      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(-5, -5, -10, 0, 0, 10);
      c.bezierCurveTo(10, 0, 5, -5, 0, 0);
      c.fill();
      c.restore();
    };

    const drawPetal = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rotation: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.fillStyle = color;
      c.globalAlpha = alpha;

      c.beginPath();
      c.ellipse(0, 0, size * 1.5, size * 0.8, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.pulsePhase) * 0.4;
        p.pulsePhase += p.pulseSpeed;
        p.rotation += p.rotationSpeed;

        // Mouse proximity reaction (gentle floating disperse)
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * 1.8;
          p.y -= Math.sin(angle) * 1.8;
        }

        // Loop back when going off-screen
        if (p.y < -30) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        const currentAlpha = Math.max(0.1, Math.min(1, p.opacity + Math.sin(p.pulsePhase) * 0.3));

        if (p.type === "sparkle") {
          drawSparkle(ctx, p.x, p.y, p.size, p.rotation, p.color, currentAlpha);
        } else if (p.type === "heart") {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.color, currentAlpha);
        } else if (p.type === "petal") {
          drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.color, currentAlpha);
        } else {
          // Glowing orb
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = currentAlpha;
          ctx.shadowBlur = 12;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-70"
      style={{ willChange: "transform" }}
    />
  );
}
