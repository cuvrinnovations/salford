'use client';

import { useEffect, useRef } from 'react';

export default function WaveAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const opt = {
      count: 15,
      range: { x: 20, y: 70 },
      duration: { min: 25, max: 45 },
      thickness: 6,
      strokeColor: '#000000',
      level: 0.15, // bottom 15% of viewport
    };

    const random = (min: number, max: number) => {
      return Math.floor(Math.random() * (max - min + 1) + min);
    };

    // Quadratic easing in/out function for sine wave mesh
    const ease = (t: number, b: number, c: number, d: number) => {
      let time = t / (d / 2);
      if (time < 1) return (c / 2) * time * time + b;
      time--;
      return (-c / 2) * (time * (time - 2) - 1) + b;
    };

    class Point {
      anchorX: number;
      anchorY: number;
      x: number;
      y: number;
      initialX = 0;
      initialY = 0;
      targetX = 0;
      targetY = 0;
      tick = 0;
      duration = 0;

      constructor(pos: { x: number; y: number }) {
        this.anchorX = pos.x;
        this.anchorY = pos.y;
        this.x = pos.x;
        this.y = pos.y;
        this.setTarget();
      }

      setTarget() {
        this.initialX = this.x;
        this.initialY = this.y;
        this.targetX = this.anchorX + random(0, 2 * opt.range.x) - opt.range.x;
        this.targetY = this.anchorY + random(0, 2 * opt.range.y) - opt.range.y;
        this.tick = 0;
        this.duration = random(opt.duration.min, opt.duration.max);
      }

      update() {
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (Math.abs(dist) <= 0.5 || this.tick >= this.duration) {
          this.setTarget();
        } else {
          this.y = ease(this.tick, this.initialY, this.targetY - this.initialY, this.duration);
          this.x = ease(this.tick, this.initialX, this.targetX - this.initialX, this.duration);
          this.tick++;
        }
      }
    }

    let points: Point[] = [];

    const initPoints = () => {
      points = [];
      const totalPoints = opt.count + 2;
      const step = (width + 2 * opt.range.x) / (opt.count - 1);

      for (let g = totalPoints; g > 0; g--) {
        points.push(
          new Point({
            x: step * (g - 1) - opt.range.x,
            y: height - height * opt.level,
          })
        );
      }
      // Reverse so points go left to right
      points.reverse();
    };

    initPoints();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initPoints();
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update points
      for (let i = 0; i < points.length; i++) {
        points[i].update();
      }

      // Draw quadratic curve wave filled with black downwards
      ctx.beginPath();
      ctx.lineJoin = 'round';
      ctx.lineWidth = opt.thickness;
      ctx.strokeStyle = opt.strokeColor;

      if (points.length > 0) {
        ctx.moveTo(points[0].x, points[0].y);

        for (let i = 0; i < points.length - 1; i++) {
          const midX = (points[i].x + points[i + 1].x) / 2;
          const midY = (points[i].y + points[i + 1].y) / 2;
          ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
        }

        // Close path down to bottom corners and fill black
        ctx.lineTo(width + opt.range.x + opt.thickness, height + opt.thickness);
        ctx.lineTo(-opt.range.x - opt.thickness, height + opt.thickness);
        ctx.closePath();
        ctx.fillStyle = '#000000';
        ctx.fill();
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="wave"
      className="absolute bottom-0 left-0 w-full h-full pointer-events-none z-10"
      style={{ display: 'block' }}
    />
  );
}
