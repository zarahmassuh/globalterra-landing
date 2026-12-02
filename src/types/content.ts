export type IconKey =
  | 'shield-check'
  | 'user-check'
  | 'truck'
  | 'cookie'
  | 'candy'
  | 'cup-soda'
  | 'clipboard-list'
  | 'map-pin'
  | 'package-check'
  | 'building-2'
  | 'message-circle';

export interface NavLinkItem {
  readonly label: string;
  readonly href: `#${string}`;
}

export interface BrandAssetsConfig {
  readonly companyName: string;
  readonly legalName: string;
  readonly officialPartnerBadge: string;
  readonly fullLogoSrc: string;
  readonly fullLogoAlt: string;
  readonly markLogoSrc: string;
  readonly markLogoAlt: string;
}

export interface NavbarConfig {
  readonly skipToContentLabel: string;
  readonly brandHomeAriaLabel: string;
  readonly links: readonly NavLinkItem[];
  readonly ctaLabel: string;
  readonly ctaHref: `#${string}`;
  readonly mobileMenuOpenLabel: string;
  readonly mobileMenuCloseLabel: string;
}

export interface HeroHighlight {
  readonly label: string;
  readonly value: string;
}

export interface HeroConfig {
  readonly badge: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: `#${string}`;
  readonly secondaryCtaLabel: string;
  readonly secondaryCtaHref: `#${string}`;
  readonly b2bNotice: string;
  readonly highlights: readonly HeroHighlight[];
}

export interface SectionHeading {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
}

export interface ValuePillar {
  readonly id: string;
  readonly icon: IconKey;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
}

export interface ValuePropositionConfig {
  readonly id: string;
  readonly header: SectionHeading;
  readonly pillars: readonly ValuePillar[];
}

export interface PortfolioCategory {
  readonly id: string;
  readonly icon: IconKey;
  readonly badge: string;
  readonly title: string;
  readonly summary: string;
  readonly brands: readonly string[];
  readonly formatNote: string;
}

export interface PortfolioConfig {
  readonly id: string;
  readonly header: SectionHeading;
  readonly officialLineLabel: string;
  readonly categories: readonly PortfolioCategory[];
  readonly footerNote: string;
  readonly ctaLabel: string;
  readonly ctaHref: `#${string}`;
}

export interface WorkStep {
  readonly stepNumber: string;
  readonly icon: IconKey;
  readonly title: string;
  readonly description: string;
}

export interface HowWeWorkConfig {
  readonly id: string;
  readonly header: SectionHeading;
  readonly steps: readonly WorkStep[];
}

export interface CoverageZone {
  readonly name: string;
  readonly detail: string;
  readonly isPrimary?: boolean;
}

export interface ExistingClientChannel {
  readonly title: string;
  readonly description: string;
  readonly buttonLabel: string;
  readonly prefilledMessage: string;
}

export interface FormFieldCopy {
  readonly label: string;
  readonly placeholder: string;
}

export interface ContactFormConfig {
  readonly title: string;
  readonly subtitle: string;
  readonly submitLabel: string;
  readonly fields: {
    readonly businessName: FormFieldCopy;
    readonly contactName: FormFieldCopy;
    readonly locality: FormFieldCopy;
    readonly whatsapp: FormFieldCopy & { readonly helperText: string };
    readonly commerceType: FormFieldCopy;
  };
  readonly localityOptions: readonly string[];
  readonly commerceTypeOptions: readonly string[];
  readonly confirmation: {
    readonly title: string;
    readonly description: string;
    readonly whatsappButtonLabel: string;
    readonly resetButtonLabel: string;
    readonly whatsappMessageIntro: string;
    readonly summaryLabels: {
      readonly businessName: string;
      readonly contactName: string;
      readonly locality: string;
      readonly whatsapp: string;
      readonly commerceType: string;
    };
  };
}

export interface ContactDetails {
  readonly city: string;
  readonly province: string;
  readonly country: string;
  readonly streetAddress: string;
  readonly businessHours: string;
  readonly whatsappNumberE164: string;
  readonly whatsappDisplay: string;
  readonly email: string;
}

export interface CoverageAndContactConfig {
  readonly coverageId: string;
  readonly contactId: string;
  readonly header: SectionHeading;
  readonly zonesTitle: string;
  readonly primaryZoneBadge: string;
  readonly zones: readonly CoverageZone[];
  readonly coverageFootnote: string;
  readonly existingClient: ExistingClientChannel;
  readonly form: ContactFormConfig;
}

export interface FooterConfig {
  readonly institutionalNote: string;
  readonly b2bDisclaimer: string;
  readonly quickLinksTitle: string;
  readonly contactTitle: string;
  readonly copyrightHolder: string;
  readonly rightsReservedLabel: string;
}

export interface SiteConfig {
  readonly brand: BrandAssetsConfig;
  readonly navbar: NavbarConfig;
  readonly hero: HeroConfig;
  readonly valueProposition: ValuePropositionConfig;
  readonly portfolio: PortfolioConfig;
  readonly howWeWork: HowWeWorkConfig;
  readonly coverageAndContact: CoverageAndContactConfig;
  readonly contact: ContactDetails;
  readonly footer: FooterConfig;
}
