import { Suspense, lazy, useEffect, useState } from 'react';
import { AudioLines, BookOpen, Dumbbell } from 'lucide-react';
import { Dictionary } from './components/Dictionary';

// Dizionario = vista iniziale, nel bundle principale; le altre si caricano all'apertura.
const PhoneticsLab = lazy(() =>
  import('./components/PhoneticsLab').then((m) => ({ default: m.PhoneticsLab })),
);
const Drills = lazy(() => import('./components/Drills').then((m) => ({ default: m.Drills })));

function ViewFallback() {
  return (
    <p className="app-loading" role="status">
      Caricamento…
    </p>
  );
}

const VIEWS = [
  { id: 'dizionario', label: 'Dizionario', icon: BookOpen },
  { id: 'fonetica', label: 'Fonetica', icon: AudioLines },
  { id: 'esercizi', label: 'Esercizi', icon: Dumbbell },
] as const;

type ViewId = (typeof VIEWS)[number]['id'];

/** La sezione sta nell'URL (`#/fonetica`): il tasto Indietro funziona. */
function viewFromHash(): ViewId {
  const id = window.location.hash.replace('#/', '');
  return VIEWS.find((view) => view.id === id)?.id ?? 'dizionario';
}

export default function App() {
  const [view, setView] = useState<ViewId>(viewFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setView(viewFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="app">
      <nav className="app-nav" aria-label="Sezioni">
        <p className="app-brand">
          <span lang="zh-CN" aria-hidden="true">
            汉
          </span>
          Hànyǔ Lab
        </p>
        {VIEWS.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#/${id}`} aria-current={view === id ? 'page' : undefined}>
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>

      <main className="app-main">
        {/* Sempre montato: ricerca e voce aperta restano dove erano. */}
        <div className="app-page" hidden={view !== 'dizionario'}>
          <Dictionary />
        </div>
        <Suspense fallback={<ViewFallback />}>
          {view === 'fonetica' && (
            <div className="app-lab">
              <PhoneticsLab />
            </div>
          )}
          {/* Smontati fuori dal tab: le loro scorciatoie da tastiera sono globali. */}
          {view === 'esercizi' && <Drills />}
        </Suspense>
      </main>
    </div>
  );
}
