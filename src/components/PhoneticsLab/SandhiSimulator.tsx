import { useId, useMemo, useState } from 'react';
import { ArrowDown, ListRestart } from 'lucide-react';
import { CITATION_TONE_LETTERS } from '../../utils/pinyin';
import {
  applySandhi,
  SANDHI_RULE_INFO,
  type SandhiResult,
  type SandhiSyllable,
  tokenize,
  ttsText,
} from '../../utils/sandhi';
import { SpeakButtons } from './SpeakButtons';
import { TONE_COLOR, ToneContour } from './ToneContour';
import type { SpeechApi } from './useSpeech';

interface Preset {
  input: string;
  it: string;
}

/** Esempi con carattere per sillaba: gli spazi delimitano le parole prosodiche. */
const PRESET_GROUPS: { title: string; presets: Preset[] }[] = [
  {
    title: '3° + 3°',
    presets: [
      { input: '你ni3好hao3', it: 'ciao' },
      { input: '可ke3以yi3', it: 'potere' },
      { input: '展zhan3览lan3馆guan3', it: 'padiglione espositivo' },
      { input: '小xiao3 雨yu3伞san3', it: 'piccolo ombrello' },
      { input: '我wo3 很hen3好hao3', it: 'sto bene' },
    ],
  },
  {
    title: '一 yī',
    presets: [
      { input: '一yi1个ge4', it: 'uno (classificatore)' },
      { input: '一yi1天tian1', it: 'un giorno' },
      { input: '一yi1起qi3', it: 'insieme' },
      { input: '一yi1直zhi2', it: 'sempre' },
      { input: '第di4一yi1', it: 'primo' },
      { input: '看kan4一yi1看kan4', it: 'dare un’occhiata' },
    ],
  },
  {
    title: '不 bù',
    presets: [
      { input: '不bu4是shi4', it: 'non è' },
      { input: '不bu4去qu4', it: 'non andare' },
      { input: '不bu4好hao3', it: 'non buono' },
      { input: '是shi4不bu4是shi4', it: 'è o non è?' },
      { input: '不bu4 想xiang3走zou3', it: 'non voler andare' },
    ],
  },
];

const DEFAULT_INPUT = '小xiao3 雨yu3伞san3';

const REALIZATION_IT: Record<SandhiSyllable['realization'], string> = {
  citation: 'contorno pieno',
  'half-third': 'mezzo 3° tono',
  'falling-53': '4° compresso',
  neutral: 'tono neutro',
};

function SyllableColumn({ s }: { s: SandhiSyllable }) {
  const changed = s.surfaceTone !== s.underlyingTone;
  const underlyingLetters = CITATION_TONE_LETTERS[s.underlyingTone] || '˧';
  const title = `${s.pinyinUnderlying}: tono lessicale ${s.underlyingTone}, realizzato ${s.pinyinSurface} ${s.toneLetters}`;
  return (
    <div className="flex w-[5.5rem] shrink-0 flex-col items-center gap-1 text-center">
      <span className="h-10 font-han text-[2rem] leading-10 text-ink">{s.token.hanzi ?? ''}</span>
      <span className={`text-sm ${changed ? 'text-muted line-through decoration-seal/70' : 'text-muted'}`}>
        {s.pinyinUnderlying}
      </span>
      <span className="text-xl font-bold" style={{ color: TONE_COLOR[s.surfaceTone] }}>
        {s.pinyinSurface}
      </span>
      <ToneContour
        surface={s.toneLetters}
        surfaceTone={s.surfaceTone}
        underlying={changed || s.realization !== 'citation' ? underlyingLetters : undefined}
        title={title}
      />
      <span className="font-ipa text-base text-ink">[{s.ipaSurface}]</span>
      <span className="min-h-8 text-[0.7rem] leading-tight text-muted">
        {s.rules.length > 0 ? (
          <span className="inline-block rounded-sm border border-seal px-1 py-0.5 font-bold text-seal">
            {SANDHI_RULE_INFO[s.rules[0] ?? 'third-tone'].labelIt}
          </span>
        ) : (
          REALIZATION_IT[s.realization]
        )}
      </span>
    </div>
  );
}

