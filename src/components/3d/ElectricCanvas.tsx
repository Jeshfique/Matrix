"use client";

import { useEffect, useRef } from "react";

export default function ElectricCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = 0;
    let height = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener("resize", resize);

    // Particle system
    interface Particle {
      x: number; y: number; vx: number; vy: number; size: number; life: number; maxLife: number; hue: number;
    }

    const particles: Particle[] = [];
    const maxParticles = 150;

    const createParticle = (x: number, y: number): Particle => ({
      x, y,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      size: Math.random() * 2 + 0.5,
      life: 0,
      maxLife: 60 + Math.random() * 120,
      hue: 180 + Math.random() * 40, // cyan range
    });

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(Math.random() * width, Math.random() * height));
    }

    // Electric arcs
    interface Arc {
      x1: number; y1: number; x2: number; y2: number; life: number; maxLife: number;
    }

    const arcs: Arc[] = [];

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        // Slight attraction toward center
        p.vx += (width / 2 - p.x) * 0.00001;
        p.vy += (height / 2 - p.y) * 0.00001;

        // Damping
        p.vx *= 0.999;
        p.vy *= 0.999;

        if (p.life > p.maxLife || p.x < -50 || p.x > width + 50 || p.y < -50 || p.y > height + 50) {
          particles[i] = createParticle(Math.random() * width, Math.random() * height);
          continue;
        }

        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.7;

        // Glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        gradient.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${alpha * 0.5})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = `hsla(${p.hue}, 100%, 80%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw connections between nearby particles
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Randomly create electric arcs
      if (Math.random() < 0.02) {
        const p1 = particles[Math.floor(Math.random() * particles.length)];
        const p2 = particles[Math.floor(Math.random() * particles.length)];
        const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
        if (dist < 200 && dist > 30) {
          arcs.push({
            x1: p1.x, y1: p1.y,
            x2: p2.x, y2: p2.y,
            life: 0, maxLife: 5 + Math.floor(Math.random() * 10),
          });
        }
      }

      // Draw electric arcs
      for (let i = arcs.length - 1; i >= 0; i--) {
        const a = arcs[i];
        a.life++;
        if (a.life > a.maxLife) {
          arcs.splice(i, 1);
          continue;
        }

        const alpha = (1 - a.life / a.maxLife) * 0.6;
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x1, a.y1);

        // Jagged lightning path
        const segments = 6;
        for (let s = 1; s < segments; s++) {
          const t = s / segments;
          const mx = a.x1 + (a.x2 - a.x1) * t + (Math.random() - 0.5) * 30;
          const my = a.y1 + (a.y2 - a.y1) * t + (Math.random() - 0.5) * 30;
          ctx.lineTo(mx, my);
        }
        ctx.lineTo(a.x2, a.y2);
        ctx.stroke();

        // Glow effect
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha * 0.3})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      animFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-10 pointer-events-none"
      style={{ background: "transparent" }}
    />
  );
}
