import type { HowWeWorkConfig } from '../../types/content';
import { getIconComponent } from '../../utils/iconMap';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';

interface HowWeWorkProps {
  readonly howWeWork: HowWeWorkConfig;
}

export function HowWeWork({ howWeWork }: HowWeWorkProps) {
  return (
    <section
      id={howWeWork.id}
      aria-labelledby="operatoria-heading"
      className="border-b border-brand-border bg-surface-base py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow={howWeWork.header.eyebrow}
          title={howWeWork.header.title}
          subtitle={howWeWork.header.subtitle}
          titleId="operatoria-heading"
        />

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {howWeWork.steps.map((step) => {
            const Icon = getIconComponent(step.icon);

            return (
              <li
                key={step.stepNumber}
                className="relative flex flex-col rounded-2xl border border-brand-border bg-surface-muted/60 p-6 shadow-card sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-brand-cyan-dark">
                    {step.stepNumber}
                  </span>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-border bg-surface-base text-brand-graphite">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-brand-graphite">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-brand-steel sm:text-base">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
