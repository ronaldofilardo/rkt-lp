import { buildSignupUrl } from '@/config/site.config';
import { CourtLines } from './CourtLines';
import { HeroMatchReplay } from './HeroMatchReplay';
import { Heading, Text } from '@/design-system/typography';
import { MagneticLink } from '@/components/telemetry-ui/MagneticLink';

export function Hero() {
  const signupHero = buildSignupUrl({ origem: 'lp_hero' });

  return (
    <section
      id="hero"
      className="relative min-h-[90dvh] overflow-hidden bg-telemetry-base px-3 py-16 sm:px-4 md:py-24 lg:px-6"
    >
      <CourtLines />

      <div className="relative mx-auto grid max-w-container grid-cols-1 items-start gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:gap-x-8">
        <div className="flex flex-wrap gap-2">
          <span className="hero-chip hero-chip-1 rounded-full border border-telemetry-volt/30 bg-telemetry-volt/10 px-3 py-1 font-mono text-xs uppercase tracking-wide text-telemetry-volt">Acompanhamento ao vivo</span>
          <span className="hero-chip hero-chip-2 rounded-full border border-telemetry-volt/30 bg-telemetry-volt/10 px-3 py-1 font-mono text-xs uppercase tracking-wide text-telemetry-volt">Estatísticas de partida</span>
          <span className="hero-chip hero-chip-3 rounded-full border border-telemetry-volt/30 bg-telemetry-volt/10 px-3 py-1 font-mono text-xs uppercase tracking-wide text-telemetry-volt">Evolução por evidências</span>
        </div>

        <Heading
          as="h1"
          variant="h1"
          color="primary"
          className="tracking-tight md:col-start-1 md:row-start-2 sm:text-5xl lg:text-6xl"
        >
          <span className="block">Você vive o jogo.</span>
          <span className="block">
            O <span className="hero-word-wipe text-telemetry-volt">RKT</span> transforma cada{' '}
            <span className="hero-word-wipe hero-word-wipe-delay text-telemetry-volt">anotação</span> em evolução.
          </span>
        </Heading>

        <Text
          variant="body"
          color="muted"
          as="p"
          className="max-w-md md:col-start-1 md:row-start-3"
        >
          Substitua a impressão subjetiva do pós-jogo por estatísticas de partida e evidências
          claras de rali, pontos de quebra e aproveitamento de saque — para atletas, treinadores e academias de tênis.
        </Text>

        <div className="flex flex-wrap items-center gap-3 md:col-start-1 md:row-start-4">
          <MagneticLink>
            <a
              href={signupHero}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-button inline-block rounded-full bg-telemetry-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-telemetry-blue-light active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue-light"
            >
              Experimentar o RKT
            </a>
          </MagneticLink>
        </div>

        <div className="max-w-lg divide-y divide-telemetry-border/10 rounded-xl border border-telemetry-border/15 bg-telemetry-card/60 backdrop-blur-sm md:col-start-1 md:row-start-5">
          <p className="px-4 py-3 text-sm leading-snug text-telemetry-text-muted">
            <strong className="font-semibold text-telemetry-text-primary">5 partidas sem custos</strong>{' '}
            para atletas, treinadores e anotadores · Sem cartão de crédito.
          </p>
          <div className="space-y-1.5 px-4 py-3">
            <span className="inline-block rounded bg-telemetry-volt/10 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-telemetry-volt">
              ECA Digital · Lei nº 15.211/2025
            </span>
            <p className="text-xs leading-relaxed text-telemetry-text-primary/90 sm:text-sm">
              Partidas privadas por padrão, tutela única e menor exibido como{' '}
              <span className="font-mono text-telemetry-volt">Atleta #XXXXXX</span>.{' '}
              <a
                href="#protecao-menores"
                className="font-semibold text-telemetry-volt underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt"
              >
                Como protegemos ↓
              </a>
            </p>
          </div>
        </div>

        {/* Começa na linha da descrição e cresce dentro do fluxo do Hero. */}
        <div className="relative w-full min-w-0 md:col-start-2 md:row-start-3 md:row-span-3 md:w-auto">
          <HeroMatchReplay />
        </div>
      </div>
    </section>
  );
}
