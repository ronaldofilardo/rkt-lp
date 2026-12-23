import type { FaqItem as FaqItemType } from '@/data/faq.data';

interface Props {
  item: FaqItemType;
  index?: number;
}

export function FaqItem({ item, index = 0 }: Props) {
  const badgeNumber = String(index + 1).padStart(2, '0');

  return (
    <details
      className="faq-stack-card group relative rounded-xl border border-telemetry-border/20 bg-telemetry-card/45 px-5 backdrop-blur-md hover:z-30 hover:-translate-y-1.5 hover:scale-[1.02] hover:border-telemetry-volt/60 hover:bg-telemetry-card/90 hover:shadow-telemetry-volt open:z-40 open:scale-[1.02] open:border-telemetry-volt/60 open:bg-telemetry-card/95 open:shadow-telemetry-volt"
      name="rkt-faq"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-telemetry-text-primary transition-colors hover:text-telemetry-volt [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 items-center gap-3">
          <span className="shrink-0 font-mono text-xs-extra uppercase tracking-widest text-telemetry-volt/85">
            {badgeNumber}
          </span>
          <span className="truncate">{item.question}</span>
        </span>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="faq-chevron shrink-0 transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.4,0.64,1)] group-open:rotate-180"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="faq-body">
        <div className="overflow-hidden">
          <p className="pb-3.5 text-sm leading-relaxed text-telemetry-text-muted">{item.answer}</p>
        </div>
      </div>
    </details>
  );
}
