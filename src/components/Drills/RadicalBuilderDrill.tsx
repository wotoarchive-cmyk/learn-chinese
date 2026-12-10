import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import type { RadicalBuilderQuestion, SessionAttempt } from './drillTypes';
import { useDrillSpeech } from './drillAudio';
import { DOMAIN_META, formatIpaStrict } from './toneUtils';

export interface RadicalBuilderDrillProps {
  questions: readonly RadicalBuilderQuestion[];
  onAnswer: (attempt: SessionAttempt) => void;
  onComplete: (attempts: SessionAttempt[]) => void;
  onExit?: () => void;
}

/** Griglia 米字格 (mǐzìgé) minimalista in stile carta e cinabro. */
const RICE_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(rgba(200, 62, 55, 0.22), rgba(200, 62, 55, 0.22)), ' +
    'linear-gradient(rgba(200, 62, 55, 0.22), rgba(200, 62, 55, 0.22)), ' +
    'linear-gradient(to top right, transparent calc(50% - 0.5px), rgba(200, 62, 55, 0.16) 50%, transparent calc(50% + 0.5px)), ' +
    'linear-gradient(to bottom right, transparent calc(50% - 0.5px), rgba(200, 62, 55, 0.16) 50%, transparent calc(50% + 0.5px))',
  backgroundSize: '100% 1px, 1px 100%, 100% 100%, 100% 100%',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

