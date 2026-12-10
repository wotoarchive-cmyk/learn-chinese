import { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  RefreshCw,
  Volume2,
} from 'lucide-react';
import type { SrsAggregateStats, SrsErrorKind } from '../../hooks/useSRS';
import type { SessionAttempt } from './drillTypes';
import { useDrillSpeech } from './drillAudio';
import { DOMAIN_META, formatIpaStrict } from './toneUtils';

export interface SessionSummaryProps {
  attempts: readonly SessionAttempt[];
  drillLabel: string;
  srsStats: SrsAggregateStats;
  reviewedTodayCount: number;
  dailyGoal: number;
  remainingDueCount: number;
  onRetryMistakes?: (failedAttempts: SessionAttempt[]) => void;
  onStartNewSession: () => void;
  onBackToHub: () => void;
}

const ERROR_KIND_META: Record<
  SrsErrorKind,
  { labelIt: string; badgeIt: string; priority: number }
> = {
  tone: { labelIt: 'Toni', badgeIt: 'Errore tonale', priority: 1 },
  phoneme: { labelIt: 'Consonanti / IPA', badgeIt: 'Contrasto fonetico', priority: 2 },
  character: { labelIt: 'Radicali / Hanzi', badgeIt: 'Carattere', priority: 3 },
  meaning: { labelIt: 'Sintassi / Senso', badgeIt: 'Sintassi', priority: 4 },
};

