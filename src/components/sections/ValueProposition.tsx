import type { ValuePropositionConfig } from '../../types/content';
import { getIconComponent } from '../../utils/iconMap';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

interface ValuePropositionProps {
  readonly valueProposition: ValuePropositionConfig;
}

export function ValueProposition({ valueProposition }: ValuePropositionProps) {
  return (
    <section
      id={valueProposition.id}
      aria-labelledby="propuesta-heading"
      className="border-b border-brand-border bg-surface-base py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow={valueProposition.header.eyebrow}
          title={valueProposition.header.title}
          subtitle={valueProposition.header.subtitle}
          titleId="propuesta-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {valueProposition.pillars.map((pillar) => {
            const Icon = getIconComponent(pillar.icon);

            return (
              <article
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-brand-border bg-surface-muted/60 p-6 shadow-card transition-colors duration-150 hover:border-brand-cyan/60 hover:bg-surface-base sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-brand-cyan/25 bg-brand-ice text-brand-cyan-dark">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-brand-border bg-surface-base px-3 py-1 text-xs font-semibold text-brand-steel">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold leading-snug text-brand-graphite">
                  {pillar.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-brand-steel sm:text-base">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
