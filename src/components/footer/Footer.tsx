import Link from 'next/link';
import { buildTermsUrl, buildPrivacyUrl, buildSupportMailto } from '@/config/site.config';
import { COMPANY } from '@/config/entity.config';
import { SITE_PAGES } from '@/data/content/pages.data';
import { BrandLogo } from '@/components/telemetry-ui/BrandLogo';
import { Text } from '@/design-system/typography';

import {
  FOOTER_LINK_CLASS,
  getInstitutionalLabel,
  isInstitutionalFooterPage,
} from './footer.config';
import { FooterNavColumn } from './FooterNavColumn';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-telemetry-border/10 bg-telemetry-base px-3 py-10 sm:px-4 lg:px-6">
      <div className="mx-auto max-w-container space-y-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="space-y-3">
            <BrandLogo size="md" href="/" />
            <Text variant="body" color="muted" as="p" className="max-w-xs">
              Plataforma de estatísticas de partida e evolução por evidências para o tênis. Da formação à alta performance.
            </Text>
            <Text variant="caption" color="muted" as="p" className="font-mono">
              🛡️ Desenvolvido por {COMPANY.brandName} • Desde {COMPANY.foundedYear}
            </Text>
            <a href={buildSupportMailto()} className={`${FOOTER_LINK_CLASS} font-mono text-sm-extra`}>
              ✉️ {COMPANY.supportEmail}
            </a>
          </div>

          <FooterNavColumn />

          <nav aria-label="Institucional do rodapé" className="space-y-3">
            <Text variant="caption" color="volt" as="p" className="font-mono uppercase tracking-widest">
              Institucional
            </Text>
            <ul className="space-y-2 text-sm">
              {SITE_PAGES.map((page) =>
                isInstitutionalFooterPage(page.path) ? (
                  <li key={page.path}>
                    <Link href={page.path} className={FOOTER_LINK_CLASS}>
                      {getInstitutionalLabel(page)}
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
            <div className="rounded-lg border border-telemetry-border/10 bg-telemetry-card/50 p-3 text-xs leading-relaxed text-telemetry-text-muted">
              O RKT faz parte da {COMPANY.legalName} · CNPJ {COMPANY.cnpj}
            </div>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-telemetry-border/10 pt-6 sm:flex-row sm:items-center">
          <Text variant="caption" color="muted" as="p" className="font-mono">
            © {CURRENT_YEAR} RKT · {COMPANY.legalName} · {COMPANY.city}, {COMPANY.region} 🎾 Todos os direitos reservados.
          </Text>
          <p className="flex gap-4 font-mono text-xs-extra">
            <Link href={buildTermsUrl()} className={FOOTER_LINK_CLASS}>Termos de Uso</Link>
            <Link href={buildPrivacyUrl()} className={FOOTER_LINK_CLASS}>Privacidade</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
