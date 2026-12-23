'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface PillInset {
  clipPath: string;
  ready: boolean;
}

/**
 * Mede o botão ativo dentro de um container relativo e retorna um clip-path
 * de pílula (inset ... round 9999px), evitando animar width/left e sem
 * distorcer o border-radius com scaleX.
 */
export function useSlidingPill(activeIndex: number, insetPadding = 4) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillState, setPillState] = useState<PillInset>({
    clipPath: 'inset(0 100% 0 0 round 9999px)',
    ready: false,
  });

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeButton = buttonRefs.current[activeIndex];
    if (!container || !activeButton) return;

    const innerWidth = container.clientWidth - insetPadding * 2;
    if (innerWidth <= 0) return;

    const leftOffset = Math.max(0, activeButton.offsetLeft - insetPadding);
    const rightOffset = Math.max(
      0,
      container.clientWidth - (activeButton.offsetLeft + activeButton.offsetWidth) - insetPadding,
    );

    setPillState({
      clipPath: `inset(0 ${rightOffset}px 0 ${leftOffset}px round 9999px)`,
      ready: true,
    });
  }, [activeIndex, insetPadding]);

  useEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [measure]);

  const registerButton = useCallback(
    (index: number) => (element: HTMLButtonElement | null) => {
      buttonRefs.current[index] = element;
    },
    [],
  );

  return { containerRef, registerButton, pillState };
}
