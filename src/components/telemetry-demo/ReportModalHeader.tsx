import type { RefObject } from 'react';

interface Props {
  closeButtonRef: RefObject<HTMLButtonElement>;
  onClose: () => void;
}

export function ReportModalHeader({ closeButtonRef, onClose }: Props) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-telemetry-border/10 px-5 py-4">
      <div>
        <p className="font-mono text-xs-extra uppercase tracking-widest text-telemetry-volt">
          Dados reais · Partida demonstrativa
        </p>
        <h2 className="text-sm font-semibold text-telemetry-text-primary">
          Timeline da partida
        </h2>
      </div>
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Fechar relatório"
        className="flex h-8 w-8 items-center justify-center rounded-full text-telemetry-text-muted transition-colors hover:bg-telemetry-elevated hover:text-telemetry-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
