import Image from 'next/image';
import Link from 'next/link';
import { CardSpotlight } from '@/components/telemetry-ui/CardSpotlight';
import {
  MINOR_PROTECTION_LINKS,
  MINOR_PROTECTION_PROOFS,
  MINOR_PROTECTION_SECTION,
} from '@/data/minor-protection.data';

export function MinorProtectionSection() {
  return (
    <section
      id={MINOR_PROTECTION_SECTION.id}
      aria-labelledby="protecao-menores-title"
      className="border-b border-telemetry-border/10 bg-telemetry-base px-3 py-12 sm:px-4 md:py-16 lg:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-container space-y-8">
        <header className="reveal space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-telemetry-volt">
            {MINOR_PROTECTION_SECTION.eyebrow}
          </p>
          <h2
            id="protecao-menores-title"
            className="text-2xl font-bold text-telemetry-text-primary sm:text-3xl"
          >
            {MINOR_PROTECTION_SECTION.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-telemetry-text-muted sm:text-base">
            {MINOR_PROTECTION_SECTION.subtitle}
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="reveal relative aspect-[16/10] overflow-hidden rounded-2xl border border-telemetry-border/15 bg-telemetry-card lg:aspect-auto lg:min-h-[320px]">
            <Image
              src="/images/minor-protection-court.webp"
              alt="Responsável conversando com criança atleta de tênis na quadra de saibro"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {MINOR_PROTECTION_PROOFS.map((proof, i) => (
              <CardSpotlight key={proof.id} className="h-full">
                <article
                  className={`reveal reveal-delay-${Math.min(i, 3)} h-full rounded-2xl border border-telemetry-border/10 bg-telemetry-card p-5 sm:p-6`}
                >
                  <h3 className="text-base font-semibold text-telemetry-text-primary">
                    {proof.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-telemetry-text-muted">
                    {proof.description}
                  </p>
                </article>
              </CardSpotlight>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-medium">
          {MINOR_PROTECTION_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-telemetry-volt underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt"
            >
              {link.label} →
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
