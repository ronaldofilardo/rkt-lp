import { FAQ_ITEMS } from '@/data/faq.data';
import { FaqItem } from './FaqItem';

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="flex h-full min-w-0 flex-col gap-3">
      <header>
        <h2
          id="faq-title"
          className="font-mono text-xs font-semibold uppercase tracking-widest text-telemetry-volt"
        >
          Dúvidas frequentes
        </h2>
      </header>

      <div className="flex flex-1 flex-col justify-between space-y-2 lg:-space-y-3 lg:space-y-0">
        {FAQ_ITEMS.map((item, index) => (
          <FaqItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