export function RadicalBuilderDrill({
  questions,
  onAnswer,
  onComplete,
  onExit,
}: RadicalBuilderDrillProps) {
  const [index, setIndex] = useState(0);
  const [selectedRadical, setSelectedRadical] = useState<string | null>(null);
  const [selectedPhonetic, setSelectedPhonetic] = useState<string | null>(null);
  const [showRadicalHints, setShowRadicalHints] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState<SessionAttempt[]>([]);
  const startTimeRef = useRef<number>(Date.now());
  const { speak, stop, status: speechStatus, speakingTag } = useDrillSpeech();

  const current = questions[index];
  const needsPhonetic =
    Boolean(current?.correctPhoneticComponent) &&
    (current?.phoneticOptions.length ?? 0) > 0;

  useEffect(() => {
    startTimeRef.current = Date.now();
    setSelectedRadical(null);
    setSelectedPhonetic(null);
    setSubmitted(false);
  }, [index, current?.id]);

  useEffect(() => () => stop(), [stop]);

  const canSubmit =
    !submitted &&
    selectedRadical !== null &&
    (!needsPhonetic || selectedPhonetic !== null);

  const radicalOk = current ? selectedRadical === current.correctRadical : false;
  const phoneticOk = current
    ? !needsPhonetic || selectedPhonetic === current.correctPhoneticComponent
    : false;
  const isAllCorrect = radicalOk && phoneticOk;

  const handleSubmit = useCallback(() => {
    if (!current || !canSubmit || !selectedRadical) return;
    const responseTimeMs = Math.max(250, Date.now() - startTimeRef.current);
    setSubmitted(true);

    const expectedSummary = current.correctPhoneticComponent
      ? `${current.correctRadical} + ${current.correctPhoneticComponent} → ${current.char}`
      : `${current.correctRadical} → ${current.char}`;
    const chosenSummary = needsPhonetic
      ? `${selectedRadical} + ${selectedPhonetic ?? '?'}`
      : selectedRadical;

    const attempt: SessionAttempt = {
      id: `${current.id}-${Date.now()}`,
      itemId: current.itemId,
      itemKind: 'lexical',
      drillMode: 'radical-builder',
      domain: current.domain,
      isCorrect: isAllCorrect,
      ...(isAllCorrect ? {} : { errorKind: 'character' as const }),
      promptLabel: `${current.meaningIt} (${current.pinyin})`,
      expectedLabel: expectedSummary,
      chosenLabel: chosenSummary,
      pinyin: current.pinyin,
      ipa: formatIpaStrict(current.ipa),
      ttsText: current.char,
      noteIt: `${current.correctRadical} (${current.correctRadicalMeaningIt})${
        current.correctPhoneticComponent
          ? ` + fonetico ${current.correctPhoneticComponent}`
          : ''
      } · ${current.semanticNoteIt}`,
      contrastPairIt: `Radicale ${current.correctRadical} (${current.correctRadicalMeaningIt})`,
      responseTimeMs,
    };

    setAttempts((prev) => [...prev, attempt]);
    onAnswer(attempt);

    if (speechStatus === 'ready') {
      speak(current.char, 1, 'reveal');
    }
  }, [
    canSubmit,
    current,
    isAllCorrect,
    needsPhonetic,
    onAnswer,
    selectedPhonetic,
    selectedRadical,
    speak,
    speechStatus,
  ]);

  const handleNext = useCallback(() => {
    stop();
    if (index + 1 >= questions.length) {
      onComplete(attempts);
      return;
    }
    setIndex((prev) => prev + 1);
  }, [attempts, index, onComplete, questions.length, stop]);

  if (!current) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6 text-center text-ink">
        <p className="text-base font-medium">
          Nessun carattere disponibile per la ricostruzione con radicali.
        </p>
        {onExit && (
          <button
            type="button"
            onClick={onExit}
            className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-lg border border-ink px-5 text-sm font-medium"
          >
            Torna indietro
          </button>
        )}
      </div>
    );
  }

  const progressPct = Math.round(((index + (submitted ? 1 : 0)) / questions.length) * 100);
  const domainMeta = DOMAIN_META[current.domain];

  return (
    <section
      aria-label="Costruzione caratteri da radicale e componente fonetico"
      className="mx-auto flex w-full max-w-2xl flex-col gap-5 text-ink"
    >
      {/* Header con progresso */}
      <header className="flex items-center justify-between gap-3">
        {onExit ? (
          <button
            type="button"
            onClick={() => {
              stop();
              onExit();
            }}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-lg px-2 text-sm text-muted hover:bg-line/50 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Esci</span>
          </button>
        ) : (
          <span />
        )}

        <div className="flex flex-1 flex-col items-center gap-1.5 px-2">
          <div className="flex w-full items-center justify-between text-xs text-muted">
            <span className="font-medium text-ink">Costruttore di Radicali</span>
            <span className="tabular-nums">
              {index + 1} / {questions.length}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <span
          className="grid h-8 w-8 shrink-0 place-items-center rounded bg-accent font-serif text-sm text-paper"
          title={domainMeta.labelIt}
        >
          {domainMeta.seal}
        </span>
      </header>

      {/* Scheda bersaglio: Significato + Pinyin + IPA + Formula visiva 米字格 */}
      <div className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Ricostruisci il carattere
            </p>
            <h2 className="mt-1 text-xl font-semibold leading-snug text-ink">
              {current.meaningIt}
            </h2>
            {current.wordContextZh && current.wordContextMeaningIt && (
              <p className="mt-1 text-xs text-muted">
                Contesto: <span className="font-medium text-ink">{current.wordContextMeaningIt}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speak(current.char, 1, 'target')}
              disabled={speechStatus === 'unsupported'}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors disabled:opacity-40 ${
                speakingTag === 'target'
                  ? 'border-accent bg-accent text-paper'
                  : 'border-line bg-paper text-ink hover:border-accent'
              }`}
              aria-label="Ascolta pronuncia del carattere"
            >
              <Volume2 className="h-4 w-4" />
              <span lang="zh-Latn-pinyin">{current.pinyin}</span>
            </button>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">
          <span className="font-mono text-sm text-ink">
            {formatIpaStrict(current.ipa)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{current.strokeCount} tratti</span>
        </div>

        {/* Formula di assemblaggio con griglia 米字格 */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-lg bg-paper px-4 py-4">
          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] uppercase tracking-wider text-muted">
              Radicale
            </span>
            <div
              className={`grid h-16 w-16 place-items-center rounded-lg border-2 font-serif text-3xl transition-colors ${
                submitted
                  ? radicalOk
                    ? 'border-ok bg-ok/10 text-ok'
                    : 'border-accent bg-accent/10 text-accent'
                  : selectedRadical
                    ? 'border-ink bg-surface text-ink'
                    : 'border-dashed border-line bg-surface/60 text-muted'
              }`}
            >
              {selectedRadical ?? '?'}
            </div>
          </div>

          {needsPhonetic && (
            <>
              <span className="mt-4 text-lg font-light text-muted">+</span>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  Fonetico
                </span>
                <div
                  className={`grid h-16 w-16 place-items-center rounded-lg border-2 font-serif text-3xl transition-colors ${
                    submitted
                      ? phoneticOk
                        ? 'border-ok bg-ok/10 text-ok'
                        : 'border-accent bg-accent/10 text-accent'
                      : selectedPhonetic
                        ? 'border-ink bg-surface text-ink'
                        : 'border-dashed border-line bg-surface/60 text-muted'
                  }`}
                >
                  {selectedPhonetic ?? '?'}
                </div>
              </div>
            </>
          )}

          <span className="mt-4 text-lg font-light text-muted">→</span>

          {/* Rice-grid 米字格 */}
          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] uppercase tracking-wider text-muted">
              Carattere
            </span>
            <div
              style={RICE_GRID_STYLE}
              className={`grid h-20 w-20 place-items-center border-[1.5px] bg-surface font-serif transition-all ${
                submitted
                  ? isAllCorrect
                    ? 'border-ok text-5xl text-ink'
                    : 'border-accent text-5xl text-accent'
                  : 'border-accent/70 text-3xl text-muted'
              }`}
            >
              {submitted ? current.char : '？'}
            </div>
          </div>
        </div>
      </div>

      {/* Passo 1: Scelta del radicale semantico */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
            1. Seleziona il radicale semantico
          </h3>
          <button
            type="button"
            onClick={() => setShowRadicalHints((v) => !v)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs text-muted hover:border-ink hover:text-ink"
          >
            {showRadicalHints ? (
              <Eye className="h-3.5 w-3.5" />
            ) : (
              <EyeOff className="h-3.5 w-3.5" />
            )}
            <span>{showRadicalHints ? 'Nascondi indizi' : 'Mostra indizi'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {current.radicalOptions.map((opt) => {
            const isSelected = selectedRadical === opt.glyph;
            const isCorrectOpt = opt.glyph === current.correctRadical;

            let classes =
              'border-line bg-surface text-ink hover:border-ink';
            if (submitted) {
              if (isCorrectOpt) {
                classes = 'border-ok bg-ok/10 text-ok';
              } else if (isSelected && !isCorrectOpt) {
                classes = 'border-accent bg-accent/10 text-accent';
              } else {
                classes = 'border-line bg-paper text-muted opacity-65';
              }
            } else if (isSelected) {
              classes = 'border-accent bg-accent/[0.08] text-ink';
            }

            return (
              <button
                key={opt.glyph}
                type="button"
                disabled={submitted}
                onClick={() => setSelectedRadical(opt.glyph)}
                className={`flex min-h-[76px] flex-col items-center justify-center gap-1 rounded-xl border-2 px-3 py-2.5 transition-all active:scale-[0.98] ${classes}`}
              >
                <span className="font-serif text-3xl leading-none">{opt.glyph}</span>
                {(showRadicalHints || submitted) && (
                  <span className="line-clamp-1 text-center text-xs text-muted">
                    {opt.meaningIt}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Passo 2: Scelta della componente fonetica (solo se fono-semantico) */}
      {needsPhonetic && (
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
            2. Seleziona la componente fonetica (声旁)
          </h3>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {current.phoneticOptions.map((comp) => {
              const isSelected = selectedPhonetic === comp;
              const isCorrectOpt = comp === current.correctPhoneticComponent;

              let classes =
                'border-line bg-surface text-ink hover:border-ink';
              if (submitted) {
                if (isCorrectOpt) {
                  classes = 'border-ok bg-ok/10 text-ok';
                } else if (isSelected && !isCorrectOpt) {
                  classes = 'border-accent bg-accent/10 text-accent';
                } else {
                  classes = 'border-line bg-paper text-muted opacity-65';
                }
              } else if (isSelected) {
                classes = 'border-accent bg-accent/[0.08] text-ink';
              }

              return (
                <button
                  key={comp}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedPhonetic(comp)}
                  className={`flex min-h-[68px] items-center justify-center rounded-xl border-2 px-3 py-2 font-serif text-3xl transition-all active:scale-[0.98] ${classes}`}
                >
                  {comp}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Azione di verifica o feedback etimologico */}
      {!submitted ? (
        <div className="flex items-center gap-3">
          {(selectedRadical || selectedPhonetic) && (
            <button
              type="button"
              onClick={() => {
                setSelectedRadical(null);
                setSelectedPhonetic(null);
              }}
              className="inline-flex min-h-[52px] min-w-[52px] items-center justify-center rounded-lg border border-line bg-surface text-muted hover:border-ink hover:text-ink"
              aria-label="Azzera selezione"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            Verifica carattere
          </button>
        </div>
      ) : (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border px-5 py-4 ${
            isAllCorrect
              ? 'border-ok/40 bg-ok/[0.05]'
              : 'border-accent/40 bg-accent/[0.05]'
          }`}
        >
          <div className="flex items-center gap-2">
            {isAllCorrect ? (
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ok text-paper">
                <Check className="h-3.5 w-3.5" />
              </span>
            ) : (
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-paper">
                <X className="h-3.5 w-3.5" />
              </span>
            )}
            <p
              className={`text-sm font-semibold ${
                isAllCorrect ? 'text-ok' : 'text-accent'
              }`}
            >
              {isAllCorrect
                ? `Esatto: ${current.char} (${current.pinyin})`
                : `Soluzione: ${current.correctRadical} (${current.correctRadicalMeaningIt})${
                    current.correctPhoneticComponent
                      ? ` + ${current.correctPhoneticComponent}`
                      : ''
                  } → ${current.char}`}
            </p>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-ink">
            {current.semanticNoteIt}
          </p>

          {current.wordContextZh && current.wordContextMeaningIt && (
            <p className="mt-2 text-xs text-muted">
              Parola completa:{' '}
              <span className="font-serif text-sm text-ink">
                {current.wordContextZh}
              </span>{' '}
              — {current.wordContextMeaningIt}
            </p>
          )}

          <button
            type="button"
            onClick={handleNext}
            className="mt-4 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            <span>
              {index + 1 >= questions.length
                ? 'Vedi riepilogo sessione'
                : 'Prossimo carattere'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
