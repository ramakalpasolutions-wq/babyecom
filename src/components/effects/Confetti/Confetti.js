'use client';

/**
 * Confetti - Celebration confetti burst effect
 * Used on order success, newsletter signup, achievements
 * Renders canvas-based confetti particles with physics
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';

// Confetti particle class
class ConfettiParticle {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.x = options.x || Math.random() * canvas.width;
    this.y = options.y || -10;
    this.w = options.w || Math.random() * 10 + 5;
    this.h = options.h || Math.random() * 6 + 3;
    this.color = options.color || this.randomColor();
    this.shape = options.shape || this.randomShape();
    this.gravity = options.gravity || 0.3;
    this.drag = options.drag || 0.02;
    this.vx = options.vx || (Math.random() - 0.5) * 15;
    this.vy = options.vy || Math.random() * -20 - 10;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 10;
    this.opacity = 1;
    this.fadeRate = options.fadeRate || 0.005;
    this.wobble = Math.random() * 10;
    this.wobbleSpeed = Math.random() * 0.1 + 0.05;
    this.scale = options.scale || 1;
  }

  randomColor() {
    const colors = [
      '#FF6B9D', // Pink
      '#6C5CE7', // Purple
      '#FECA57', // Yellow
      '#00D2A0', // Green
      '#FF9F43', // Orange
      '#54A0FF', // Blue
      '#FF6B6B', // Red
      '#A29BFE', // Light purple
      '#FDCB6E', // Light yellow
      '#81ECEC', // Cyan
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  randomShape() {
    const shapes = ['rect', 'circle', 'star', 'heart', 'triangle'];
    return shapes[Math.floor(Math.random() * shapes.length)];
  }

  update() {
    // Apply physics
    this.vy += this.gravity;
    this.vx *= (1 - this.drag);
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotationSpeed;
    this.wobble += this.wobbleSpeed;
    this.opacity -= this.fadeRate;

    // Wobble effect
    this.x += Math.sin(this.wobble) * 0.5;

    return this.opacity > 0 && this.y < this.canvas.height + 50;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.scale(this.scale, this.scale);

    switch (this.shape) {
      case 'rect':
        ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
        break;

      case 'circle':
        ctx.beginPath();
        ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'star':
        this.drawStar(ctx, 0, 0, 5, this.w / 2, this.w / 4);
        break;

      case 'heart':
        this.drawHeart(ctx, 0, 0, this.w / 2);
        break;

      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(0, -this.w / 2);
        ctx.lineTo(-this.w / 2, this.w / 2);
        ctx.lineTo(this.w / 2, this.w / 2);
        ctx.closePath();
        ctx.fill();
        break;

      default:
        ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
    }

    ctx.restore();
  }

  drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(
        cx + Math.cos(rot) * outerRadius,
        cy + Math.sin(rot) * outerRadius
      );
      rot += step;
      ctx.lineTo(
        cx + Math.cos(rot) * innerRadius,
        cy + Math.sin(rot) * innerRadius
      );
      rot += step;
    }

    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
  }

  drawHeart(ctx, cx, cy, size) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + size / 4);
    ctx.bezierCurveTo(cx, cy, cx - size / 2, cy, cx - size / 2, cy + size / 4);
    ctx.bezierCurveTo(
      cx - size / 2,
      cy + size / 2,
      cx,
      cy + (size * 3) / 4,
      cx,
      cy + size
    );
    ctx.bezierCurveTo(
      cx,
      cy + (size * 3) / 4,
      cx + size / 2,
      cy + size / 2,
      cx + size / 2,
      cy + size / 4
    );
    ctx.bezierCurveTo(cx + size / 2, cy, cx, cy, cx, cy + size / 4);
    ctx.fill();
  }
}

export default function Confetti({
  active = false,
  duration = 5000,
  particleCount = 150,
  spread = 360,
  origin = { x: 0.5, y: 0.5 },
  gravity = 0.3,
  drift = 0,
  colors,
  shapes,
  onComplete,
  continuous = false,
  zIndex = 9999,
  className = '',
}) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);
  const timerRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Check reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const createParticles = useCallback(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    const originX = canvas.width * origin.x;
    const originY = canvas.height * origin.y;

    const newParticles = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (spread / 360) * Math.PI * 2 * Math.random();
      const velocity = Math.random() * 20 + 5;

      const particle = new ConfettiParticle(canvas, {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * velocity + drift,
        vy: Math.sin(angle) * velocity * -1,
        gravity,
        color: colors
          ? colors[Math.floor(Math.random() * colors.length)]
          : undefined,
        shape: shapes
          ? shapes[Math.floor(Math.random() * shapes.length)]
          : undefined,
      });

      newParticles.push(particle);
    }

    particlesRef.current = [...particlesRef.current, ...newParticles];
  }, [particleCount, spread, origin, gravity, drift, colors, shapes]);

  const animate = useCallback(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particlesRef.current = particlesRef.current.filter((particle) => {
      const alive = particle.update();
      if (alive) {
        particle.draw(ctx);
      }
      return alive;
    });

    if (particlesRef.current.length > 0 || continuous) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      // All particles gone
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      onComplete?.();
    }
  }, [continuous, onComplete]);

  // Handle canvas resize
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [mounted]);

  // Start/stop confetti
  useEffect(() => {
    if (!active || prefersReducedMotion || !mounted) return;

    createParticles();

    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(animate);
    }

    if (!continuous && duration > 0) {
      timerRef.current = setTimeout(() => {
        // Stop creating new particles; let existing ones fade
      }, duration);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [active, prefersReducedMotion, mounted, createParticles, animate, continuous, duration]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      particlesRef.current = [];
    };
  }, []);

  if (!mounted || prefersReducedMotion) return null;

  const canvasElement = (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex,
      }}
      aria-hidden="true"
    />
  );

  return createPortal(canvasElement, document.body);
}

/**
 * Preset confetti configurations
 */
export const confettiPresets = {
  celebration: {
    particleCount: 200,
    spread: 360,
    gravity: 0.25,
    duration: 6000,
    origin: { x: 0.5, y: 0.4 },
  },
  fireworks: {
    particleCount: 100,
    spread: 360,
    gravity: 0.4,
    duration: 3000,
    origin: { x: 0.5, y: 0.5 },
    shapes: ['circle', 'star'],
  },
  rain: {
    particleCount: 80,
    spread: 180,
    gravity: 0.15,
    duration: 8000,
    origin: { x: 0.5, y: 0 },
    drift: 0.5,
  },
  burst: {
    particleCount: 60,
    spread: 45,
    gravity: 0.5,
    duration: 2000,
  },
  babyShower: {
    particleCount: 150,
    spread: 360,
    gravity: 0.2,
    duration: 5000,
    colors: ['#FF6B9D', '#FECA57', '#A29BFE', '#81ECEC', '#FFB8D0'],
    shapes: ['heart', 'star', 'circle'],
    origin: { x: 0.5, y: 0.3 },
  },
};