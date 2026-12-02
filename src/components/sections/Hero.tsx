import { ArrowRight, BadgeCheck, Building2, CheckCircle2, MapPin } from 'lucide-react';
import type { BrandAssetsConfig, ContactDetails, HeroConfig } from '../../types/content';
import { ActionLink } from '../ui/Button';
import { Container } from '../ui/Container';

interface HeroProps {
  readonly brand: BrandAssetsConfig;
  readonly hero: HeroConfig;
  readonly contact: ContactDetails;
}

export function Hero({ brand, hero, contact }: HeroProps) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-brand-border bg-gradient-to-b from-brand-ice/70 via-surface-base to-surface-base py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-cyan/10 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-mondelez-purple/20 bg-mondelez-purple/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-mondelez-purple sm:text-sm">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-graphite sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]"
            >
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-steel sm:text-lg">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <ActionLink href={hero.primaryCtaHref} variant="primary" size="lg">
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>

              <ActionLink href={hero.secondaryCtaHref} variant="secondary" size="lg">
                <span>{hero.secondaryCtaLabel}</span>
              </ActionLink>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-brand-steel sm:text-sm">
              <Building2 className="h-4 w-4 shrink-0 text-brand-cyan-dark" aria-hidden="true" />
              <span>{hero.b2bNotice}</span>
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-brand-border bg-surface-base shadow-elevated">
              <div className="h-1.5 w-full bg-gradient-to-r from-brand-graphite via-brand-cyan to-mondelez-purple" />

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-4 border-b border-brand-border pb-5">
                  <img
                    src={brand.markLogoSrc}
                    alt={brand.markLogoAlt}
                    className="h-14 w-14 shrink-0 rounded-xl border border-brand-border bg-surface-muted p-1.5 object-contain"
                  />
                  <div>
                    <p className="font-display text-lg font-bold text-brand-graphite">
                      {brand.companyName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-brand-steel">
                      <MapPin className="h-4 w-4 shrink-0 text-brand-cyan-dark" aria-hidden="true" />
                      <span>
                        {contact.city}, {contact.province}
                      </span>
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4">
                  {hero.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start justify-between gap-4 rounded-xl bg-surface-muted px-4 py-3.5"
                    >
                      <dt className="flex items-center gap-2.5 text-sm font-medium text-brand-steel">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-brand-cyan-dark"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </dt>
                      <dd className="text-right text-sm font-semibold text-brand-graphite">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 rounded-xl border border-mondelez-purple/15 bg-mondelez-purple/5 px-4 py-3 text-center">
                  <p className="text-xs font-semibold tracking-wide text-mondelez-purple">
                    {brand.officialPartnerBadge}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
