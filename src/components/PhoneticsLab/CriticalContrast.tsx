import { useState } from 'react';
import { Play } from 'lucide-react';
import type { ConsonantPlace, InitialPhoneme, MinimalPairSide } from '../../types/curriculum';
import { citationIpa, parseNumericSyllable, toMarked } from '../../utils/pinyin';
import { aspirationContrast, finalPhoneme, initialPhoneme, phonemeById } from './phonemeInventory';
import { MANNER_IT, PLACE_IT } from './labels';
import { SpeakButtons } from './SpeakButtons';
import type { SpeechApi, SpeechRate } from './useSpeech';

interface Cell { initial: 'zh' | 'ch' | 'sh' | 'j' | 'q' | 'x' | 'z' | 'c' | 's'; hanzi: string; numeric: string }

const COLUMNS: { place: ConsonantPlace; hintIt: string }[] = [
  { place: 'retroflex', hintIt: 'punta su e indietro' },
  { place: 'alveolo-palatal', hintIt: 'punta giù, dorso al palato' },
  { place: 'dental-alveolar', hintIt: 'punta ai denti' },
];

const ROWS: { labelIt: string; cells: [Cell, Cell, Cell] }[] = [
  {
    labelIt: 'Affricata, senza soffio',
    cells: [
      { initial: 'zh', hanzi: '知', numeric: 'zhi1' },
      { initial: 'j', hanzi: '鸡', numeric: 'ji1' },
      { initial: 'z', hanzi: '资', numeric: 'zi1' },
    ],
  },
  {
    labelIt: 'Affricata, con soffio',
    cells: [
      { initial: 'ch', hanzi: '吃', numeric: 'chi1' },
      { initial: 'q', hanzi: '七', numeric: 'qi1' },
      { initial: 'c', hanzi: '疵', numeric: 'ci1' },
    ],
  },
  {
    labelIt: 'Fricativa',
    cells: [
      { initial: 'sh', hanzi: '诗', numeric: 'shi1' },
      { initial: 'x', hanzi: '西', numeric: 'xi1' },
      { initial: 's', hanzi: '思', numeric: 'si1' },
    ],
  },
];

const ASPIRATION_IDS = ['ini-b', 'ini-d', 'ini-g', 'ini-z', 'ini-zh', 'ini-j'] as const;

const APICAL: { hanzi: string; numeric: string; noteIt: string }[] = [
  { hanzi: '四', numeric: 'si4', noteIt: 'vocale apicale dentale' },
  { hanzi: '是', numeric: 'shi4', noteIt: 'vocale apicale retroflessa' },
  { hanzi: '戏', numeric: 'xi4', noteIt: 'i come in italiano' },
];

function ipaOf(numeric: string): string {
  const p = parseNumericSyllable(numeric);
  return p ? citationIpa(p) : '';
}

function pinyinOf(numeric: string): string {
  const p = parseNumericSyllable(numeric);
  return p ? toMarked(p) : numeric;
}

function PairSide({ s, speech }: { s: MinimalPairSide; speech: SpeechApi }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-han text-2xl text-ink">{s.hanzi}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-ink">{s.pinyin}</span>
        <span className="block font-ipa text-muted">
          {s.ipa} {s.glossIt && <span className="font-ui text-xs">({s.glossIt})</span>}
        </span>
      </span>
      <SpeakButtons speech={speech} text={s.hanzi ?? s.pinyin} label={s.pinyin} size="sm" />
    </div>
  );
}

