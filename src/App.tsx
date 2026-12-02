import { Hero } from './components/sections/Hero';
import { Navbar } from './components/sections/Navbar';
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
      </main>
    </div>
  );
}

export default App;
