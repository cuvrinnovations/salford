'use client';

import { useEffect, useRef } from 'react';

interface WaveAnimationProps {
  className?: string;
  opacity?: number;
}

export default function WaveAnimation({ className = '', opacity = 1 }: WaveAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Mouse influence
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      targetMouseY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Multi-harmonic wave configurations matching Blackex / sine-waves.js style
    const waves = [
      {
        timeModifier: 0.015,
        lineWidth: 1.8,
        amplitude: 55,
        wavelength: 0.004,
        color: 'rgba(255, 255, 255, 0.75)',
        phase: 0,
      },
      {
        timeModifier: 0.022,
        lineWidth: 1.2,
        amplitude: 85,
        wavelength: 0.003,
        color: 'rgba(255, 255, 255, 0.45)',
        phase: 1.5,
      },
      {
        timeModifier: 0.012,
        lineWidth: 1.0,
        amplitude: 110,
        wavelength: 0.002,
        color: 'rgba(255, 255, 255, 0.3)',
        phase: 3.0,
      },
      {
        timeModifier: 0.028,
        lineWidth: 1.5,
        amplitude: 40,
        wavelength: 0.006,
        color: 'rgba(255, 255, 255, 0.55)',
        phase: 4.5,
      },
      {
        timeModifier: 0.008,
        lineWidth: 0.8,
        amplitude: 130,
        wavelength: 0.0018,
        color: 'rgba(255, 255, 255, 0.2)',
        phase: 2.2,
      },
    ];

    let step = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse follow
      mouseY += (targetMouseY - mouseY) * 0.05;
      const centerY = height * 0.55 + (mouseY - height * 0.55) * 0.15;

      step += 1;

      // Draw each intertwined wave
      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.lineWidth = wave.lineWidth;
        ctx.strokeStyle = wave.color;

        const currentPhase = wave.phase + step * wave.timeModifier;

        for (let x = 0; x <= width; x += 3) {
          // Multi-harmonic compound sine wave for natural organic flow
          const y =
            centerY +
            Math.sin(x * wave.wavelength + currentPhase) * wave.amplitude +
            Math.sin(x * wave.wavelength * 0.5 + currentPhase * 0.7) * (wave.amplitude * 0.35);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-10 w-full h-full ${className}`}
      style={{ opacity }}
    />
  );
}
