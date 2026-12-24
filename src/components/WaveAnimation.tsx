'use client';

import { useEffect, useRef } from 'react';

interface WaveOptions {
  count: number;
  range: { x: number; y: number };
  duration: { min: number; max: number }; // milliseconds
  thickness: number;
  strokeColor: string;
  level: number; // fraction of hero height from bottom
}

const MOBILE_BREAKPOINT = 768;

const getWaveOptions = (viewportWidth: number): WaveOptions => {
  const isMobile = viewportWidth < MOBILE_BREAKPOINT;

  if (isMobile) {
    return {
      count: 9,
      range: { x: 12, y: 24 },
      duration: { min: 1800, max: 3200 },
      thickness: 4,
      strokeColor: '#000000',
      level: 0.08, // lower wave baseline on mobile
    };
  }

  return {
    count: 15,
    range: { x: 20, y: 70 },
    duration: { min: 1600, max: 2800 },
    thickness: 6,
    strokeColor: '#000000',
    level: 0.15, // bottom 15% of viewport
  };
};

export default function WaveAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.clientHeight || window.innerHeight);
    let opt = getWaveOptions(width);

    const random = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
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
      elapsed = 0;
      duration = 0;

      constructor(pos: { x: number; y: number }) {
        this.anchorX = pos.x;
        this.anchorY = pos.y;
        this.x = pos.x + random(-opt.range.x, opt.range.x);
        this.y = pos.y + random(-opt.range.y, opt.range.y);
        this.setTarget();
        this.elapsed = random(0, this.duration);
        this.x = ease(this.elapsed, this.initialX, this.targetX - this.initialX, this.duration);
        this.y = ease(this.elapsed, this.initialY, this.targetY - this.initialY, this.duration);
      }

      setTarget() {
        this.initialX = this.x;
        this.initialY = this.y;
        this.targetX = this.anchorX + random(-opt.range.x, opt.range.x);
        this.targetY = this.anchorY + random(-opt.range.y, opt.range.y);
        this.elapsed = 0;
        this.duration = random(opt.duration.min, opt.duration.max);
      }

      update(dtMs: number) {
        this.elapsed += dtMs;
        const dx = this.targetX - this.x;
        const dy = this.targetY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (this.elapsed >= this.duration || dist <= 0.5) {
          this.x = this.targetX;
          this.y = this.targetY;
          this.setTarget();
        } else {
          this.y = ease(this.elapsed, this.initialY, this.targetY - this.initialY, this.duration);
          this.x = ease(this.elapsed, this.initialX, this.targetX - this.initialX, this.duration);
        }
      }
    }

    let points: Point[] = [];

    const initPoints = () => {
      points = [];
      const totalPoints = opt.count + 3;
      const step = (width + 2 * opt.range.x) / (opt.count - 1);

      for (let g = 0; g < totalPoints; g++) {
        points.push(
          new Point({
            x: step * (g - 1) - opt.range.x,
            y: height - height * opt.level,
          })
        );
      }
    };

    initPoints();

    const handleResize = () => {
      if (!canvas) return;
      const nextWidth = canvas.clientWidth || window.innerWidth;
      const nextHeight = canvas.clientHeight || window.innerHeight;

      // Ignore minor mobile address-bar height jitters when width is unchanged
      if (nextWidth === width && Math.abs(nextHeight - height) < 80) {
        return;
      }

      width = canvas.width = nextWidth;
      height = canvas.height = nextHeight;
      opt = getWaveOptions(width);
      initPoints();
    };

    window.addEventListener('resize', handleResize);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dtMs = Math.min(Math.max(now - lastTime, 0), 50);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Update points
      for (let i = 0; i < points.length; i++) {
        points[i].update(dtMs);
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
        const lastPoint = points[points.length - 1];
        ctx.lineTo(
          Math.max(width + opt.range.x, lastPoint.x) + opt.thickness,
          height + opt.thickness
        );
        ctx.lineTo(
          Math.min(-opt.range.x, points[0].x) - opt.thickness,
          height + opt.thickness
        );
        ctx.closePath();
        ctx.fillStyle = '#000000';
        ctx.fill();
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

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
