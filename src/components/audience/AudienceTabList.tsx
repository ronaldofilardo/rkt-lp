'use client';

import { AUDIENCE_CARDS } from '@/data/audience.data';
import { useSlidingPill } from '@/hooks/useSlidingPill';

interface AudienceTabListProps {
  activeTab: number;
  setActiveTab: (index: number) => void;
}

/**
 * Lista horizontal de abas com pílula deslizante via clip-path dentro de um
 * wrapper interno relativo, preservando o alinhamento no scroll mobile.
 */
export function AudienceTabList({ activeTab, setActiveTab }: AudienceTabListProps) {
  const { containerRef, registerButton, pillState } = useSlidingPill(activeTab, 0);

  return (
    <div
      role="tablist"
      aria-label="Perfis do RKT"
      className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div ref={containerRef} className="relative inline-flex gap-2">
        <span
          aria-hidden="true"
          className="sliding-pill pointer-events-none absolute inset-0 rounded-full bg-telemetry-volt shadow-[0_0_0_1px_rgba(204,255,0,0.3)]"
          style={{
            clipPath: pillState.clipPath,
            opacity: pillState.ready ? 1 : 0,
          }}
        />
        {AUDIENCE_CARDS.map((card, index) => {
          const isActive = activeTab === index;
          return (
            <button
              key={card.id}
              ref={registerButton(index)}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${card.id}`}
              id={`tab-${card.id}`}
              onClick={() => setActiveTab(index)}
              className={`relative z-10 min-h-[44px] min-w-[120px] flex-shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue ${
                isActive
                  ? pillState.ready
                    ? 'text-black'
                    : 'bg-telemetry-volt text-black shadow-[0_0_0_1px_rgba(204,255,0,0.3)]'
                  : 'border border-telemetry-border/10 bg-telemetry-card text-telemetry-text-primary hover:border-telemetry-border/30'
              }`}
            >
              {card.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
