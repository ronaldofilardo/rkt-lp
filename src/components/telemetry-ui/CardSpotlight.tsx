'use client';

import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';

interface CardSpotlightProps {
  children: ReactNode;
  className?: string;
}

function supportsPointerSpotlight(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return hasFinePointer && !prefersReduced;
}

export function CardSpotlight({ children, className = '' }: CardSpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function updateSpotlight(event: MouseEvent<HTMLDivElement>) {
    const container = containerRef.current;
    if (!container || !supportsPointerSpotlight()) return;

    const rect = container.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      container.style.setProperty('--spot-x', `${offsetX.toFixed(1)}px`);
      container.style.setProperty('--spot-y', `${offsetY.toFixed(1)}px`);
    });
  }

  function clearSpotlight() {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={updateSpotlight}
      onMouseLeave={clearSpotlight}
      className={`card-spotlight relative overflow-hidden rounded-2xl ${className}`.trim()}
    >
      {children}
    </div>
  );
}
