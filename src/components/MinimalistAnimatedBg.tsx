import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  targetAlpha: number;
  color: string;
}

export default function MinimalistAnimatedBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 45;

    // Detect if dark mode is active
    const isDarkMode = () => {
      return document.documentElement.classList.contains("dark") || 
             document.body.classList.contains("dark") || 
             !document.documentElement.classList.contains("light"); // default dark for this portal
    };

    // Helper to generate a particle
    const createParticle = (width: number, height: number): Particle => {
      const isDark = isDarkMode();
      const radius = Math.random() * 3 + 1.5;
      
      // Calming teal, blue, emerald and indigo color options
      const darkColors = ["rgba(45, 212, 191,", "rgba(59, 130, 246,", "rgba(16, 185, 129,", "rgba(99, 102, 241,"];
      const lightColors = ["rgba(13, 148, 136,", "rgba(37, 99, 235,", "rgba(5, 150, 105,", "rgba(79, 70, 229,"];
      
      const palette = isDark ? darkColors : lightColors;
      const baseColor = palette[Math.floor(Math.random() * palette.length)];

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25, // slow, gentle drift
        vy: (Math.random() - 0.5) * 0.25,
        radius,
        alpha: 0, // start hidden to fade in nicely
        targetAlpha: Math.random() * 0.4 + 0.1,
        color: baseColor,
      };
    };

    // Handle resizing correctly using devicePixelRatio
    const handleResize = () => {
      const container = containerRef.current;
      if (!container || !canvas) return;

      const width = container.clientWidth;
      const height = container.clientHeight;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      // Re-initialize or adjust particles
      if (particles.length === 0) {
        for (let i = 0; i < particleCount; i++) {
          particles.push(createParticle(width, height));
        }
      } else {
        // Keep particles in bounds
        particles.forEach(p => {
          if (p.x > width) p.x = Math.random() * width;
          if (p.y > height) p.y = Math.random() * height;
        });
      }
    };

    handleResize();

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Interaction mouse/touch events
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current = {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
          active: true
        };
      }
    };

    const containerEl = containerRef.current;
    if (containerEl) {
      containerEl.addEventListener("mousemove", handleMouseMove);
      containerEl.addEventListener("mouseleave", handleMouseLeave);
      containerEl.addEventListener("touchmove", handleTouchMove, { passive: true });
      containerEl.addEventListener("touchend", handleMouseLeave);
    }

    // Animation Loop
    const draw = () => {
      if (!ctx || !canvas) return;
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, width, height);

      const isDark = isDarkMode();

      // Slow particle updates and connections
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Slowly drift
        p.x += p.vx;
        p.y += p.vy;

        // Fade in
        if (p.alpha < p.targetAlpha) {
          p.alpha += 0.005;
        }

        // Keep inside bounds (wrap around with soft re-spawn)
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Mouse attraction/repulsion: very gentle pull towards cursor
        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            // Soft pull effect
            const force = (180 - dist) / 180;
            p.x += dx * force * 0.01;
            p.y += dy * force * 0.01;
          }
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Draw outer glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha * 0.25})`;
        ctx.fill();

        // Check distance with other particles to draw subtle connection line
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 120) {
            const lineAlpha = (1 - dist / 120) * 0.12 * Math.min(p.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Connect with a line color based on isDark
            ctx.strokeStyle = isDark 
              ? `rgba(99, 102, 241, ${lineAlpha})` 
              : `rgba(79, 70, 229, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (containerEl) {
        containerEl.removeEventListener("mousemove", handleMouseMove);
        containerEl.removeEventListener("mouseleave", handleMouseLeave);
        containerEl.removeEventListener("touchmove", handleTouchMove);
        containerEl.removeEventListener("touchend", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none"
    >
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full opacity-70 md:opacity-95" 
      />
    </div>
  );
}
