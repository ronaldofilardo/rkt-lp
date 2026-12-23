'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { AUDIENCE_ANSWER } from '@/data/section-answers.data';
import { AudienceTabs } from './AudienceTabs';
import { AudienceFolderGrid } from './AudienceFolderGrid';
import { AudienceSupportRoles } from './AudienceSupportRoles';

const DISCLAIMER = (
  <p className="font-mono text-xs text-telemetry-text-muted">
    * Atletas, treinadores particulares e anotadores contam com uma cota inicial de 5 partidas sem custos para experimentar. Para uso contínuo, confira os planos mensais e anuais abaixo.
  </p>
);

export function TargetAudience() {
  const [activeTab, setActiveTab] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section
      id="para-quem"
      aria-labelledby="para-quem-title"
      className="relative overflow-hidden border-b border-telemetry-border/10 bg-telemetry-surface px-3 py-12 sm:px-4 md:py-16 lg:px-6 lg:py-24"
    >
      <Image
        src="/images/audience-court-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-telemetry-base/85 via-telemetry-base/45 to-telemetry-base/90"
      />

      <div className="relative mx-auto max-w-container space-y-8">
        <header className="reveal space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-telemetry-volt">
            Para quem
          </p>
          <h2
            id="para-quem-title"
            className="text-2xl font-bold text-telemetry-text-primary sm:text-3xl"
          >
            {AUDIENCE_ANSWER.question}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-telemetry-text-muted sm:text-base">
            {AUDIENCE_ANSWER.answer}
          </p>
        </header>

        {isMobile ? (
          <AudienceTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        ) : (
          <AudienceFolderGrid />
        )}

        <AudienceSupportRoles />

        {DISCLAIMER}
      </div>
    </section>
  );
}