import { CardSpotlight } from '@/components/telemetry-ui/CardSpotlight';
import { KEY_TAKEAWAYS, KEY_TAKEAWAYS_TITLE } from '@/data/key-takeaways.data';

export function KeyTakeaways() {
  return (
    <section
      id="key-takeaways"
      aria-labelledby="key-takeaways-title"
      className="flex h-full min-w-0 flex-col gap-3"
    >
      <header>
        <h2
          id="key-takeaways-title"
          className="font-mono text-xs font-semibold uppercase tracking-widest text-telemetry-volt"
        >
          {KEY_TAKEAWAYS_TITLE}
        </h2>
      </header>
      <CardSpotlight className="flex flex-1 flex-col">
        <div className="reveal flex flex-1 flex-col rounded-2xl border border-telemetry-border/20 bg-telemetry-card/65 p-5 backdrop-blur-md sm:p-6">
          <ul className="space-y-2.5">
            {KEY_TAKEAWAYS.map((item, i) => (
              <li
                key={item}
                className={`reveal reveal-delay-${Math.min(i, 3)} flex gap-3 text-sm leading-relaxed text-telemetry-text-primary/90 sm:text-base`}
              >
                <span aria-hidden="true" className="mt-0.5 text-telemetry-volt">
                  ●
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardSpotlight>
    </section>
  );
}
