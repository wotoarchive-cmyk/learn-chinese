import { useMemo, useState } from 'react';
import type { ToneNumber } from '../../types/curriculum';
import {
  citationIpa,
  FINALS,
  type Final,
  type FinalGroup,
  finalGroup,
  type Initial,
  isValidSyllable,
  spellSyllable,
  syllableIpa,
  toMarked,
} from '../../utils/pinyin';
import { MANNER_IT, PLACE_IT } from './labels';
import { finalPhoneme, initialPhoneme } from './phonemeInventory';
import { SpeakButtons } from './SpeakButtons';
import { TONE_COLOR } from './ToneContour';
import type { SpeechApi } from './useSpeech';

/** Iniziali raggruppate per luogo di articolazione; i gruppi critici sono marcati. */
const ROW_GROUPS: { initials: Initial[]; critical: boolean }[] = [
  { initials: ['b', 'p', 'm', 'f'], critical: false },
  { initials: ['d', 't', 'n', 'l'], critical: false },
  { initials: ['g', 'k', 'h'], critical: false },
  { initials: ['zh', 'ch', 'sh', 'r'], critical: true },
  { initials: ['j', 'q', 'x'], critical: true },
  { initials: ['z', 'c', 's'], critical: true },
  { initials: [''], critical: false },
];

const GROUP_TABS: { id: FinalGroup; label: string }[] = [
  { id: 'open', label: 'Senza mediale' },
  { id: 'i', label: 'i-' },
  { id: 'u', label: 'u-' },
  { id: 'ü', label: 'ü-' },
];

/** Le tre serie critiche per luogo: per una finale, mostra le sillabe parallele. */
const CRITICAL_SERIES: Initial[][] = [
  ['zh', 'j', 'z'],
  ['ch', 'q', 'c'],
  ['sh', 'x', 's'],
];

const TONES: ToneNumber[] = [1, 2, 3, 4];

interface Selection { initial: Initial; final: Final }

const finalLabel = (f: Final): string => finalPhoneme(f)?.pinyin ?? f;

