'use client';

interface Props {
  tabIndex: number;
  totalTabs: number;
}

/**
 * Pílula deslizante indicadora da aba ativa.
 * Transita com curva de quique curto (--rkt-ease-bounce).
 */
export function TabIndicator({ tabIndex, totalTabs }: Props) {
  const widthPct = 100 / (totalTabs || 1);

  return (
    <div
      aria-hidden="true"
      className="tab-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 bg-telemetry-volt"
      style={{
        width: `${widthPct}%`,
        transform: `translateX(${tabIndex * 100}%)`,
        transition: 'transform var(--rkt-dur-base) var(--rkt-ease-bounce)',
        boxShadow: '0 0 8px rgba(204,255,0,0.5)',
      }}
    />
  );
}

