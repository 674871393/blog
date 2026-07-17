"use client";

import React, { useEffect, useRef } from "react";

/**
 * Interactive dot matrix background component with spring physics.
 * Replaces the static/procedural flower background with a premium interactive dot grid.
 */
export default function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    interface Dot {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      phase: number;
    }

    let dots: Dot[] = [];
    const spacing = 36; // spacing between dots in pixels
    const forceRadius = 120; // radius of mouse interaction
    const ease = 0.08; // spring constant

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = i * spacing;
          const by = j * spacing;
          dots.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            radius: 1, // base radius
            phase: Math.random() * Math.PI * 2, // random phase for organic waving
          });
        }
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      // Define colors based on active theme
      const dotColor = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.06)";
      
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mActive = mouseRef.current.active;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        
        // 1. Natural gentle movement (organic breeze/breathing)
        const offset = Math.sin(time * 0.0015 + dot.phase) * 1.5;
        const targetX = dot.baseX + offset;
        const targetY = dot.baseY + Math.cos(time * 0.002 + dot.phase) * 1.5;

        // 2. Mouse interaction (spring repulsion)
        let dx = targetX - dot.x;
        let dy = targetY - dot.y;
        
        if (mActive) {
          const mdx = dot.x - mx;
          const mdy = dot.y - my;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          
          if (dist < forceRadius) {
            const force = (forceRadius - dist) / forceRadius;
            const angle = Math.atan2(mdy, mdx);
            
            // Push dots away from mouse pointer
            const pushX = Math.cos(angle) * force * 16;
            const pushY = Math.sin(angle) * force * 16;
            
            dx += pushX;
            dy += pushY;
          }
        }

        // 3. Update physics using spring model with damping
        dot.vx += dx * ease;
        dot.vy += dy * ease;
        dot.vx *= 0.82; // damping factor
        dot.vy *= 0.82;

        dot.x += dot.vx;
        dot.y += dot.vy;

        // 4. Calculate visual parameters (radius and color based on mouse distance)
        let currentRadius = dot.radius;
        let currentFill = dotColor;

        if (mActive) {
          const mdx = dot.x - mx;
          const mdy = dot.y - my;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (dist < forceRadius) {
            const ratio = (forceRadius - dist) / forceRadius;
            // Near dots become slightly larger and more visible
            currentRadius = dot.radius + ratio * 1.5;
            currentFill = isDark 
              ? `rgba(255, 255, 255, ${0.08 + ratio * 0.17})` 
              : `rgba(0, 0, 0, ${0.06 + ratio * 0.12})`;
          }
        }

        ctx.fillStyle = currentFill;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    init();
    draw(0);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
        mouseRef.current.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", init);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[-2] opacity-70 transition-opacity duration-1000"
    />
  );
}
