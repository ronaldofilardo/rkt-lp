'use client';

import { useEffect, useRef } from 'react';

/**
 * Vídeo de fundo da seção Comece agora (#comecar).
 * Mantém responsividade sem corte lateral no desktop e pausa automaticamente
 * quando prefers-reduced-motion: reduce estiver ativo.
 */
export function FinalCtaVideoBackground() {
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
        src="/videos/final-cta-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover object-center opacity-50 blur-[2px] sm:object-contain"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-telemetry-base/88 via-telemetry-base/55 to-telemetry-base/88" />
      <div className="absolute inset-0 bg-gradient-to-b from-telemetry-base/80 via-telemetry-base/45 to-telemetry-base/90" />
    </div>
  );
}
