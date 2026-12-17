import type { RefObject } from 'react';
import { buildSignupUrl } from '@/config/site.config';

const SIGNUP_URL = buildSignupUrl({ origem: 'lp_relatorio' });

interface Props {
  ctaButtonRef: RefObject<HTMLAnchorElement>;
}

export function ReportModalFooter({ ctaButtonRef }: Props) {
  return (
    <div className="shrink-0 border-t border-telemetry-border/10 bg-telemetry-card px-5 py-4">
      <p className="mb-3 text-sm text-telemetry-text-muted">
        Cada partida registrada no RKT gera esta timeline automaticamente.
      </p>
      <a
        ref={ctaButtonRef}
        href={SIGNUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-telemetry-volt px-5 py-2.5 font-mono text-sm font-semibold text-telemetry-base transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt"
      >
        Criar conta sem custos
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  );
}
