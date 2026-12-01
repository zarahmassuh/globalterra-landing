export function App() {
  return (
    <div className="min-h-screen bg-surface-base text-brand-graphite flex items-center justify-center p-6">
      <div className="max-w-xl w-full rounded-2xl border border-brand-border bg-surface-muted p-8 shadow-card text-center space-y-5">
        <img
          src="/assets/logo-globalterra-full.png"
          alt="Globalterra S.A. - Distribuidor exclusivo de Mondelēz International"
          className="h-14 mx-auto object-contain"
        />
        <span className="inline-flex items-center rounded-full bg-mondelez-purple/10 px-3 py-1 text-xs font-semibold text-mondelez-purple">
          Fase 1 · Entorno base configurado
        </span>
        <h1 className="font-display text-2xl font-bold text-brand-graphite">
          Globalterra S.A. — Base técnica lista
        </h1>
        <p className="text-sm text-brand-steel leading-relaxed">
          Vite + React + TypeScript (strict), Tailwind CSS con tokens corporativos extraídos del logo
          y tipografías Plus Jakarta Sans + Inter cargadas correctamente.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <span className="h-6 w-6 rounded-full bg-brand-cyan" title="#0094CD" />
          <span className="h-6 w-6 rounded-full bg-brand-cyan-dark" title="#0B6B91" />
          <span className="h-6 w-6 rounded-full bg-brand-graphite" title="#1F2429" />
          <span className="h-6 w-6 rounded-full bg-mondelez-purple" title="#412166" />
        </div>
      </div>
    </div>
  );
}

export default App;
