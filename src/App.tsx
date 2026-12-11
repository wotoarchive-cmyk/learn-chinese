import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AudioLines, BookOpen, Dumbbell, MessagesSquare } from 'lucide-react';
import { Dictionary } from './components/Dictionary';
import type { LexicalItem } from './types/curriculum';

// Dizionario = vista iniziale, nel bundle principale; le altre si caricano all'apertura.
const Dialogues = lazy(() =>
  import('./components/Dialogues').then((m) => ({ default: m.Dialogues })),
);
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
  { id: 'dialoghi', label: 'Dialoghi', icon: MessagesSquare },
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
  const [dictionaryResetKey, setDictionaryResetKey] = useState(0);
  const [pendingDictionaryItem, setPendingDictionaryItem] = useState<LexicalItem | null>(null);
  const dictionaryHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHashChange = () => {
      setView(viewFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openInDictionary = useCallback((item: LexicalItem) => {
    setPendingDictionaryItem(item);
    setDictionaryResetKey((key) => key + 1);
    setView('dizionario');
    if (window.location.hash !== '#/dizionario') {
      window.location.hash = '#/dizionario';
    }
  }, []);

  useEffect(() => {
    if (view !== 'dizionario' || pendingDictionaryItem === null) return;
    const host = dictionaryHostRef.current;
    if (!host) return;

    const searchInput = host.querySelector<HTMLInputElement>('input[type="search"]');
    if (searchInput) {
      const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      valueSetter?.call(searchInput, pendingDictionaryItem.simplified);
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    let rafId = 0;
    let attempts = 0;
    const maxAttempts = 12;

    const revealEntry = () => {
      const rows = Array.from(host.querySelectorAll<HTMLButtonElement>('.entry-row'));
      const exactMatch =
        rows.find((row) => {
          const hanzi = row.querySelector('.entry-hanzi')?.textContent?.trim();
          const meaning = row.querySelector('.entry-meaning')?.textContent?.trim();
          return (
            hanzi === pendingDictionaryItem.simplified &&
            meaning === pendingDictionaryItem.meaningIt
          );
        }) ??
        rows.find(
          (row) =>
            row.querySelector('.entry-hanzi')?.textContent?.trim() ===
            pendingDictionaryItem.simplified,
        );

      if (exactMatch && (rows.length <= 15 || attempts >= 4)) {
        if (exactMatch.getAttribute('aria-expanded') !== 'true') {
          exactMatch.click();
        }
        exactMatch.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPendingDictionaryItem(null);
        return;
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        rafId = window.requestAnimationFrame(revealEntry);
      } else {
        setPendingDictionaryItem(null);
      }
    };

    rafId = window.requestAnimationFrame(revealEntry);
    return () => window.cancelAnimationFrame(rafId);
  }, [view, pendingDictionaryItem, dictionaryResetKey]);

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
        <div ref={dictionaryHostRef} className="app-page" hidden={view !== 'dizionario'}>
          <Dictionary key={dictionaryResetKey} />
        </div>
        <Suspense fallback={<ViewFallback />}>
          {view === 'dialoghi' && <Dialogues onOpenInDictionary={openInDictionary} />}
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
