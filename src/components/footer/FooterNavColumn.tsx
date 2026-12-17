import Link from 'next/link';
import { Text } from '@/design-system/typography';
import { FOOTER_LINK_CLASS, FOOTER_NAV_LINKS } from './footer.config';

export function FooterNavColumn() {
  return (
    <nav aria-label="Navegação do rodapé" className="space-y-3">
      <Text variant="caption" color="volt" as="p" className="font-mono uppercase tracking-widest">
        Navegação
      </Text>
      <ul className="space-y-2 text-sm">
        {FOOTER_NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={FOOTER_LINK_CLASS}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
