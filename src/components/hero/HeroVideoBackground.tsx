'use client';

import { useEffect, useRef } from 'react';

/**
 * Vídeo de fundo borrado da dobra do Hero.
 * Usa object-contain no desktop (com vinheta lateral) para não cortar as
 * laterais em telas largas, e object-cover no mobile para manter preenchimento
 * sem faixas duras. Pausa automaticamente em prefers-reduced-motion.
 */
export function HeroVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === 'undefined') return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPlayback = () => {
      if (mq.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncPlayback();
    mq.addEventListener?.('change', syncPlayback);
    return () => mq.removeEventListener?.('change', syncPlayback);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-telemetry-base"
    >
      <video
        ref={videoRef}
        src="/videos/hero-court.mp4"
        poster="/images/audience-court-bg.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover object-center opacity-55 blur-[3px] sm:object-contain"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-telemetry-base/85 via-transparent to-telemetry-base/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-telemetry-base/80 via-telemetry-base/45 to-telemetry-base/90" />
    </div>
  );
}
