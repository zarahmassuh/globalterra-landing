import { ArrowRight } from 'lucide-react';
import type { PortfolioConfig } from '../../types/content';
import { getIconComponent } from '../../utils/iconMap';
import { ActionLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

interface PortfolioSectionProps {
  readonly portfolio: PortfolioConfig;
}

export function PortfolioSection({ portfolio }: PortfolioSectionProps) {
  return (
    <section
      id={portfolio.id}
      aria-labelledby="portafolio-heading"
      className="border-b border-brand-border bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow={portfolio.header.eyebrow}
          title={portfolio.header.title}
          subtitle={portfolio.header.subtitle}
          titleId="portafolio-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {portfolio.categories.map((category) => {
            const Icon = getIconComponent(category.icon);

            return (
              <article
                key={category.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-surface-base shadow-card transition-shadow duration-150 hover:shadow-elevated"
              >
                <div className="h-1 w-full bg-gradient-to-r from-brand-cyan to-mondelez-purple" />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/25 bg-brand-ice text-brand-cyan-dark">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <span className="inline-flex items-center rounded-full border border-mondelez-purple/20 bg-mondelez-purple/10 px-3 py-1 text-xs font-semibold text-mondelez-purple">
                      {category.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-brand-graphite">
                    {category.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-steel">
                    {category.summary}
                  </p>

                  <div className="mt-6 border-t border-brand-border pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-steel">
                      {portfolio.officialLineLabel}
                    </p>

                    <ul
                      aria-label={category.title}
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {category.brands.map((brandName) => (
                        <li
                          key={brandName}
                          className="rounded-lg border border-brand-border bg-surface-muted px-3 py-1.5 font-display text-sm font-bold text-brand-graphite"
                        >
                          {brandName}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-auto pt-5 text-xs leading-relaxed text-brand-steel">
                    {category.formatNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-border bg-surface-base p-6 shadow-card sm:flex-row sm:items-center sm:p-7">
          <p className="max-w-2xl text-sm leading-relaxed text-brand-steel">
            {portfolio.footerNote}
          </p>
          <ActionLink href={portfolio.ctaHref} variant="primary" size="md" className="shrink-0">
            <span>{portfolio.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </Container>
    </section>
  );
}