function ResultTable({ r }: { r: SandhiResult }) {
  const rows: { label: string; lexical: string; surface: string; ipa?: boolean }[] = [
    { label: 'Pinyin', lexical: r.pinyinUnderlying, surface: r.pinyinSurface },
    { label: 'IPA', lexical: r.ipaUnderlying, surface: r.ipaSurface, ipa: true },
  ];
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
      {rows.map((row) => (
        <div key={row.label} className="contents">
          <dt className="pt-0.5 text-muted">{row.label}</dt>
          <dd className="min-w-0">
            <div className={`break-words text-muted ${row.ipa ? 'font-ipa text-base' : ''}`}>{row.lexical}</div>
            <div className="flex items-center gap-1 text-muted" aria-hidden>
              <ArrowDown size={12} />
            </div>
            <div className={`break-words font-bold text-ink ${row.ipa ? 'font-ipa text-lg' : 'text-base'}`}>
              {row.surface}
            </div>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SandhiSimulator({ speech }: { speech: SpeechApi }) {
  const [input, setInput] = useState(DEFAULT_INPUT);
  const [inferYiBu, setInferYiBu] = useState(true);
  const inputId = useId();
  const helpId = useId();

  const { result, errors } = useMemo(() => {
    const t = tokenize(input);
    return { result: applySandhi(t.tokens, { inferYiBuFromPinyin: inferYiBu }), errors: t.errors };
  }, [input, inferYiBu]);

  const hasSyllables = result.syllables.length > 0;
  const allHanzi = hasSyllables && result.syllables.every((s) => s.token.hanzi !== undefined);

  return (
    <section aria-labelledby="sandhi-title" className="space-y-6">
      <header className="space-y-2">
        <h2 id="sandhi-title" className="font-ipa text-2xl font-bold text-ink">
          Simulatore di tone sandhi
        </h2>
        <p className="max-w-prose text-muted">
          I toni cambiano a contatto con i vicini. Scrivi una frase o scegli un esempio: la linea tratteggiata
          è il tono del dizionario, quella colorata è ciò che si pronuncia davvero.
        </p>
      </header>

      <div className="space-y-2">
        <label htmlFor={inputId} className="block font-bold text-ink">
          Sillabe
        </label>
        <div className="flex gap-2">
          <input
            id={inputId}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-describedby={helpId}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2.5 text-lg text-ink placeholder:text-muted focus:border-accent"
            placeholder="ni3hao3"
          />
          <button
            type="button"
            onClick={() => setInput('')}
            aria-label="Svuota il campo"
            className="grid size-12 shrink-0 place-items-center rounded-lg border border-line bg-surface text-muted hover:text-ink"
          >
            <ListRestart size={18} aria-hidden />
          </button>
        </div>
        <p id={helpId} className="max-w-prose text-sm text-muted">
          Pinyin con numeri (<code>ni3hao3</code>) o accenti (<code>nǐhǎo</code>). Lo spazio separa le parole
          prosodiche: <code>xiao3 yu3san3</code> e <code>xiao3yu3san3</code> si pronunciano diversamente. Un
          carattere prima della sillaba la etichetta (<code>不bu4</code>); <code>*</code> la esclude dai sandhi.
        </p>
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={inferYiBu}
            onChange={(e) => setInferYiBu(e.target.checked)}
            className="size-4 accent-[var(--accent)]"
          />
          Tratta <code>yi1</code> e <code>bu4</code> senza carattere come 一 e 不
        </label>
      </div>

      <div className="space-y-3">
        {PRESET_GROUPS.map((g) => (
          <div key={g.title} className="flex flex-wrap items-baseline gap-2">
            <span className="w-14 shrink-0 font-ipa font-bold text-ink">{g.title}</span>
            {g.presets.map((p) => {
              const active = p.input === input;
              return (
                <button
                  key={p.input}
                  type="button"
                  onClick={() => setInput(p.input)}
                  aria-pressed={active}
                  title={p.it}
                  className={`rounded-full border px-3 py-1 font-han text-base transition-colors ${
                    active ? 'border-accent bg-accent text-surface' : 'border-line bg-surface text-ink hover:border-accent'
                  }`}
                >
                  {p.input.replace(/[a-zü:]+[0-5]?\*?/g, '')}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="space-y-1 rounded-lg border border-seal/60 px-3 py-2 text-sm text-seal">
          {errors.map((e) => (
            <li key={e}>{e}. Controlla l’ortografia o il numero del tono (1–5).</li>
          ))}
        </ul>
      )}

      {hasSyllables ? (
        <div className="space-y-5 rounded-xl border border-line bg-surface p-4">
          <ol
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
            aria-label="Sillabe: tono lessicale e tono realizzato"
          >
            {result.syllables.map((s, i) => {
              const prev = result.syllables[i - 1];
              const boundary = prev !== undefined && prev.token.wordIndex !== s.token.wordIndex;
              return (
                <li key={i} className={`flex ${boundary ? 'border-l border-dashed border-line pl-2' : ''}`}>
                  <SyllableColumn s={s} />
                </li>
              );
            })}
          </ol>

          <ResultTable r={result} />

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-ink">Con sandhi</span>
              <SpeakButtons speech={speech} text={ttsText(result)} label="la frase con sandhi" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-ink">Sillaba per sillaba</span>
              <SpeakButtons speech={speech} text={ttsText(result, true)} label="le sillabe separate" />
            </div>
          </div>
          {!allHanzi && (
            <p className="text-xs text-muted">
              Senza caratteri la voce legge il pinyin, con risultati che dipendono dal sistema. Per un ascolto
              affidabile usa gli esempi o etichetta le sillabe con i caratteri.
            </p>
          )}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-line p-6 text-center text-muted">
          Scrivi almeno una sillaba, ad esempio <code>ni3hao3</code>, oppure tocca un esempio.
        </p>
      )}

      {result.appliedRules.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-ipa text-lg font-bold text-ink">Regole applicate</h3>
          <ul className="space-y-2">
            {result.appliedRules.map((id) => (
              <li key={id} className="border-l-2 border-seal pl-3">
                <p className="font-bold text-ink">{SANDHI_RULE_INFO[id].labelIt}</p>
                <p className="max-w-prose text-sm text-muted">{SANDHI_RULE_INFO[id].descriptionIt}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
