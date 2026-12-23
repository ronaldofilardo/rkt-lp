'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AUDIENCE_CARDS } from '@/data/audience.data';
import { buildSignupUrl } from '@/config/site.config';

/**
 * Grade de cards transparentes em formato de ficheiro sobre a imagem da quadra.
 * Cards fora de foco mantêm baixa opacidade/blur para revelar a quadra ao fundo;
 * ao focar ou passar o cursor, o ficheiro se destaca com superfície nítida.
 */
export function AudienceFolderGrid() {
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  return (
    <div className="reveal reveal-delay-1 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {AUDIENCE_CARDS.map((card, index) => {
        const isFocused = focusedIndex === index;
        const bodyTone = isFocused
          ? 'border-telemetry-volt/55 bg-telemetry-card/90 shadow-telemetry-volt backdrop-blur-md -translate-y-1'
          : 'border-telemetry-border/20 bg-telemetry-base/30 backdrop-blur-[1.5px] hover:border-telemetry-volt/45';
        const tabTone = isFocused
          ? 'border-telemetry-volt/55 bg-telemetry-volt text-black'
          : 'border-telemetry-border/20 bg-telemetry-base/45 text-telemetry-volt backdrop-blur-sm';

        return (
          <article
            key={card.id}
            onMouseEnter={() => setFocusedIndex(index)}
            onMouseLeave={() => setFocusedIndex(null)}
            onFocusCapture={() => setFocusedIndex(index)}
            onBlurCapture={() => setFocusedIndex(null)}
            className="group flex h-full flex-col"
            aria-label={`Perfil ${card.title}`}
          >
            <div className="flex items-end justify-between pr-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 px-3 py-1 font-mono text-xs-extra font-semibold uppercase tracking-widest transition-colors duration-200 ${tabTone}`}
              >
                <span>0{index + 1}</span>
                <span>{card.title}</span>
              </span>
            </div>

            <div
              className={`audience-folder-card flex flex-1 flex-col gap-3 rounded-b-2xl rounded-tr-2xl border p-5 ${bodyTone}`}
            >
              <p className="font-mono text-xs-extra uppercase tracking-widest text-telemetry-volt">
                O que você resolve
              </p>
              <p className="text-sm leading-relaxed text-telemetry-text-primary">
                {card.answer}
              </p>
              <p className="border-t border-telemetry-border/15 pt-3 text-xs leading-relaxed text-telemetry-text-muted">
                {card.question}
              </p>

              <div className="mt-auto space-y-2 pt-3">
                <a
                  href={buildSignupUrl({ perfil: card.profile, origem: 'lp_audience' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full border border-telemetry-border/25 bg-telemetry-base/60 px-4 py-2 text-center text-xs font-semibold text-telemetry-text-primary transition-colors hover:border-telemetry-volt/60 hover:text-telemetry-volt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt"
                >
                  {card.ctaLabel}
                </a>
                {card.path ? (
                  <Link
                    href={card.path}
                    className="block text-center font-mono text-xs-extra uppercase tracking-widest text-telemetry-volt underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue"
                  >
                    Página dedicada →
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
