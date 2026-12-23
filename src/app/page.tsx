import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { JsonLd } from '@/components/content/JsonLd';
import { buildFaqPageSchema, buildGraphSchema, buildWebSiteSchema } from '@/lib/seo-schema';
import { Hero } from '@/components/hero/Hero';
import { ShotsMarquee } from '@/components/marquee/ShotsMarquee';
import { KeyTakeaways } from '@/components/takeaways/KeyTakeaways';
import { TelemetryPillars } from '@/components/pillars/TelemetryPillars';
import { HowItWorks } from '@/components/how-it-works/HowItWorks';
import { TargetAudience } from '@/components/audience/TargetAudience';
import { MinorProtectionSection } from '@/components/privacy/MinorProtectionSection';
import { PricingSection } from '@/components/pricing/PricingSection';
import { Paixao } from '@/components/emotional/Paixao';
import { ShareBlock } from '@/components/share/ShareBlock';
import { FAQ } from '@/components/faq/FAQ';
import { ConhecimentoArtigos } from '@/components/knowledge/ConhecimentoArtigos';
import { FinalCTA } from '@/components/cta/FinalCTA';
import { MobileStickyCTA } from '@/components/cta/MobileStickyCTA';
import { BackToTop } from '@/components/layout/BackToTop';
import { Footer } from '@/components/footer/Footer';
import { TennisBallRain } from '@/components/effects/TennisBallRain';

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildGraphSchema([buildWebSiteSchema(), buildFaqPageSchema()])} />
      <Header />
      <main id="conteudo">
        <Hero />
        <ShotsMarquee />
        <Paixao />
        <TelemetryPillars />
        <HowItWorks />
        <TargetAudience />
        <MinorProtectionSection />
        <PricingSection />
        <ShareBlock />
        <div className="relative overflow-hidden border-b border-telemetry-border/10 bg-telemetry-base px-3 py-12 sm:px-4 md:py-16 lg:px-6 lg:py-24">
          <Image
            src="/images/faq-summary-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="pointer-events-none object-cover object-center opacity-50"
            aria-hidden="true"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-telemetry-base/80 via-telemetry-base/55 to-telemetry-base/85"
          />
          <div className="relative mx-auto grid max-w-container grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <KeyTakeaways />
            <FAQ />
          </div>
        </div>
        <ConhecimentoArtigos />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
      <BackToTop />
      <TennisBallRain targetIds={['hero', 'paixao', 'conhecimento-artigos', 'comecar']} />
    </>
  );
}
