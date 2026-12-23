import { MagneticLink } from '@/components/telemetry-ui/MagneticLink';

interface HeroActionsProps {
  signupUrl: string;
  primaryClassName: string;
}

/**
 * Par de ações do Hero: botão primário tátil (sheen + seta com mola)
 * e âncora secundária discreta para a seção de telemetria.
 */
export function HeroActions({ signupUrl, primaryClassName }: HeroActionsProps) {
  return (
    <div className="hero-cta-group flex flex-wrap items-center gap-3 md:col-start-1 md:row-start-4">
      <MagneticLink>
        <a
          href={signupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${primaryClassName} inline-flex items-center gap-2 rounded-full border border-white/20 bg-telemetry-blue px-6 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt`}
        >
          <span>Experimentar o RKT</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="hero-cta-arrow h-4 w-4 shrink-0"
          >
            <path
              d="M3 8h10m0 0-3.5-3.5M13 8l-3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </MagneticLink>

      <a
        href="#como-funciona"
        className="inline-flex items-center rounded-full border border-telemetry-border/25 bg-telemetry-card/35 px-5 py-3 text-sm font-semibold text-telemetry-text-primary backdrop-blur-md transition-colors duration-200 ease-out hover:border-telemetry-volt/50 hover:text-telemetry-volt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue"
      >
        Como funciona
      </a>
    </div>
  );
}
