import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  MapPin,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { dialogues as defaultDialogues } from '../../data/dialogues';
import { lexicon as defaultLexicon } from '../../data/lexicon';
import { SPEECH_RATES, useSpeech, type SpeechApi, type SpeechRate } from '../../hooks/useSpeech';
import type { DialogueLine, DialogueScenario, LexicalItem } from '../../types/curriculum';
import {
  DIFFICULTY_LABELS,
  REGISTER_LABELS,
  SECTOR_META,
  SECTOR_ORDER,
  buildLexiconMap,
  buildScenarioSpeechText,
  countDialoguesBySector,
  filterDialoguesBySector,
  formatIpaDisplay,
  resolveLexicalItems,
  type DialogueSectorFilter,
} from './dialogueHelpers';

export interface DialoguesProps {
  scenarios?: readonly DialogueScenario[];
  lexicalItems?: readonly LexicalItem[];
  onOpenInDictionary?: (item: LexicalItem) => void;
}

interface SpeechControlsProps {
  speech: SpeechApi;
  text: string;
  keyPrefix: string;
  ariaSubject: string;
  compact?: boolean;
}

function SpeechControls({
  speech,
  text,
  keyPrefix,
  ariaSubject,
  compact = false,
}: SpeechControlsProps) {
  return (
    <div className="inline-flex items-center gap-1.5" role="group" aria-label={`Audio ${ariaSubject}`}>
      {SPEECH_RATES.map(({ rate, label, nameIt }) => {
        const key = `${keyPrefix}@${rate}`;
        const active = speech.speakingKey === key;
        return (
          <button
            key={rate}
            type="button"
            disabled={!speech.supported}
            aria-pressed={active}
            aria-label={
              active
                ? `Ferma audio ${ariaSubject}`
                : `Ascolta ${ariaSubject} a velocità ${nameIt} (${label})`
            }
            onClick={() => {
              if (active) {
                speech.stop();
              } else {
                speech.speak(text, rate, key);
              }
            }}
            className={[
              'inline-flex items-center justify-center gap-1 rounded-lg border text-xs font-medium transition-colors',
              'disabled:cursor-not-allowed disabled:opacity-45',
              compact ? 'min-h-[36px] px-2.5 py-1.5' : 'min-h-[40px] px-3 py-1.5',
              active
                ? 'border-accent bg-accent text-white'
                : 'border-line bg-paper text-ink hover:border-accent/60 hover:text-accent',
            ].join(' ')}
          >
            {active ? (
              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

interface LexicalQuickCardProps {
  item: LexicalItem;
  speech: SpeechApi;
  onClose: () => void;
  onOpenInDictionary?: (item: LexicalItem) => void;
}

function LexicalQuickCard({
  item,
  speech,
  onClose,
  onOpenInDictionary,
}: LexicalQuickCardProps) {
  return (
    <div
      className="mt-2.5 rounded-xl border border-accent/30 bg-paper p-3.5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
      role="region"
      aria-label={`Scheda rapida per ${item.simplified}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="font-han text-2xl leading-none text-ink" lang="zh-CN">
              {item.simplified}
            </span>
            <span className="text-sm font-medium text-ink" lang="zh-Latn-pinyin">
              {item.pinyin}
            </span>
            <span className="font-ipa text-xs text-muted">{formatIpaDisplay(item.ipaStrict)}</span>
          </div>
          <p className="mt-1 text-sm font-medium text-ink">{item.meaningIt}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Chiudi anteprima voce"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {item.usageNoteIt && (
        <p className="mt-2 text-xs leading-relaxed text-muted">{item.usageNoteIt}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <SpeechControls
          speech={speech}
          text={item.simplified}
          keyPrefix={`lex-preview-${item.id}`}
          ariaSubject={item.simplified}
          compact
        />
        {onOpenInDictionary && (
          <button
            type="button"
            onClick={() => onOpenInDictionary(item)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Apri nel Dizionario</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

interface DialogueLineCardProps {
  line: DialogueLine;
  turnIndex: number;
  speakerTone: 'primary' | 'secondary';
  showTranscription: boolean;
  showTranslation: boolean;
  showNotes: boolean;
  lexiconMap: ReadonlyMap<string, LexicalItem>;
  speech: SpeechApi;
  selectedLexiconId: string | null;
  onSelectLexiconId: (id: string | null) => void;
  onOpenInDictionary?: (item: LexicalItem) => void;
}

function DialogueLineCard({
  line,
  turnIndex,
  speakerTone,
  showTranscription,
  showTranslation,
  showNotes,
  lexiconMap,
  speech,
  selectedLexiconId,
  onSelectLexiconId,
  onOpenInDictionary,
}: DialogueLineCardProps) {
  const lineItems = useMemo(
    () => resolveLexicalItems(line.lexicalItemIds, lexiconMap),
    [line.lexicalItemIds, lexiconMap],
  );
  const activeItem =
    selectedLexiconId !== null
      ? (lineItems.find((item) => item.id === selectedLexiconId) ?? null)
      : null;

  const isLineSpeaking =
    speech.speakingKey === `line-${line.id}@0.7` || speech.speakingKey === `line-${line.id}@1`;

  return (
    <li
      className={[
        'rounded-xl border bg-surface p-4 transition-colors sm:p-5',
        isLineSpeaking ? 'border-accent/70 ring-1 ring-accent/20' : 'border-line',
      ].join(' ')}
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={[
              'inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md px-1.5 text-[0.7rem] font-semibold tabular-nums',
              speakerTone === 'primary'
                ? 'bg-ink text-paper'
                : 'border border-accent/30 bg-accent-soft text-accent',
            ].join(' ')}
            aria-hidden="true"
          >
            {String(turnIndex + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{line.speaker}</p>
            <p className="truncate text-xs text-muted">{line.roleIt}</p>
          </div>
        </div>

        <SpeechControls
          speech={speech}
          text={line.simplified}
          keyPrefix={`line-${line.id}`}
          ariaSubject={`battuta ${turnIndex + 1}`}
          compact
        />
      </div>

      <div className="mt-3.5 space-y-1.5">
        <p className="font-han text-[1.45rem] leading-snug tracking-[0.01em] text-ink sm:text-[1.6rem]" lang="zh-CN">
          {line.simplified}
        </p>

        {showTranscription && (
          <>
            <p className="text-[0.95rem] font-medium leading-relaxed text-ink/90" lang="zh-Latn-pinyin">
              {line.pinyin}
            </p>
            <p className="font-ipa text-[0.875rem] leading-relaxed text-muted break-words">
              {formatIpaDisplay(line.ipaStrict)}
            </p>
          </>
        )}
      </div>

      {showTranslation && (
        <p className="mt-3 border-t border-line/80 pt-2.5 text-[0.95rem] leading-relaxed text-ink/90">
          {line.translationIt}
        </p>
      )}

      {showNotes && line.contextNoteIt && (
        <div className="mt-3 rounded-lg border border-line/80 bg-paper px-3 py-2 text-xs leading-relaxed text-muted">
          <span className="font-semibold text-ink">Nota Shenzhen · </span>
          {line.contextNoteIt}
        </div>
      )}

      {lineItems.length > 0 && (
        <div className="mt-3">
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Voci del dizionario nella battuta">
            {lineItems.map((item) => {
              const selected = selectedLexiconId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={selected}
                  onClick={() => onSelectLexiconId(selected ? null : item.id)}
                  className={[
                    'inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors',
                    selected
                      ? 'border-accent bg-accent-soft font-semibold text-accent'
                      : 'border-line bg-paper text-ink hover:border-accent/50 hover:text-accent',
                  ].join(' ')}
                >
                  <span className="font-han text-sm leading-none" lang="zh-CN">
                    {item.simplified}
                  </span>
                  <span className="text-muted">{item.pinyin}</span>
                </button>
              );
            })}
          </div>

          {activeItem && (
            <LexicalQuickCard
              item={activeItem}
              speech={speech}
              onClose={() => onSelectLexiconId(null)}
              {...(onOpenInDictionary ? { onOpenInDictionary } : {})}
            />
          )}
        </div>
      )}
    </li>
  );
}

export function Dialogues({
  scenarios = defaultDialogues,
  lexicalItems = defaultLexicon,
  onOpenInDictionary,
}: DialoguesProps) {
  const [sector, setSector] = useState<DialogueSectorFilter>('all');
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [showTranscription, setShowTranscription] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [selectedChipByLine, setSelectedChipByLine] = useState<Record<string, string | null>>({});

  const speech = useSpeech();

  const lexiconMap = useMemo(() => buildLexiconMap(lexicalItems), [lexicalItems]);
  const counts = useMemo(() => countDialoguesBySector(scenarios), [scenarios]);
  const filteredScenarios = useMemo(
    () => filterDialoguesBySector(scenarios, sector),
    [scenarios, sector],
  );

  const activeScenario = useMemo(
    () =>
      activeScenarioId !== null
        ? (filteredScenarios.find((item) => item.id === activeScenarioId) ?? null)
        : null,
    [filteredScenarios, activeScenarioId],
  );

  const activeIndex = activeScenario
    ? filteredScenarios.findIndex((item) => item.id === activeScenario.id)
    : -1;

  const scenarioLexiconItems = useMemo(
    () =>
      activeScenario ? resolveLexicalItems(activeScenario.lexicalItemIds, lexiconMap) : [],
    [activeScenario, lexiconMap],
  );

  const speakerToneMap = useMemo(() => {
    const map = new Map<string, 'primary' | 'secondary'>();
    if (!activeScenario) return map;
    for (const line of activeScenario.lines) {
      if (!map.has(line.speaker)) {
        map.set(line.speaker, map.size % 2 === 0 ? 'primary' : 'secondary');
      }
    }
    return map;
  }, [activeScenario]);

  const handleSectorChange = (nextSector: DialogueSectorFilter) => {
    speech.stop();
    setSector(nextSector);
    setSelectedChipByLine({});
    if (activeScenarioId !== null) {
      const stillVisible = filterDialoguesBySector(scenarios, nextSector).some(
        (scenario) => scenario.id === activeScenarioId,
      );
      if (!stillVisible) {
        setActiveScenarioId(null);
      }
    }
  };

  const openScenario = (id: string) => {
    speech.stop();
    setSelectedChipByLine({});
    setActiveScenarioId(id);
    window.scrollTo({ top: 0 });
  };

  const closeScenario = () => {
    speech.stop();
    setSelectedChipByLine({});
    setActiveScenarioId(null);
  };

  const handleOpenInDictionary = (item: LexicalItem) => {
    speech.stop();
    onOpenInDictionary?.(item);
  };

  const speakWordQuick = (item: LexicalItem, rate: SpeechRate) => {
    const key = `glossary-${item.id}@${rate}`;
    if (speech.speakingKey === key) {
      speech.stop();
    } else {
      speech.speak(item.simplified, rate, key);
    }
  };

  return (
    <div className="app-page">
      <header className="mb-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
          <span
            className="inline-flex h-5 w-5 items-center justify-center rounded border border-accent/35 bg-accent-soft font-han text-[0.75rem] font-normal normal-case tracking-normal text-accent"
            lang="zh-CN"
            aria-hidden="true"
          >
            深
          </span>
          <span>Shenzhen · Scenari reali</span>
        </div>
        <h1 className="mt-1.5 text-[1.75rem] font-bold tracking-[-0.02em] text-ink">Dialoghi</h1>
        <p className="mt-1 text-sm text-muted">
          Mini-dialoghi operativi tra ristorazione, affari e Huaqiangbei con Pinyin, IPA, note locali e audio{' '}
          <span className="font-mono text-xs text-ink">zh-CN</span>.
        </p>
      </header>

      <nav
        aria-label="Filtra dialoghi per settore"
        className="mb-5 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-pressed={sector === 'all'}
          onClick={() => handleSectorChange('all')}
          className={[
            'inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors',
            sector === 'all'
              ? 'border-ink bg-ink text-paper'
              : 'border-line bg-surface text-ink hover:border-ink/40',
          ].join(' ')}
        >
          <span>Tutti</span>
          <span
            className={[
              'text-xs tabular-nums',
              sector === 'all' ? 'text-paper/75' : 'text-muted',
            ].join(' ')}
          >
            {counts.all}
          </span>
        </button>

        {SECTOR_ORDER.map((sectorId) => {
          const meta = SECTOR_META[sectorId];
          const active = sector === sectorId;
          return (
            <button
              key={sectorId}
              type="button"
              aria-pressed={active}
              onClick={() => handleSectorChange(sectorId)}
              className={[
                'inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors',
                active
                  ? 'border-accent bg-accent text-white'
                  : 'border-line bg-surface text-ink hover:border-accent/50',
              ].join(' ')}
            >
              <span
                className={[
                  'font-han text-sm leading-none',
                  active ? 'text-white' : 'text-accent',
                ].join(' ')}
                lang="zh-CN"
                aria-hidden="true"
              >
                {meta.seal}
              </span>
              <span>{meta.shortLabel}</span>
              <span
                className={[
                  'text-xs tabular-nums',
                  active ? 'text-white/80' : 'text-muted',
                ].join(' ')}
              >
                {counts[sectorId]}
              </span>
            </button>
          );
        })}
      </nav>

      {speech.status !== 'ready' && (
        <p
          role="status"
          className="mb-4 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs text-muted"
        >
          {speech.status === 'unsupported'
            ? 'La sintesi vocale non è disponibile in questo browser: puoi comunque leggere tutti i dialoghi con Pinyin e IPA.'
            : 'Nessuna voce mandarino (zh-CN) rilevata sul dispositivo: l’audio userà la voce predefinita del sistema.'}
        </p>
      )}

      {activeScenario === null ? (
        <section aria-label="Elenco scenari dialogici">
          {sector !== 'all' && (
            <p className="mb-3.5 text-xs text-muted">
              <strong className="font-semibold text-ink">{SECTOR_META[sector].label}</strong> —{' '}
              {SECTOR_META[sector].descriptionIt}.
            </p>
          )}

          {filteredScenarios.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface p-6 text-center text-sm text-muted">
              Nessun dialogo disponibile in questo settore.
            </div>
          ) : (
            <ul className="space-y-3">
              {filteredScenarios.map((scenario) => {
                const meta = SECTOR_META[scenario.domain];
                const previewWords = resolveLexicalItems(scenario.lexicalItemIds, lexiconMap).slice(
                  0,
                  5,
                );
                return (
                  <li key={scenario.id}>
                    <button
                      type="button"
                      onClick={() => openScenario(scenario.id)}
                      className="group block w-full rounded-xl border border-line bg-surface p-4 text-left transition-colors hover:border-accent/55 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-md border border-accent/30 bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">
                            <span className="font-han font-normal" lang="zh-CN" aria-hidden="true">
                              {meta.seal}
                            </span>
                            <span>{meta.shortLabel}</span>
                          </span>
                          <span className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-muted">
                            {DIFFICULTY_LABELS[scenario.difficulty]}
                          </span>
                          <span className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-muted">
                            {REGISTER_LABELS[scenario.register]}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-muted tabular-nums">
                          {scenario.lines.length} battute
                        </span>
                      </div>

                      <h2 className="mt-2.5 text-base font-bold leading-snug text-ink transition-colors group-hover:text-accent sm:text-[1.05rem]">
                        {scenario.titleIt}
                      </h2>

                      <p className="mt-1 flex items-start gap-1.5 text-xs text-muted">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent/80" aria-hidden="true" />
                        <span>{scenario.locationIt}</span>
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink/85">{scenario.summaryIt}</p>

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {previewWords.map((word) => (
                            <span
                              key={word.id}
                              className="rounded-md bg-paper px-2 py-0.5 font-han text-xs text-ink"
                              lang="zh-CN"
                            >
                              {word.simplified}
                            </span>
                          ))}
                          {scenario.lexicalItemIds.length > previewWords.length && (
                            <span className="text-xs text-muted">
                              +{scenario.lexicalItemIds.length - previewWords.length}
                            </span>
                          )}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                          <span>Apri dialogo</span>
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ) : (
        <article aria-label={activeScenario.titleIt}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeScenario}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink/40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Tutti i dialoghi</span>
            </button>

            <div className="flex items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-muted tabular-nums">
                {activeIndex + 1} / {filteredScenarios.length}
              </span>
              <button
                type="button"
                disabled={activeIndex <= 0}
                onClick={() => {
                  const prev = filteredScenarios[activeIndex - 1];
                  if (prev) openScenario(prev.id);
                }}
                aria-label="Dialogo precedente"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={activeIndex < 0 || activeIndex >= filteredScenarios.length - 1}
                onClick={() => {
                  const next = filteredScenarios[activeIndex + 1];
                  if (next) openScenario(next.id);
                }}
                aria-label="Dialogo successivo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-ink/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <section className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md border border-accent/30 bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">
                <span className="font-han font-normal" lang="zh-CN" aria-hidden="true">
                  {SECTOR_META[activeScenario.domain].seal}
                </span>
                <span>{SECTOR_META[activeScenario.domain].label}</span>
              </span>
              <span className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-muted">
                {DIFFICULTY_LABELS[activeScenario.difficulty]}
              </span>
              <span className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs text-muted">
                {REGISTER_LABELS[activeScenario.register]}
              </span>
            </div>

            <h2 className="mt-2.5 text-xl font-bold leading-snug tracking-[-0.015em] text-ink">
              {activeScenario.titleIt}
            </h2>

            <p className="mt-1.5 flex items-start gap-1.5 text-xs text-muted">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
              <span>{activeScenario.locationIt}</span>
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink/90">{activeScenario.summaryIt}</p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted">Ascolta tutto:</span>
                <SpeechControls
                  speech={speech}
                  text={buildScenarioSpeechText(activeScenario)}
                  keyPrefix={`scenario-${activeScenario.id}`}
                  ariaSubject="l'intero dialogo"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" aria-label="Opzioni di lettura">
                <button
                  type="button"
                  aria-pressed={showTranscription}
                  onClick={() => setShowTranscription((v) => !v)}
                  className={[
                    'inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors',
                    showTranscription
                      ? 'border-ink/25 bg-paper text-ink'
                      : 'border-line bg-surface text-muted',
                  ].join(' ')}
                >
                  {showTranscription ? (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>Pinyin · IPA</span>
                </button>
                <button
                  type="button"
                  aria-pressed={showTranslation}
                  onClick={() => setShowTranslation((v) => !v)}
                  className={[
                    'inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors',
                    showTranslation
                      ? 'border-ink/25 bg-paper text-ink'
                      : 'border-line bg-surface text-muted',
                  ].join(' ')}
                >
                  {showTranslation ? (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>Italiano</span>
                </button>
                <button
                  type="button"
                  aria-pressed={showNotes}
                  onClick={() => setShowNotes((v) => !v)}
                  className={[
                    'inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors',
                    showNotes
                      ? 'border-ink/25 bg-paper text-ink'
                      : 'border-line bg-surface text-muted',
                  ].join(' ')}
                >
                  {showNotes ? (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>Note</span>
                </button>
              </div>
            </div>
          </section>

          <aside
            aria-label="Nota pratica su Shenzhen"
            className="mt-4 rounded-r-xl border border-line border-l-[3px] border-l-accent bg-accent-soft/45 px-4 py-3.5"
          >
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prassi a Shenzhen</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/90">
              {activeScenario.localPracticeNoteIt}
            </p>
          </aside>

          <ol className="mt-4 space-y-3" aria-label="Battute del dialogo">
            {activeScenario.lines.map((line, index) => (
              <DialogueLineCard
                key={line.id}
                line={line}
                turnIndex={index}
                speakerTone={speakerToneMap.get(line.speaker) ?? 'primary'}
                showTranscription={showTranscription}
                showTranslation={showTranslation}
                showNotes={showNotes}
                lexiconMap={lexiconMap}
                speech={speech}
                selectedLexiconId={selectedChipByLine[line.id] ?? null}
                onSelectLexiconId={(id) =>
                  setSelectedChipByLine((prev) => ({ ...prev, [line.id]: id }))
                }
                {...(onOpenInDictionary ? { onOpenInDictionary: handleOpenInDictionary } : {})}
              />
            ))}
          </ol>

          {scenarioLexiconItems.length > 0 && (
            <section
              aria-label="Vocabolario dello scenario"
              className="mt-6 rounded-xl border border-line bg-surface p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-ink">
                  <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Vocabolario nel Dizionario</span>
                </h3>
                <span className="text-xs text-muted tabular-nums">
                  {scenarioLexiconItems.length} voci
                </span>
              </div>

              <ul className="mt-3 divide-y divide-line/80">
                {scenarioLexiconItems.map((item) => {
                  const speaking = speech.speakingKey === `glossary-${item.id}@1`;
                  return (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-1 last:pb-0"
                    >
                      <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
                        <span className="font-han text-lg text-ink" lang="zh-CN">
                          {item.simplified}
                        </span>
                        <span className="text-xs font-medium text-muted" lang="zh-Latn-pinyin">
                          {item.pinyin}
                        </span>
                        <span className="truncate text-sm text-ink/85">{item.meaningIt}</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          disabled={!speech.supported}
                          aria-pressed={speaking}
                          aria-label={
                            speaking
                              ? `Ferma audio per ${item.simplified}`
                              : `Ascolta ${item.simplified}`
                          }
                          onClick={() => speakWordQuick(item, 1)}
                          className={[
                            'inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors disabled:opacity-45',
                            speaking
                              ? 'border-accent bg-accent text-white'
                              : 'border-line bg-paper text-ink hover:border-accent/60 hover:text-accent',
                          ].join(' ')}
                        >
                          {speaking ? (
                            <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        {onOpenInDictionary && (
                          <button
                            type="button"
                            onClick={() => handleOpenInDictionary(item)}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:bg-accent-soft hover:text-accent"
                          >
                            <span>Dizionario</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </article>
      )}
    </div>
  );
}

export default Dialogues;
