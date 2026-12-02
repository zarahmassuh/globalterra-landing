import { Hero } from './components/sections/Hero';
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
      </main>
    </div>
  );
}

export default App;