export function SessionSummary({
  attempts,
  drillLabel,
  srsStats,
  reviewedTodayCount,
  dailyGoal,
  remainingDueCount,
  onRetryMistakes,
  onStartNewSession,
  onBackToHub,
}: SessionSummaryProps) {
  const { speak, stop, status: speechStatus, speakingTag } = useDrillSpeech();

  useEffect(() => () => stop(), [stop]);

  const total = attempts.length;
  const correctCount = useMemo(
    () => attempts.filter((a) => a.isCorrect).length,
    [attempts],
  );
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const avgSeconds = useMemo(() => {
    if (total === 0) return '0.0';
    const sumMs = attempts.reduce((acc, item) => acc + item.responseTimeMs, 0);
    return (sumMs / total / 1000).toFixed(1);
  }, [attempts, total]);

  const errorCounts = useMemo(() => {
    const counts: Record<SrsErrorKind, number> = {
      tone: 0,
      phoneme: 0,
      character: 0,
      meaning: 0,
    };
    for (const attempt of attempts) {
      if (!attempt.isCorrect && attempt.errorKind) {
        counts[attempt.errorKind] += 1;
      }
    }
    return counts;
  }, [attempts]);

  /** Errori ordinati dando precedenza a quelli tonali e fonetici. */
  const prioritizedMistakes = useMemo(() => {
    return attempts
      .filter((a) => !a.isCorrect)
      .sort((a, b) => {
        const prioA = a.errorKind ? ERROR_KIND_META[a.errorKind].priority : 99;
        const prioB = b.errorKind ? ERROR_KIND_META[b.errorKind].priority : 99;
        return prioA - prioB;
      });
  }, [attempts]);

  const phoneticOrTonalMistakesCount = errorCounts.tone + errorCounts.phoneme;

  const sealGlyph = accuracyPct >= 90 ? '精' : accuracyPct >= 65 ? '完' : '练';
  const sealTitle =
    accuracyPct >= 90
      ? 'Sessione precisa'
      : accuracyPct >= 65
        ? 'Sessione completata'
        : 'Da consolidare';

  const dailyPct = Math.min(100, Math.round((reviewedTodayCount / Math.max(1, dailyGoal)) * 100));

  return (
    <section
      aria-label="Riepilogo di fine sessione"
      className="mx-auto flex w-full max-w-2xl flex-col gap-6 text-ink"
    >
      {/* Intestazione editoriale sobria */}
      <header className="flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            Riepilogo sessione · {drillLabel}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
            {sealTitle}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {correctCount} corrette su {total} · tempo medio {avgSeconds}s
          </p>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span
            className="grid h-12 w-12 place-items-center rounded bg-accent font-serif text-2xl text-paper"
            aria-hidden="true"
          >
            {sealGlyph}
          </span>
          <span className="text-xs font-semibold tabular-nums text-ink">
            {accuracyPct}%
          </span>
        </div>
      </header>

      {/* Progresso giornaliero SRS */}
      <div className="rounded-xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-ink">
            Obiettivo giornaliero SRS: {reviewedTodayCount} / {dailyGoal} voci
          </span>
          <span className="text-muted">
            {remainingDueCount > 0
              ? `${remainingDueCount} ancora in coda oggi`
              : 'Coda odierna completata'}
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${dailyPct}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
          <span>
            Tracciate: <strong className="text-ink">{srsStats.totalTracked}</strong>
          </span>
          <span>
            Padronanza: <strong className="text-ok">{srsStats.masteredCount}</strong>
          </span>
          <span>
            Accuratezza storica:{' '}
            <strong className="text-ink">{srsStats.accuracyPercent}%</strong>
          </span>
        </div>
      </div>

      {/* Distribuzione errori della sessione */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {(['tone', 'phoneme', 'character', 'meaning'] as const).map((kind) => {
          const count = errorCounts[kind];
          const isPhoneticFocus = kind === 'tone' || kind === 'phoneme';
          return (
            <div
              key={kind}
              className={`rounded-xl border px-3.5 py-3 ${
                count > 0 && isPhoneticFocus
                  ? 'border-accent/50 bg-accent/[0.05]'
                  : 'border-line bg-surface'
              }`}
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {ERROR_KIND_META[kind].labelIt}
              </p>
              <p
                className={`mt-1 text-2xl font-semibold tabular-nums ${
                  count > 0 ? 'text-accent' : 'text-ink'
                }`}
              >
                {count}
              </p>
              <p className="text-[11px] text-muted">
                {count === 1 ? 'errore' : 'errori'}
              </p>
            </div>
          );
        })}
      </div>

      {/* Focus errori fonetici, tonali e lessicali da ripassare */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink">
            {prioritizedMistakes.length > 0
              ? phoneticOrTonalMistakesCount > 0
                ? 'Focus fonetico e tonale da ripassare'
                : 'Elementi da consolidare'
              : 'Nessun errore da ripassare'}
          </h3>
          {prioritizedMistakes.length > 0 && (
            <span className="text-xs text-muted">
              Riprogrammati in coda SRS a breve intervallo
            </span>
          )}
        </div>

        {prioritizedMistakes.length === 0 ? (
          <div className="flex items-start gap-3 rounded-xl border border-ok/30 bg-ok/[0.05] p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
            <p className="text-sm leading-relaxed text-ink">
              Nessuna incertezza su toni, consonanti o caratteri in questa sessione.
              Gli intervalli di ripasso spaziato sono stati allungati automaticamente.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {prioritizedMistakes.map((mistake) => {
              const badge = mistake.errorKind
                ? ERROR_KIND_META[mistake.errorKind].badgeIt
                : 'Da rivedere';
              const domainMeta = DOMAIN_META[mistake.domain];

              return (
                <li key={mistake.id} className="flex flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
                          {badge}
                        </span>
                        <span className="text-[11px] text-muted">
                          {domainMeta.seal} {domainMeta.labelIt}
                        </span>
                      </div>

                      <p className="mt-1.5 font-serif text-xl text-ink">
                        {mistake.promptLabel}
                      </p>

                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span
                          className="text-sm font-semibold text-ink"
                          lang="zh-Latn-pinyin"
                        >
                          {mistake.pinyin}
                        </span>
                        <span className="font-mono text-xs text-muted">
                          {formatIpaStrict(mistake.ipa)}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speak(mistake.ttsText, 1, `sum-${mistake.id}`)}
                        disabled={speechStatus === 'unsupported'}
                        aria-label={`Ascolta ${mistake.pinyin}`}
                        className={`inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border transition-colors disabled:opacity-40 ${
                          speakingTag === `sum-${mistake.id}`
                            ? 'border-accent bg-accent text-paper'
                            : 'border-line bg-paper text-ink hover:border-accent'
                        }`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speak(mistake.ttsText, 0.7, `sum-slow-${mistake.id}`)
                        }
                        disabled={speechStatus === 'unsupported'}
                        aria-label={`Ascolta lento ${mistake.pinyin}`}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-line bg-surface px-2.5 text-xs font-medium text-muted hover:border-accent hover:text-accent disabled:opacity-40"
                      >
                        0.7x
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                    <span className="text-muted">
                      Scelto:{' '}
                      <span className="line-through text-accent">
                        {mistake.chosenLabel}
                      </span>
                    </span>
                    <span className="text-muted">
                      Atteso:{' '}
                      <span className="font-medium text-ok">
                        {mistake.expectedLabel}
                      </span>
                    </span>
                  </div>

                  {mistake.noteIt && (
                    <p className="text-xs leading-relaxed text-muted">
                      {mistake.noteIt}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Azioni finali */}
      <footer className="flex flex-col gap-2.5 pt-2 sm:flex-row">
        {prioritizedMistakes.length > 0 && onRetryMistakes && (
          <button
            type="button"
            onClick={() => onRetryMistakes(prioritizedMistakes)}
            className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-paper transition-opacity hover:opacity-95"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ripassa errori ({prioritizedMistakes.length})</span>
          </button>
        )}

        <button
          type="button"
          onClick={onStartNewSession}
          className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-ink/90"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Nuova sessione</span>
        </button>

        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Tutti i drill</span>
        </button>
      </footer>
    </section>
  );
}
