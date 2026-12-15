'use client';

import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';

interface MagneticLinkProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

function canAnimatePointer(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return hasFinePointer && !prefersReduced;
}

export function MagneticLink({
  children,
  className = '',
  strength = 0.18,
  maxOffset = 6,
}: MagneticLinkProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function pullTowardPointer(event: MouseEvent<HTMLSpanElement>) {
    const wrapper = wrapperRef.current;
    if (!wrapper || !canAnimatePointer()) return;

    const rect = wrapper.getBoundingClientRect();
    const rawX = (event.clientX - rect.left - rect.width / 2) * strength;
    const rawY = (event.clientY - rect.top - rect.height / 2) * strength;
    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, rawX));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, rawY));

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      wrapper.style.transition = 'none';
      wrapper.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
    });
  }

  function resetPosition() {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    wrapper.style.transition = '';
    wrapper.style.transform = '';
  }

  return (
    <span
      ref={wrapperRef}
      onMouseMove={pullTowardPointer}
      onMouseLeave={resetPosition}
      className={`magnetic-wrap inline-block will-change-transform ${className}`.trim()}
    >
      {children}
    </span>
  );
}