export function PhonemeGrid({ speech }: { speech: SpeechApi }) {
  const [group, setGroup] = useState<FinalGroup>('i');
  const [sel, setSel] = useState<Selection>({ initial: 'zh', final: 'i' });
  const [tone, setTone] = useState<ToneNumber>(1);

  const columns = useMemo(() => FINALS.filter((f) => finalGroup(f) === group), [group]);
  const spelled = spellSyllable(sel.initial, sel.final);
  const marked = toMarked({ spelled, tone });
  const ini = initialPhoneme(sel.initial);
  const fin = finalPhoneme(sel.final, sel.initial);

  const series = CRITICAL_SERIES.map((s) =>
    s.map((i) => ({ initial: i, valid: isValidSyllable(i, sel.final) })),
  ).filter((s) => s.some((c) => c.valid));

  return (
    <section aria-labelledby="grid-title" className="space-y-5">
      <header className="space-y-2">
        <h2 id="grid-title" className="font-ipa text-2xl font-bold text-ink">
          Iniziali × finali
        </h2>
        <p className="max-w-prose text-muted">
          Tutte le sillabe del mandarino standard. Le caselle vuote sono combinazioni che non esistono. Le righe
          evidenziate sono le serie che gli italofoni confondono più spesso.
        </p>
      </header>

      <div role="tablist" aria-label="Gruppo di finali" className="flex gap-1 overflow-x-auto">
        {GROUP_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={group === t.id}
            onClick={() => setGroup(t.id)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors ${
              group === t.id ? 'border-accent bg-accent text-surface' : 'border-line bg-surface text-ink hover:border-accent'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="-mx-4 overflow-x-auto px-4">
        <table className="border-separate border-spacing-0 text-center text-sm">
          <caption className="sr-only">Tabella delle sillabe: righe iniziali, colonne finali</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-paper px-2 py-1 text-left text-xs text-muted">
                <span className="sr-only">Iniziale</span>
              </th>
              {columns.map((f) => (
                <th key={f} scope="col" className="px-0.5 pb-1 align-bottom">
                  <span className="block font-bold text-ink">{finalLabel(f)}</span>
                  <span className="block font-ipa text-xs font-normal text-muted">{finalPhoneme(f)?.ipaStrict}</span>
                </th>
              ))}
            </tr>
          </thead>
          {ROW_GROUPS.map((g) => (
            <tbody key={g.initials.join()} className={g.critical ? 'bg-accent-soft/60' : ''}>
              {g.initials.map((i, ri) => (
                <tr key={i || 'zero'}>
                  <th
                    scope="row"
                    className={`sticky left-0 z-10 px-2 text-left ${g.critical ? 'bg-accent-soft' : 'bg-paper'} ${
                      ri === 0 ? 'border-t border-line' : ''
                    }`}
                  >
                    <span className="block font-bold text-ink">{i || 'Ø'}</span>
                    <span className="block font-ipa text-xs font-normal text-muted">{initialPhoneme(i)?.ipaStrict}</span>
                  </th>
                  {columns.map((f) => {
                    const valid = isValidSyllable(i, f);
                    const active = sel.initial === i && sel.final === f;
                    return (
                      <td key={f} className={`p-0.5 ${ri === 0 ? 'border-t border-line' : ''}`}>
                        {valid ? (
                          <button
                            type="button"
                            aria-pressed={active}
                            aria-label={`${spellSyllable(i, f)}, ${syllableIpa(i, f)}`}
                            onClick={() => setSel({ initial: i, final: f })}
                            className={`flex h-11 min-w-12 w-full flex-col items-center justify-center rounded-md border px-1 leading-tight transition-colors ${
                              active ? 'border-accent bg-accent text-surface' : 'border-line bg-surface text-ink hover:border-accent'
                            }`}
                          >
                            <span className="font-bold">{spellSyllable(i, f)}</span>
                            <span className={`font-ipa text-[0.7rem] ${active ? '' : 'text-muted'}`}>
                              {syllableIpa(i, f)}
                            </span>
                          </button>
                        ) : (
                          <span aria-hidden className="block h-11 min-w-12" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      <div className="space-y-4 rounded-xl border border-line bg-surface p-4" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-4xl font-bold" style={{ color: TONE_COLOR[tone] }}>
              {marked}
            </p>
            <p className="font-ipa text-2xl text-ink">{citationIpa({ ...sel, tone })}</p>
          </div>
          <SpeakButtons speech={speech} text={marked} label={marked} />
        </div>

        <div role="radiogroup" aria-label="Tono" className="flex gap-1.5">
          {TONES.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={tone === t}
              onClick={() => setTone(t)}
              className={`h-10 min-w-12 rounded-lg border px-2 text-lg font-bold transition-colors ${
                tone === t ? 'text-surface' : 'border-line text-ink'
              }`}
              style={tone === t ? { background: TONE_COLOR[t], borderColor: TONE_COLOR[t] } : undefined}
            >
              {toMarked({ spelled, tone: t })}
            </button>
          ))}
        </div>

        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          {ini && (
            <div>
              <dt className="font-bold text-ink">
                Iniziale {ini.pinyin} <span className="font-ipa font-normal">{ini.ipaStrict}</span>
              </dt>
              <dd className="text-muted">
                {ini.articulationPlace !== 'none' &&
                  `${MANNER_IT[ini.articulationManner]} ${PLACE_IT[ini.articulationPlace]}${ini.aspirated ? ' aspirata' : ''}. `}
                {ini.tonguePositionIt}
              </dd>
            </div>
          )}
          {fin && (
            <div>
              <dt className="font-bold text-ink">
                Finale {fin.pinyin} <span className="font-ipa font-normal">{fin.ipaStrict}</span>
              </dt>
              <dd className="text-muted">{fin.tonguePositionIt}</dd>
            </div>
          )}
        </dl>

        {series.length > 0 && (
          <div className="space-y-2 border-t border-line pt-3">
            <p className="text-sm text-muted">
              Stessa finale, lingua in tre posizioni: retroflessa, alveolo-palatale, dentale.
            </p>
            <ul className="space-y-1.5">
              {series.map((row) => (
                <li key={row.map((c) => c.initial).join()} className="grid grid-cols-3 gap-1.5">
                  {row.map((c) =>
                    c.valid ? (
                      <button
                        key={c.initial}
                        type="button"
                        onClick={() => setSel({ initial: c.initial, final: sel.final })}
                        aria-pressed={c.initial === sel.initial}
                        className={`rounded-md border px-2 py-1.5 transition-colors ${
                          c.initial === sel.initial ? 'border-accent bg-accent-soft' : 'border-line hover:border-accent'
                        }`}
                      >
                        <span className="block font-bold text-ink">{toMarked({ spelled: spellSyllable(c.initial, sel.final), tone })}</span>
                        <span className="block font-ipa text-xs text-muted">{syllableIpa(c.initial, sel.final)}</span>
                      </button>
                    ) : (
                      <span key={c.initial} className="rounded-md border border-dashed border-line px-2 py-1.5 text-center text-xs text-muted">
                        {c.initial}+{finalLabel(sel.final)} non esiste
                      </span>
                    ),
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-xs text-muted">
          La voce sintetica legge il pinyin, non un carattere: su alcuni sistemi la resa delle sillabe isolate è
          imprecisa. Per i confronti affidabili usa la scheda Sibilanti.
        </p>
      </div>
    </section>
  );
}
