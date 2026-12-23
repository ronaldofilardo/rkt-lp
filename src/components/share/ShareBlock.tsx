'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CopyButton } from './CopyButton';
import { ShareToast } from './ShareToast';

const REF_URL = 'https://sistema.rkt-app.com/signup';
const TOAST_DURATION_MS = 2400;

/** Bloco de compartilhamento (#compartilhar): indicação para clube/treinador. */
export function ShareBlock() {
  const [status, setStatus] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && 'share' in navigator);
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const announceStatus = useCallback((nextMessage: string) => {
    setStatus(nextMessage);
    setToastVisible(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastVisible(false), TOAST_DURATION_MS);
  }, []);

  async function handleShare() {
    try {
      await navigator.share({ title: 'RKT Tennis', url: REF_URL });
      announceStatus('Compartilhamento aberto.');
    } catch {
      announceStatus('Compartilhamento cancelado.');
    }
  }

  return (
    <section
      id="compartilhar"
      aria-labelledby="compartilhar-title"
      className="border-b border-telemetry-border/10 bg-telemetry-base px-3 py-12 sm:px-4 md:py-16 lg:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-container">
        <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-telemetry-border/10 bg-telemetry-card p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-telemetry-volt">
            Leve o RKT para o seu clube
          </p>
          <h2
            id="compartilhar-title"
            className="text-xl font-bold text-telemetry-text-primary sm:text-2xl"
          >
            Conhece um treinador ou gestor de academia ou clube?
          </h2>
          <p className="text-sm leading-relaxed text-telemetry-text-muted">
            Compartilhe a demonstração com dados simulados: ele explora as estatísticas de partida em minutos e
            avalia como o registro ponto a ponto se encaixa na metodologia da academia ou clube.
          </p>

          <div className="flex flex-wrap items-center justify-start gap-3">
            <CopyButton onStatusChange={announceStatus} />
            {canShare ? (
              <button
                type="button"
                onClick={handleShare}
                className="rounded-full border border-telemetry-border/20 px-5 py-2.5 text-sm font-semibold text-telemetry-text-primary transition-colors hover:border-telemetry-border/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue"
              >
                Compartilhar
              </button>
            ) : null}
          </div>

          <p role="status" aria-live="polite" className="min-h-5 text-sm text-telemetry-volt">
            {status}
          </p>
        </div>
      </div>
      <ShareToast message={status} visible={toastVisible} />
    </section>
  );
}