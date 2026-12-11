import { useCallback, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Blocks,
  CheckCircle2,
  Download,
  Ear,
  Grid2x2Check,
  RotateCcw,
  Sparkles,
  Upload,
} from 'lucide-react';
import { lexicon as defaultLexicon } from '../../data/lexicon';
import { phonemes as defaultPhonemes } from '../../data/phonemes';
import type { Domain, LexicalItem, Phoneme } from '../../types/curriculum';
import {
  MASTERY_LABELS_IT,
  buildSrsBackupFilename,
  parseSrsBackup,
  useSRS,
  type SrsErrorKind,
} from '../../hooks/useSRS';
import { MinimalPairsDrill } from './MinimalPairsDrill';
import { RadicalBuilderDrill } from './RadicalBuilderDrill';
import { PatternMatrixDrill } from './PatternMatrixDrill';
import { SessionSummary } from './SessionSummary';
import {
  buildMinimalPairQuestions,
  buildPatternMatrixQuestions,
  buildRadicalBuilderQuestions,
} from './drillGenerators';
import type {
  DrillMode,
  MinimalPairQuestion,
  MinimalPairSubtype,
  PatternMatrixQuestion,
  RadicalBuilderQuestion,
  SessionAttempt,
} from './drillTypes';
import { DOMAIN_META } from './toneUtils';

export interface DrillsProps {
  lexicalItems?: readonly LexicalItem[];
  phonemes?: readonly Phoneme[];
  initialDomain?: Domain | 'all';
}

type ActiveSession =
  | {
      phase: 'drill';
      mode: 'minimal-pairs';
      label: string;
      questions: MinimalPairQuestion[];
      sessionKey: number;
    }
  | {
      phase: 'drill';
      mode: 'radical-builder';
      label: string;
      questions: RadicalBuilderQuestion[];
      sessionKey: number;
    }
  | {
      phase: 'drill';
      mode: 'pattern-matrix';
      label: string;
      questions: PatternMatrixQuestion[];
      sessionKey: number;
    }
  | {
      phase: 'summary';
      mode: DrillMode;
      label: string;
      attempts: SessionAttempt[];
    };

const DOMAIN_FILTERS: Array<{ id: Domain | 'all'; label: string; seal?: string }> = [
  { id: 'all', label: 'Tutti' },
  { id: 'core', label: DOMAIN_META.core.labelIt, seal: DOMAIN_META.core.seal },
  { id: 'food', label: DOMAIN_META.food.labelIt, seal: DOMAIN_META.food.seal },
  { id: 'business', label: DOMAIN_META.business.labelIt, seal: DOMAIN_META.business.seal },
  { id: 'tech', label: DOMAIN_META.tech.labelIt, seal: DOMAIN_META.tech.seal },
];

const ERROR_AREA_LABELS: Record<SrsErrorKind, string> = {
  tone: 'Toni e contorni tonali',
  phoneme: 'Consonanti e coppie IPA',
  character: 'Radicali e caratteri',
  meaning: 'Sintassi e significato',
};

const MAX_BACKUP_FILE_BYTES = 5 * 1024 * 1024;

type BackupFeedback =
  | { tone: 'ok'; message: string }
  | { tone: 'error'; message: string }
  | null;

interface PendingImport {
  rawJson: string;
  fileName: string;
  cardsCount: number;
}

