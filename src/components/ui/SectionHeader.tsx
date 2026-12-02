interface SectionHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly align?: 'left' | 'center';
  readonly titleId?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  titleId,
}: SectionHeaderProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left';

  return (
    <div className={alignmentClasses}>
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-cyan-dark">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2
        id={titleId}
        className="mt-3 font-display text-2xl font-bold tracking-tight text-brand-graphite sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-brand-steel sm:text-lg">{subtitle}</p>
    </div>
  );
}
