import { useState } from 'react';
import { AudioLines, Grid3x3, Snail, SplitSquareHorizontal, Volume2 } from 'lucide-react';
import { CriticalContrast } from './CriticalContrast';
import { PhonemeGrid } from './PhonemeGrid';
import { SandhiSimulator } from './SandhiSimulator';
import { type SpeechRate, useSpeech } from './useSpeech';

type TabId = 'sandhi' | 'contrast' | 'grid';

const TABS: { id: TabId; label: string; icon: typeof Grid3x3 }[] = [
  { id: 'sandhi', label: 'Sandhi', icon: AudioLines },
  { id: 'contrast', label: 'Sibilanti', icon: SplitSquareHorizontal },
  { id: 'grid', label: 'Griglia', icon: Grid3x3 },
];

const STORAGE_KEY = 'phonetics-lab-tab';

function readStoredTab(): TabId {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'sandhi' || v === 'contrast' || v === 'grid') return v;
  } catch {
    /* storage non disponibile */
  }
  return 'sandhi';
}

/** Laboratorio Fonetico IPA: simulatore di sandhi, confronto sibilanti, griglia sillabica. */
export function PhoneticsLab() {
  const speech = useSpeech();
  const [tab, setTabState] = useState<TabId>(readStoredTab);
  const [rate, setRate] = useState<SpeechRate>(0.7);

  const setTab = (t: TabId) => {
    setTabState(t);
    try {
      localStorage.setItem(STORAGE_KEY, t);
    } catch {
      /* ignora */
    }
  };

  const tabButtons = (variant: 'top' | 'bottom') =>
    TABS.map(({ id, label, icon: Icon }) => {
      const active = tab === id;
      return (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={active}
          aria-controls="lab-panel"
          onClick={() => setTab(id)}
          className={
            variant === 'top'
              ? `inline-flex items-center gap-2 rounded-full px-4 py-2 font-bold transition-colors ${
                  active ? 'bg-ink text-paper' : 'text-ink hover:bg-accent-soft'
                }`
              : `flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-bold ${
                  active ? 'text-accent' : 'text-muted'
                }`
          }
        >
          <Icon size={variant === 'top' ? 18 : 22} aria-hidden />
          {label}
        </button>
      );
    });

  return (
    <div className="min-h-dvh pb-24 md:pb-12">
      <header className="mx-auto max-w-3xl px-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="font-han text-sm tracking-[0.3em] text-muted" lang="zh-CN">
              语音实验室
            </p>
            <h1 className="font-ipa text-3xl font-bold leading-tight text-ink">Laboratorio fonetico</h1>
          </div>
          {/* Solo «Sibilanti» usa questa velocità: le altre schede hanno i due pulsanti accanto a ogni voce. */}
          {speech.supported && tab === 'contrast' && (
            <div role="radiogroup" aria-label="Velocità della voce" className="flex rounded-full border border-line bg-surface p-0.5">
              {([0.7, 1] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  role="radio"
                  aria-checked={rate === r}
                  onClick={() => setRate(r)}
                  className={`inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-xs font-bold ${
                    rate === r ? 'bg-accent text-surface' : 'text-ink'
                  }`}
                >
                  {r === 0.7 ? <Snail size={14} aria-hidden /> : <Volume2 size={14} aria-hidden />}
                  {r === 0.7 ? '0.7×' : '1.0×'}
                </button>
              ))}
            </div>
          )}
        </div>
        {!speech.supported && (
          <p className="mt-3 rounded-lg border border-line px-3 py-2 text-sm text-muted">
            Questo browser non supporta la sintesi vocale: trascrizioni e regole restano consultabili.
          </p>
        )}
        {speech.status === 'no-voice' && (
          <p className="mt-3 rounded-lg border border-line px-3 py-2 text-sm text-muted">
            Nessuna voce cinese installata. Aggiungila dalle impostazioni di sintesi vocale del sistema
            (lingua «Cinese, Cina continentale») per sentire la pronuncia corretta.
          </p>
        )}
        <nav role="tablist" aria-label="Sezioni del laboratorio" className="mt-5 hidden gap-1 md:flex">
          {tabButtons('top')}
        </nav>
      </header>

      <main id="lab-panel" role="tabpanel" className="mx-auto mt-6 max-w-3xl px-4">
        {tab === 'sandhi' && <SandhiSimulator speech={speech} />}
        {tab === 'contrast' && <CriticalContrast speech={speech} rate={rate} />}
        {tab === 'grid' && <PhonemeGrid speech={speech} />}
      </main>

      <nav
        role="tablist"
        aria-label="Sezioni del laboratorio"
        className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        {tabButtons('bottom')}
      </nav>
    </div>
  );
}