function PhonemeDetail({ p, speech }: { p: InitialPhoneme; speech: SpeechApi }) {
  return (
    <div className="space-y-3 rounded-xl border border-line bg-surface p-4" aria-live="polite">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <span className="text-2xl font-bold text-ink">{p.pinyin}</span>
        <span className="font-ipa text-2xl text-ink">{p.ipaStrict}</span>
        <span className="text-sm text-muted">
          {MANNER_IT[p.articulationManner]} {PLACE_IT[p.articulationPlace]}
          {p.aspirated ? ' aspirata' : ''}
        </span>
      </div>
      <p className="max-w-prose text-ink">{p.tonguePositionIt}</p>
      {p.minimalPairContrast.map((c) => {
        const other = phonemeById(c.contrastWithId);
        return (
          <div key={c.contrastWithId} className="space-y-2 border-t border-line pt-3">
            <p className="text-sm text-muted">
              Contro <b className="text-ink">{other?.pinyin}</b>: {c.distinctiveFeatureIt}
            </p>
            <PairSide s={c.pair[0]} speech={speech} />
            <PairSide s={c.pair[1]} speech={speech} />
            {c.noteIt && <p className="max-w-prose text-sm text-muted">{c.noteIt}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function CriticalContrast({ speech, rate }: { speech: SpeechApi; rate: SpeechRate }) {
  const [selected, setSelected] = useState<Cell['initial']>('zh');
  const selectedPhoneme = initialPhoneme(selected);

  const playSeries = (chars: string[]) => speech.speak(chars.join('，'), rate);

  return (
    <section aria-labelledby="contrast-title" className="space-y-8">
      <header className="space-y-2">
        <h2 id="contrast-title" className="font-ipa text-2xl font-bold text-ink">
          Sibilanti a confronto
        </h2>
        <p className="max-w-prose text-muted">
          Nove suoni che all’orecchio italiano sembrano tre. Cambia una sola cosa alla volta: lungo la riga si
          sposta la lingua, lungo la colonna si aggiunge il soffio. Tocca una casella per ascoltarla.
        </p>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full table-fixed border-separate border-spacing-1 text-center sm:border-spacing-1.5">
          <caption className="sr-only">Affricate e fricative per luogo di articolazione</caption>
          <thead>
            <tr>
              <td className="w-16 sm:w-24" />
              {COLUMNS.map((c, ci) => (
                <th key={c.place} scope="col" className="align-bottom font-normal">
                  <button
                    type="button"
                    onClick={() => playSeries(ROWS.map((r) => r.cells[ci]?.hanzi ?? ''))}
                    className="w-full rounded-md px-1 py-1 text-ink hover:bg-accent-soft"
                    aria-label={`Ascolta la colonna ${PLACE_IT[c.place]}`}
                  >
                    <span className="block hyphens-auto break-words text-xs font-bold sm:text-sm">{PLACE_IT[c.place]}</span>
                    <span className="block text-[0.7rem] leading-tight text-muted sm:text-xs">{c.hintIt}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.labelIt}>
                <th scope="row" className="text-left align-middle font-normal">
                  <button
                    type="button"
                    onClick={() => playSeries(row.cells.map((c) => c.hanzi))}
                    className="flex min-h-8 items-center gap-1 rounded-md py-1 pr-1 text-left text-xs leading-tight text-muted hover:text-ink"
                    aria-label={`Ascolta la riga: ${row.labelIt}`}
                  >
                    <Play size={12} aria-hidden className="shrink-0" />
                    {row.labelIt}
                  </button>
                </th>
                {row.cells.map((cell) => {
                  const active = cell.initial === selected;
                  return (
                    <td key={cell.initial} className="p-0">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelected(cell.initial);
                          speech.speak(cell.hanzi, rate);
                        }}
                        className={`flex w-full flex-col items-center rounded-lg border px-1 py-2 transition-colors ${
                          active ? 'border-accent bg-accent-soft' : 'border-line bg-surface hover:border-accent'
                        }`}
                      >
                        <span className="text-xl font-bold text-ink">{cell.initial}</span>
                        <span className="font-ipa text-base text-ink">{initialPhoneme(cell.initial)?.ipaStrict}</span>
                        <span className="mt-1 text-xs text-muted">
                          <span className="font-han text-sm text-ink">{cell.hanzi}</span> {pinyinOf(cell.numeric)}
                        </span>
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPhoneme && <PhonemeDetail p={selectedPhoneme} speech={speech} />}

      <div className="space-y-3">
        <h3 className="font-ipa text-xl font-bold text-ink">Con o senza soffio</h3>
        <p className="max-w-prose text-muted">
          In cinese b, d, g sono sorde come p, t, c italiane. Ciò che le distingue da p, t, k è il soffio
          (aspirazione), non la sonorità.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ASPIRATION_IDS.map((id) => {
            const p = phonemeById(id);
            if (p?.category !== 'initial') return null;
            const c = aspirationContrast(p);
            if (!c) return null;
            const other = phonemeById(c.contrastWithId);
            return (
              <li key={id} className="space-y-2 rounded-xl border border-line bg-surface p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-ink">
                    {p.pinyin} <span className="font-ipa font-normal">{p.ipaStrict}</span>
                    <span className="px-1.5 text-muted">/</span>
                    {other?.pinyin} <span className="font-ipa font-normal">{other?.ipaStrict}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => playSeries([c.pair[0].hanzi ?? '', c.pair[1].hanzi ?? ''])}
                    className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border border-line px-2.5 py-1text-xs font-bold text-ink hover:bg-accent-soft"
                  >
                    <Play size={12} aria-hidden /> Coppia
                  </button>
                </div>
                <PairSide s={c.pair[0]} speech={speech} />
                <PairSide s={c.pair[1]} speech={speech} />
              </li>
            );
          })}
        </ul>
      </div>

      <div className="space-y-3">
        <h3 className="font-ipa text-xl font-bold text-ink">Tre “i” diverse</h3>
        <p className="max-w-prose text-muted">
          La stessa lettera <b>i</b> del pinyin indica tre suoni. Dopo z, c, s e dopo zh, ch, sh, r la lingua resta
          nella posizione della consonante; negli altri casi è la i italiana.
        </p>
        <ul className="grid grid-cols-3 gap-2">
          {APICAL.map((a) => {
            const p = parseNumericSyllable(a.numeric);
            const fp = p ? finalPhoneme(p.final, p.initial) : undefined;
            return (
              <li key={a.hanzi}>
                <button
                  type="button"
                  onClick={() => speech.speak(a.hanzi, rate)}
                  className="flex w-full flex-col items-center rounded-xl border border-line bg-surface px-1 py-3 hover:border-accent"
                >
                  <span className="font-han text-3xl text-ink">{a.hanzi}</span>
                  <span className="font-ipa text-2xl text-ink">{fp?.ipaStrict}</span>
                  <span className="font-ipa text-sm text-muted">{ipaOf(a.numeric)}</span>
                  <span className="mt-1 text-xs text-muted">{a.noteIt}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
