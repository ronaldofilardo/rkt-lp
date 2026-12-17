'use client';

interface Props {
  tabIndex: number;
  totalTabs: number;
}

/**
 * Pílula deslizante indicadora da aba ativa.
 * Transita suavemente com cubic-bezier de desaceleração de tênis (--rkt-ease-rally).
 */
export function TabIndicator({ tabIndex, totalTabs }: Props) {
  const widthPct = 100 / (totalTabs || 1);

  return (
    <div
      aria-hidden="true"
      className="tab-indicator pointer-events-none absolute bottom-0 left-0 h-0.5 bg-telemetry-volt transition-transform duration-200 ease-out"
      style={{
        width: `${widthPct}%`,
        transform: `translateX(${tabIndex * 100}%)`,
        boxShadow: '0 0 8px rgba(204,255,0,0.5)',
      }}
    />
  );
}

