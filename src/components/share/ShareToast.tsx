'use client';

interface ShareToastProps {
  message: string;
  visible: boolean;
}

/**
 * Toast visual flutuante para feedback de compartilhamento.
 * Mantém aria-hidden="true" para não duplicar o anúncio da live region de ShareBlock.
 */
export function ShareToast({ message, visible }: ShareToastProps) {
  if (!message) return null;

  return (
    <div
      aria-hidden="true"
      className={`share-toast pointer-events-none fixed bottom-6 left-1/2 z-[90] inline-flex items-center gap-2 rounded-full border border-telemetry-volt/45 bg-telemetry-card px-4 py-2.5 text-sm font-semibold text-telemetry-text-primary shadow-telemetry-volt ${
        visible ? 'share-toast-visible' : 'share-toast-hidden'
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-telemetry-volt" />
      <span>{message}</span>
    </div>
  );
}
