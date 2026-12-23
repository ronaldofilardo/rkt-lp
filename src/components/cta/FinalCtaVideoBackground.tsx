'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Vídeo de fundo da seção Comece agora (#comecar).
 * Carrega sob demanda via IntersectionObserver (economiza 9.9 MB no load inicial)
 * e pausa automaticamente em prefers-reduced-motion: reduce.
 */
export function FinalCtaVideoBackground() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoad || !video || typeof window === 'undefined') return;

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
  }, [shouldLoad]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-telemetry-base"
    >
      <video
        ref={videoRef}
        src={shouldLoad ? '/videos/final-cta-bg.mp4' : undefined}
        autoPlay={shouldLoad}
        loop
        muted
        playsInline
        preload="none"
        className="h-full w-full object-cover object-center opacity-50 blur-[2px] sm:object-contain"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-telemetry-base/88 via-telemetry-base/55 to-telemetry-base/88" />
      <div className="absolute inset-0 bg-gradient-to-b from-telemetry-base/80 via-telemetry-base/45 to-telemetry-base/90" />
    </div>
  );
}
