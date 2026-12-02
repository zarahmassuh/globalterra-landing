import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import type {
  BrandAssetsConfig,
  ContactDetails,
  ExistingClientChannel,
  FooterConfig,
  NavLinkItem,
} from '../../types/content';
import { buildDirectWhatsAppUrl } from '../../utils/whatsapp';
import { Container } from '../ui/Container';

interface FooterProps {
  readonly brand: BrandAssetsConfig;
  readonly links: readonly NavLinkItem[];
  readonly contact: ContactDetails;
  readonly existingClient: ExistingClientChannel;
  readonly footer: FooterConfig;
}

export function Footer({
  brand,
  links,
  contact,
  existingClient,
  footer,
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappHref = buildDirectWhatsAppUrl(
    contact.whatsappNumberE164,
    existingClient.prefilledMessage
  );

  return (
    <footer className="border-t border-brand-border bg-brand-graphite text-white">
      <Container className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="inline-block rounded-xl bg-white px-3.5 py-2">
              <img
                src={brand.fullLogoSrc}
                alt={brand.fullLogoAlt}
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-200">
              {footer.institutionalNote}
            </p>

            <p className="text-xs font-medium text-brand-ice/90">{footer.b2bDisclaimer}</p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-200 transition-colors hover:text-brand-ice"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>{contact.streetAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>{contact.businessHours}</span>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-brand-ice"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>{contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-brand-ice"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {footer.copyrightHolder} · {footer.rightsReservedLabel}
          </p>
          <p className="font-medium text-slate-200">{brand.officialPartnerBadge}</p>
        </div>
      </Container>
    </footer>
  );
}