export function Drills({
  lexicalItems = defaultLexicon,
  phonemes = defaultPhonemes,
  initialDomain = 'all',
}: DrillsProps) {
  const [domain, setDomain] = useState<Domain | 'all'>(initialDomain);
  const [pairSubtype, setPairSubtype] = useState<MinimalPairSubtype | 'all'>('all');
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupFeedback, setBackupFeedback] = useState<BackupFeedback>(null);
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const srs = useSRS({
    lexicalItems,
    phonemes,
    dailyGoal: 15,
    newItemsPerDay: 8,
  });

  const handleExportBackup = useCallback(() => {
    try {
      const json = srs.exportProgress();
      const filename = buildSrsBackupFilename();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setPendingImport(null);
      setBackupFeedback({
        tone: 'ok',
        message:
          srs.stats.totalTracked > 0
            ? `Backup esportato (${srs.stats.totalTracked} voci) in ${filename}.`
            : `Backup esportato in ${filename} (storico attualmente vuoto).`,
      });
    } catch {
      setBackupFeedback({
        tone: 'error',
        message: 'Impossibile esportare il file JSON da questo browser.',
      });
    }
  }, [srs]);

  const handleImportFileSelected = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const inputEl = event.target;
      const file = inputEl.files?.[0];
      inputEl.value = '';
      if (!file) return;

      setConfirmReset(false);
      setPendingImport(null);

      if (file.size > MAX_BACKUP_FILE_BYTES) {
        setBackupFeedback({
          tone: 'error',
          message:
            'File troppo grande (limite 5 MB). I progressi attuali non sono stati modificati.',
        });
        return;
      }

      let text: string;
      try {
        text = await file.text();
      } catch {
        setBackupFeedback({
          tone: 'error',
          message:
            'Impossibile leggere il file selezionato. I progressi attuali sono rimasti invariati.',
        });
        return;
      }

      const preview = parseSrsBackup(text, srs.dailyGoal);
      if (!preview.ok) {
        setBackupFeedback({ tone: 'error', message: preview.error });
        return;
      }

      // Se esistono già progressi locali, chiedi conferma esplicita prima di sovrascriverli
      if (srs.stats.totalTracked > 0) {
        setBackupFeedback(null);
        setPendingImport({
          rawJson: text,
          fileName: file.name,
          cardsCount: preview.importedCardsCount,
        });
        return;
      }

      const applied = srs.importProgress(text);
      if (!applied.ok) {
        setBackupFeedback({ tone: 'error', message: applied.error });
        return;
      }
      setBackupFeedback({
        tone: 'ok',
        message: `Backup importato da ${file.name}: ripristinate ${applied.importedCardsCount} voci.`,
      });
    },
    [srs],
  );

  const handleConfirmImport = useCallback(() => {
    if (!pendingImport) return;
    const applied = srs.importProgress(pendingImport.rawJson);
    const { fileName } = pendingImport;
    setPendingImport(null);
    if (!applied.ok) {
      setBackupFeedback({ tone: 'error', message: applied.error });
      return;
    }
    setBackupFeedback({
      tone: 'ok',
      message: `Backup importato da ${fileName}: ripristinate ${applied.importedCardsCount} voci.`,
    });
  }, [pendingImport, srs]);

  const filteredQueue = useMemo(
    () => srs.getDailyQueue({ domain, maxItems: 20 }),
    [srs, domain],
  );

  const weakCards = useMemo(() => srs.getWeakItems(4), [srs]);

  const lexicalById = useMemo(() => {
    const map = new Map<string, LexicalItem>();
    for (const item of lexicalItems) map.set(item.id, item);
    return map;
  }, [lexicalItems]);

  const phonemeById = useMemo(() => {
    const map = new Map<string, Phoneme>();
    for (const p of phonemes) map.set(p.id, p);
    return map;
  }, [phonemes]);

  const handleRecordAttempt = useCallback(
    (attempt: SessionAttempt) => {
      srs.recordReview({
        itemId: attempt.itemId,
        itemKind: attempt.itemKind,
        domain: attempt.domain,
        isCorrect: attempt.isCorrect,
        ...(attempt.errorKind ? { errorKind: attempt.errorKind } : {}),
        responseTimeMs: attempt.responseTimeMs,
      });
    },
    [srs],
  );

  const startMinimalPairs = useCallback(
    (options?: {
      subtype?: MinimalPairSubtype | 'all';
      onlyItemIds?: readonly string[];
      label?: string;
    }) => {
      const resolvedSubtype = options?.subtype ?? pairSubtype;
      const questions = buildMinimalPairQuestions({
        phonemes,
        lexicalItems,
        dailyQueue: filteredQueue,
        subtype: resolvedSubtype,
        domain,
        limit: 8,
        ...(options?.onlyItemIds ? { onlyItemIds: options.onlyItemIds } : {}),
      });
      const defaultLabel =
        resolvedSubtype === 'tone'
          ? 'Coppie Minime · Toni'
          : resolvedSubtype === 'consonant'
            ? 'Coppie Minime · Consonanti'
            : 'Coppie Minime';
      setSession({
        phase: 'drill',
        mode: 'minimal-pairs',
        label: options?.label ?? defaultLabel,
        questions,
        sessionKey: Date.now(),
      });
    },
    [domain, filteredQueue, lexicalItems, pairSubtype, phonemes],
  );

  const startRadicalBuilder = useCallback(
    (options?: { onlyItemIds?: readonly string[]; label?: string }) => {
      const questions = buildRadicalBuilderQuestions({
        lexicalItems,
        dailyQueue: filteredQueue,
        domain,
        limit: 6,
        ...(options?.onlyItemIds ? { onlyItemIds: options.onlyItemIds } : {}),
      });
      setSession({
        phase: 'drill',
        mode: 'radical-builder',
        label: options?.label ?? 'Costruttore di Radicali',
        questions,
        sessionKey: Date.now(),
      });
    },
    [domain, filteredQueue, lexicalItems],
  );

  const startPatternMatrix = useCallback(
    (options?: { onlyItemIds?: readonly string[]; label?: string }) => {
      const questions = buildPatternMatrixQuestions({
        domain,
        limit: 6,
        ...(options?.onlyItemIds ? { onlyItemIds: options.onlyItemIds } : {}),
      });
      setSession({
        phase: 'drill',
        mode: 'pattern-matrix',
        label: options?.label ?? 'Matrice Sintattica',
        questions,
        sessionKey: Date.now(),
      });
    },
    [domain],
  );

  /** Avvia il drill più adatto alla cima della coda SRS giornaliera. */
  const startDailyQueueSession = useCallback(() => {
    const top = filteredQueue[0];
    if (!top || top.recommendedDrill === 'minimal-pairs') {
      startMinimalPairs({ label: 'Ripasso Giornaliero SRS' });
    } else if (top.recommendedDrill === 'radical-builder') {
      startRadicalBuilder({ label: 'Ripasso Giornaliero SRS' });
    } else {
      startPatternMatrix({ label: 'Ripasso Giornaliero SRS' });
    }
  }, [filteredQueue, startMinimalPairs, startPatternMatrix, startRadicalBuilder]);

  const handleCompleteSession = useCallback((attempts: SessionAttempt[]) => {
    setSession((prev) => {
      if (!prev || prev.phase !== 'drill') return prev;
      return {
        phase: 'summary',
        mode: prev.mode,
        label: prev.label,
        attempts,
      };
    });
  }, []);

  const handleRetryMistakes = useCallback(
    (failedAttempts: SessionAttempt[]) => {
      if (!session) return;
      const ids = Array.from(new Set(failedAttempts.map((a) => a.itemId)));
      if (session.mode === 'minimal-pairs') {
        startMinimalPairs({
          onlyItemIds: ids,
          label: 'Ripasso mirato errori',
        });
      } else if (session.mode === 'radical-builder') {
        startRadicalBuilder({
          onlyItemIds: ids,
          label: 'Ripasso mirato radicali',
        });
      } else {
        startPatternMatrix({
          onlyItemIds: ids,
          label: 'Ripasso mirato sintassi',
        });
      }
    },
    [session, startMinimalPairs, startPatternMatrix, startRadicalBuilder],
  );

  const handleStartNewSameMode = useCallback(() => {
    if (!session) return;
    if (session.mode === 'minimal-pairs') startMinimalPairs();
    else if (session.mode === 'radical-builder') startRadicalBuilder();
    else startPatternMatrix();
  }, [session, startMinimalPairs, startPatternMatrix, startRadicalBuilder]);

  const dailyPct = Math.min(
    100,
    Math.round((srs.reviewedTodayCount / Math.max(1, srs.dailyGoal)) * 100),
  );

  // Vista sessione attiva o riepilogo finale
  if (session) {
    return (
      <div className="min-h-full bg-paper px-4 py-5 text-ink sm:px-6 sm:py-8">
        {session.phase === 'drill' && session.mode === 'minimal-pairs' && (
          <MinimalPairsDrill
            key={session.sessionKey}
            questions={session.questions}
            onAnswer={handleRecordAttempt}
            onComplete={handleCompleteSession}
            onExit={() => setSession(null)}
          />
        )}

        {session.phase === 'drill' && session.mode === 'radical-builder' && (
          <RadicalBuilderDrill
            key={session.sessionKey}
            questions={session.questions}
            onAnswer={handleRecordAttempt}
            onComplete={handleCompleteSession}
            onExit={() => setSession(null)}
          />
        )}

        {session.phase === 'drill' && session.mode === 'pattern-matrix' && (
          <PatternMatrixDrill
            key={session.sessionKey}
            questions={session.questions}
            onAnswer={handleRecordAttempt}
            onComplete={handleCompleteSession}
            onExit={() => setSession(null)}
          />
        )}

        {session.phase === 'summary' && (
          <SessionSummary
            attempts={session.attempts}
            drillLabel={session.label}
            srsStats={srs.stats}
            reviewedTodayCount={srs.reviewedTodayCount}
            dailyGoal={srs.dailyGoal}
            remainingDueCount={srs.stats.dueNow}
            onRetryMistakes={handleRetryMistakes}
            onStartNewSession={handleStartNewSameMode}
            onBackToHub={() => setSession(null)}
          />
        )}
      </div>
    );
  }

  // Vista Hub principale (mobile-first, palette carta/inchiostro/cinabro)
  return (
    <div className="min-h-full bg-paper px-4 py-5 text-ink sm:px-6 sm:py-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        {/* Intestazione editoriale */}
        <header className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Ripetizione Spaziata · SRS
            </p>
            <h1 className="mt-0.5 text-2xl font-semibold tracking-tight text-ink">
              Esercizi Attivi
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {srs.streakDays > 0 && (
              <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink">
                {srs.streakDays}g consecutivi
              </span>
            )}
            <span
              className="grid h-10 w-10 place-items-center rounded bg-accent font-serif text-xl text-paper"
              aria-hidden="true"
            >
              练
            </span>
          </div>
        </header>

        {/* Scheda coda SRS giornaliera */}
        <section
          aria-label="Coda giornaliera di ripasso spaziato"
          className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <h2 className="text-base font-semibold text-ink">
                  Coda di ripasso oggi
                </h2>
              </div>
              <p className="mt-1 text-sm text-muted">
                {filteredQueue.length} elementi pronti ({srs.stats.dueNow} in scadenza ·{' '}
                {srs.stats.masteredCount} consolidati)
              </p>

              {srs.stats.dominantErrorKind && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                  Focus consigliato: {ERROR_AREA_LABELS[srs.stats.dominantErrorKind]}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={startDailyQueueSession}
              disabled={filteredQueue.length === 0}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-paper transition-opacity hover:opacity-95 active:scale-[0.99] disabled:opacity-40 sm:w-auto"
            >
              <span>Avvia coda SRS</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Barra progresso giornaliero */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>
                Ripassati oggi:{' '}
                <strong className="text-ink">
                  {srs.reviewedTodayCount} / {srs.dailyGoal}
                </strong>
              </span>
              <span className="tabular-nums">{dailyPct}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          {/* Contatori errori SRS aggregati */}
          {srs.stats.totalTracked > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3.5 text-center text-xs">
              <div>
                <p className="text-muted">Errori tono/IPA</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums text-ink">
                  {srs.stats.errors.tone + srs.stats.errors.phoneme}
                </p>
              </div>
              <div>
                <p className="text-muted">Errori carattere</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums text-ink">
                  {srs.stats.errors.character}
                </p>
              </div>
              <div>
                <p className="text-muted">Errori senso</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums text-ink">
                  {srs.stats.errors.meaning}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Filtro dominio con sigilli */}
        <nav
          aria-label="Filtra esercizi per dominio"
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {DOMAIN_FILTERS.map((item) => {
            const active = domain === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setDomain(item.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border px-3.5 text-sm transition-colors ${
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-line bg-surface text-ink hover:border-ink'
                }`}
              >
                {item.seal && (
                  <span
                    className={`font-serif text-base ${
                      active ? 'text-paper' : 'text-accent'
                    }`}
                  >
                    {item.seal}
                  </span>
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* I 3 moduli di esercizio attivo */}
        <div className="grid grid-cols-1 gap-4">
          {/* 1. MinimalPairsDrill */}
          <article className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-accent ring-1 ring-line">
                  <Ear className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    Coppie Minime Audio
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">
                    Ascolto <code>zh-CN</code> e discriminazione su toni e consonanti
                    critiche (<code>zh/j/z</code>, aspirate) con Pinyin e IPA al feedback.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tipo coppia minima">
                {(
                  [
                    { id: 'all', label: 'Misto' },
                    { id: 'tone', label: 'Solo Toni' },
                    { id: 'consonant', label: 'Consonanti IPA' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={pairSubtype === opt.id}
                    onClick={() => setPairSubtype(opt.id)}
                    className={`min-h-[38px] rounded-full border px-3 text-xs font-medium transition-colors ${
                      pairSubtype === opt.id
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-line bg-paper text-muted hover:text-ink'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => startMinimalPairs()}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent sm:w-auto"
              >
                <span>Inizia ascolto</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* 2. RadicalBuilderDrill */}
          <article className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-accent ring-1 ring-line">
                <Grid2x2Check className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">
                  Costruttore di Radicali
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  Da significato e pronuncia IPA/Pinyin, scegli radicale semantico (
                  <span className="font-serif">钅, 饣, 贝, 口</span>) e componente
                  fonetico per ricostruire l&apos;hanzi.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startRadicalBuilder()}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              <span>Ricostruisci</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </article>

          {/* 3. PatternMatrixDrill */}
          <article className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-accent ring-1 ring-line">
                <Blocks className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-ink">
                  Matrice Sintattica Operativa
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  Costruisci frasi reali di ristorazione, trattativa e hardware ordinando
                  i blocchi lessicali, con toggle Pinyin/IPA.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => startPatternMatrix()}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              <span>Componi frasi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </article>
        </div>

        {/* Elementi più deboli tracciati in SRS */}
        {weakCards.length > 0 && (
          <section
            aria-label="Punti deboli da consolidare"
            className="rounded-xl border border-line bg-surface p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink">
                Punti deboli nello storico SRS
              </h2>
              <span className="text-xs text-muted">Priorità alta in coda</span>
            </div>

            <ul className="mt-3 divide-y divide-line">
              {weakCards.map((card) => {
                const lex =
                  card.itemKind === 'lexical' ? lexicalById.get(card.itemId) : undefined;
                const ph =
                  card.itemKind === 'phoneme' ? phonemeById.get(card.itemId) : undefined;
                const displayMain = lex?.simplified ?? ph?.pinyin ?? card.itemId;
                const displaySub = lex
                  ? `${lex.pinyin} · ${lex.meaningIt}`
                  : ph
                    ? `${ph.ipaStrict} · ${ph.category === 'initial' ? 'Iniziale' : 'Finale'}`
                    : card.itemKind;

                return (
                  <li
                    key={`${card.itemKind}:${card.itemId}`}
                    className="flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-serif text-lg text-ink">
                        {displayMain}
                      </span>
                      <p className="truncate text-xs text-muted">{displaySub}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-0.5 text-xs">
                      <span className="font-medium text-accent">
                        {card.errors.tone + card.errors.phoneme > 0
                          ? `${card.errors.tone + card.errors.phoneme} err. tono/IPA`
                          : card.errors.character > 0
                            ? `${card.errors.character} err. carattere`
                            : `${card.errors.meaning} err. senso`}
                      </span>
                      <span className="text-[11px] text-muted">
                        {MASTERY_LABELS_IT[card.mastery]}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Backup JSON e gestione dati SRS locali */}
        <section
          aria-label="Backup e ripristino progressi SRS"
          className="rounded-xl border border-line bg-surface p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-ink">
                Backup progressi SRS
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Esporta lo storico salvato in locale in formato JSON o ripristinalo su un
                altro dispositivo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportBackup}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-paper px-3.5 text-xs font-medium text-ink transition-colors hover:border-ink sm:flex-none"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Esporta JSON</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-paper px-3.5 text-xs font-medium text-ink transition-colors hover:border-ink sm:flex-none"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Importa JSON</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFileSelected}
                aria-label="Seleziona file JSON di backup SRS"
                className="sr-only"
              />
            </div>
          </div>

          {pendingImport && (
            <div
              role="region"
              aria-label="Conferma importazione backup"
              className="mt-3 flex flex-col gap-2.5 rounded-lg border border-accent/40 bg-paper px-3.5 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-ink">
                Backup valido (<strong>{pendingImport.cardsCount} voci</strong> da{' '}
                <code>{pendingImport.fileName}</code>). Sostituire le{' '}
                <strong>{srs.stats.totalTracked} voci</strong> attuali?
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmImport}
                  className="min-h-[38px] rounded-lg bg-accent px-3 font-medium text-paper"
                >
                  Ripristina
                </button>
                <button
                  type="button"
                  onClick={() => setPendingImport(null)}
                  className="min-h-[38px] rounded-lg border border-line bg-surface px-3 text-muted hover:text-ink"
                >
                  Annulla
                </button>
              </div>
            </div>
          )}

          {backupFeedback && (
            <div
              role={backupFeedback.tone === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`mt-3 flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
                backupFeedback.tone === 'ok'
                  ? 'border-ok/35 bg-ok/[0.06] text-ink'
                  : 'border-accent/40 bg-accent/[0.06] text-accent'
              }`}
            >
              {backupFeedback.tone === 'ok' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ok" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              )}
              <span>{backupFeedback.message}</span>
            </div>
          )}

          {srs.stats.totalTracked > 0 && (
            <div className="mt-4 flex justify-end border-t border-line pt-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => {
                    setPendingImport(null);
                    setConfirmReset(true);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-muted hover:text-accent"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Azzera progressi SRS</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-accent/40 bg-paper px-3 py-1.5 text-xs">
                  <span className="text-ink">Azzerare tutto lo storico SRS?</span>
                  <button
                    type="button"
                    onClick={() => {
                      srs.resetProgress();
                      setConfirmReset(false);
                      setPendingImport(null);
                      setBackupFeedback({
                        tone: 'ok',
                        message: 'Storico SRS azzerato.',
                      });
                    }}
                    className="min-h-[34px] rounded bg-accent px-2.5 font-medium text-paper"
                  >
                    Conferma
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[34px] rounded border border-line bg-surface px-2.5 text-muted"
                  >
                    Annulla
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Drills;
