'use client';

import Image from 'next/image';
import { useReportModalDialog } from '@/hooks/useReportModalDialog';
import { ReportModalFooter } from './ReportModalFooter';
import { ReportModalHeader } from './ReportModalHeader';

interface Props {
  onClose: () => void;
}

export function ReportModal({ onClose }: Props) {
  const { closeButtonRef, ctaButtonRef } = useReportModalDialog(onClose);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Relatório da partida demonstrativa"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar relatório"
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        style={{ animation: 'tab-fade-in var(--rkt-dur-base) var(--rkt-ease-rally) both' }}
      />
      <div
        className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-telemetry-border/10 bg-telemetry-card shadow-telemetry-float"
        style={{ animation: 'reveal-up var(--rkt-dur-slow) var(--rkt-ease-rally) both' }}
      >
        <ReportModalHeader closeButtonRef={closeButtonRef} onClose={onClose} />
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Image
            src="/timeline-RKTapp.png"
            alt="Timeline completa da partida demonstrativa registrada no RKT"
            width={1200}
            height={2400}
            className="w-full"
            priority
            sizes="(max-width: 672px) 100vw, 672px"
          />
        </div>
        <ReportModalFooter ctaButtonRef={ctaButtonRef} />
      </div>
    </div>
  );
}
