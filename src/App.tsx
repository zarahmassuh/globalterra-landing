import { CoverageAndContact } from './components/sections/CoverageAndContact';
import { Footer } from './components/sections/Footer';
import { Hero } from './components/sections/Hero';
import { HowWeWork } from './components/sections/HowWeWork';
import { Navbar } from './components/sections/Navbar';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { ValueProposition } from './components/sections/ValueProposition';
import { siteConfig } from './data/siteConfig';

export function App() {
  return (
    <div className="min-h-screen bg-surface-base text-brand-graphite">
      <Navbar brand={siteConfig.brand} navbar={siteConfig.navbar} />
      <main id="contenido-principal">
        <Hero
          brand={siteConfig.brand}
          hero={siteConfig.hero}
          contact={siteConfig.contact}
        />
        <ValueProposition valueProposition={siteConfig.valueProposition} />
        <PortfolioSection portfolio={siteConfig.portfolio} />
        <HowWeWork howWeWork={siteConfig.howWeWork} />
        <CoverageAndContact
          coverageAndContact={siteConfig.coverageAndContact}
          contact={siteConfig.contact}
        />
      </main>
      <Footer
        brand={siteConfig.brand}
        links={siteConfig.navbar.links}
        contact={siteConfig.contact}
        existingClient={siteConfig.coverageAndContact.existingClient}
        footer={siteConfig.footer}
      />
    </div>
  );
}

export default App;
