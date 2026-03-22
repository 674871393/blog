"use client";

import React, { useEffect, useRef } from "react";

/**
 * Procedurally grows a background orchid (similar to Anthony Fu's Plum)
 */
export default function OrchidGrow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const init = () => {
      // 设置画布尺寸以匹配窗口
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
      const color = theme === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;

      // 起始位置：右侧和底部边缘
      const starts = [
        { x: canvas.width * 0.9, y: canvas.height, angle: -Math.PI / 2 },
        { x: canvas.width, y: canvas.height * 0.7, angle: -Math.PI * 0.75 },
      ];

      const steps: (() => void)[] = [];

      const step = (x: number, y: number, angle: number, depth: number) => {
        if (depth <= 0) return;

        // 更长、更优雅的枝条段
        const length = Math.random() * 20 + 15;
        const nx = x + Math.cos(angle) * length;
        const ny = y + Math.sin(angle) * length;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        const schedule = () => {
          // 极低的分枝概率，营造极简、清透的视觉效果
          if (Math.random() < 0.12) {
            step(nx, ny, angle + (Math.random() - 0.5) * 1.5, depth - 1);
          }
          if (Math.random() < 0.04) {
            step(nx, ny, angle + (Math.random() - 0.5) * 2.5, depth - 1);
          }

          // 主干生长：带有轻微随机偏移和重力诱发的向下趋势
          const newAngle = angle + (Math.random() - 0.5) * 0.15 + 0.05;
          step(nx, ny, newAngle, depth - 1);

          // 随机点缀极简的花芽或露珠节点
          if (depth < 20 && Math.random() < 0.03) {
            ctx.fillStyle = theme === "dark" ? "rgba(255, 255, 255, 0.04)" : "rgba(0, 0, 0, 0.04)";
            ctx.beginPath();
            ctx.arc(nx, ny, 1 + Math.random() * 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        };

        steps.push(schedule);
      };

      // 启动起始点的生长 - 调整了起始深度以控制总长度
      starts.forEach(s => step(s.x, s.y, s.angle, 35));

      // 使用 requestAnimationFrame 实现平滑、可见的生长过程
      const frame = () => {
        if (steps.length === 0) return;
        const currentSteps = steps.splice(0, 40); // 每帧绘制 40 个片段
        currentSteps.forEach(s => s());
        requestAnimationFrame(frame);
      };

      frame();
    };

    init();

    // 窗口尺寸调整时重新初始化
    window.addEventListener("resize", init);
    return () => window.removeEventListener("resize", init);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[-2] opacity-50 transition-opacity duration-1000"
      style={{ filter: "blur(0.5px)" }}
    />
  );
}
