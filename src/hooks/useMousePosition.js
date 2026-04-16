/* ============================================
   Hook: useMousePosition
   Tracks mouse position with smooth lerp
   interpolation for fluid cursor animations
   ============================================ */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * @param {number} lerp - Interpolation factor (0-1). Lower = smoother/slower
 * @param {boolean} smooth - Enable lerp smoothing
 * @returns {{ x, y, smoothX, smoothY, velocityX, velocityY, isMoving }}
 */
export default function useMousePosition(lerp = 0.15, smooth = true) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  const prevPosition = useRef({ x: 0, y: 0 });
  const animationFrame = useRef(null);
  const smoothRef = useRef({ x: 0, y: 0 });
  const moveTimeout = useRef(null);

  // Handle raw mouse movement
  const handleMouseMove = useCallback((e) => {
    const newX = e.clientX;
    const newY = e.clientY;

    // Calculate velocity
    const vx = newX - prevPosition.current.x;
    const vy = newY - prevPosition.current.y;

    prevPosition.current = { x: newX, y: newY };

    setPosition({ x: newX, y: newY });
    setVelocity({ x: vx, y: vy });
    setIsMoving(true);

    // Clear previous timeout
    if (moveTimeout.current) {
      clearTimeout(moveTimeout.current);
    }

    // Set isMoving to false after 150ms of no movement
    moveTimeout.current = setTimeout(() => {
      setIsMoving(false);
      setVelocity({ x: 0, y: 0 });
    }, 150);
  }, []);

  // Smooth interpolation loop
  useEffect(() => {
    if (!smooth) return;

    const animate = () => {
      // Lerp formula: current + (target - current) * lerp
      smoothRef.current.x += (position.x - smoothRef.current.x) * lerp;
      smoothRef.current.y += (position.y - smoothRef.current.y) * lerp;

      setSmoothPosition({
        x: smoothRef.current.x,
        y: smoothRef.current.y,
      });

      animationFrame.current = requestAnimationFrame(animate);
    };

    animationFrame.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [position.x, position.y, lerp, smooth]);

  // Add event listener
  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (moveTimeout.current) {
        clearTimeout(moveTimeout.current);
      }
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [handleMouseMove]);

  return {
    x: position.x,
    y: position.y,
    smoothX: smooth ? smoothPosition.x : position.x,
    smoothY: smooth ? smoothPosition.y : position.y,
    velocityX: velocity.x,
    velocityY: velocity.y,
    isMoving,
  };
}