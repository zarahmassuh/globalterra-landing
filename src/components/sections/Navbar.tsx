import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { BrandAssetsConfig, NavbarConfig } from '../../types/content';
import { ActionLink } from '../ui/Button';
import { Container } from '../ui/Container';

interface NavbarProps {
  readonly brand: BrandAssetsConfig;
  readonly navbar: NavbarConfig;
}

export function Navbar({ brand, navbar }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-surface-base/95 backdrop-blur-md">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-brand-cyan-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {navbar.skipToContentLabel}
      </a>

      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <a
            href="#inicio"
            aria-label={navbar.brandHomeAriaLabel}
            className="flex shrink-0 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan-dark"
          >
            <img
              src={brand.fullLogoSrc}
              alt={brand.fullLogoAlt}
              className="h-11 w-auto object-contain sm:h-12"
            />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-6">
              {navbar.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md px-1 py-1.5 text-sm font-medium text-brand-steel transition-colors hover:text-brand-cyan-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <ActionLink href={navbar.ctaHref} variant="primary" size="sm">
              <span>{navbar.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <ActionLink href={navbar.ctaHref} variant="primary" size="sm" className="hidden sm:inline-flex">
              <span>{navbar.ctaLabel}</span>
            </ActionLink>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMobileMenuOpen ? navbar.mobileMenuCloseLabel : navbar.mobileMenuOpenLabel
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border bg-surface-base text-brand-graphite transition-colors hover:bg-surface-muted"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="border-t border-brand-border py-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navbar.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="block rounded-lg px-3 py-2.5 text-base font-medium text-brand-graphite transition-colors hover:bg-brand-ice hover:text-brand-cyan-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-brand-border pt-4">
              <ActionLink
                href={navbar.ctaHref}
                variant="primary"
                size="md"
                onClick={closeMobileMenu}
                className="w-full"
              >
                <span>{navbar.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}
