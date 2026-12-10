import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { ToneNumber } from '../../types/curriculum';
import type {
  MinimalPairOption,
  MinimalPairQuestion,
  SessionAttempt,
} from './drillTypes';
import { useDrillSpeech } from './drillAudio';
import {
  DOMAIN_META,
  TONE_VISUAL_META,
  formatIpaStrict,
  formatTonePatternLabel,
} from './toneUtils';

export interface MinimalPairsDrillProps {
  questions: readonly MinimalPairQuestion[];
  onAnswer: (attempt: SessionAttempt) => void;
  onComplete: (attempts: SessionAttempt[]) => void;
  onExit?: () => void;
}

function ToneContourSvg({ tone }: { tone: ToneNumber }) {
  const meta = TONE_VISUAL_META[tone];
  return (
    <span className="inline-flex flex-col items-center gap-0.5">
      <svg
        viewBox="0 0 36 20"
        className="h-5 w-9 overflow-visible"
        aria-hidden="true"
      >
        <path
          d={meta.svgPath}
          fill="none"
          stroke={meta.color}
          strokeWidth={tone === 5 ? 3 : 2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="text-[11px] font-medium tracking-tight"
        style={{ color: meta.color }}
      >
        {meta.shortLabel}
      </span>
    </span>
  );
}

export function MinimalPairsDrill({
  questions,
  onAnswer,
  onComplete,
  onExit,
}: MinimalPairsDrillProps) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [attempts, setAttempts] = useState<SessionAttempt[]>([]);
  const questionStartRef = useRef<number>(Date.now());
  const { speak, stop, status: speechStatus, speakingTag } = useDrillSpeech();

  const current = questions[index];
  const isAnswered = selectedId !== null;

  // Riproduci automaticamente all'ingresso della domanda se abilitato
  useEffect(() => {
    questionStartRef.current = Date.now();
    setSelectedId(null);
    if (!current || !autoPlay || speechStatus !== 'ready') return;
    const timer = window.setTimeout(() => {
      speak(current.ttsText, 1, 'prompt');
    }, 180);
    return () => {
      window.clearTimeout(timer);
    };
  }, [current, autoPlay, speechStatus, speak]);

  useEffect(() => () => stop(), [stop]);

  const handleSelect = useCallback(
    (option: MinimalPairOption) => {
      if (!current || isAnswered) return;
      const responseTimeMs = Math.max(200, Date.now() - questionStartRef.current);
      setSelectedId(option.id);

      const errorKind =
        current.subtype === 'tone' ? ('tone' as const) : ('phoneme' as const);

      const attempt: SessionAttempt = {
        id: `${current.id}-${Date.now()}`,
        itemId: current.itemId,
        itemKind: current.itemKind,
        drillMode: 'minimal-pairs',
        domain: current.domain,
        isCorrect: option.isCorrect,
        ...(option.isCorrect ? {} : { errorKind }),
        promptLabel: current.targetHanzi ?? current.targetPinyin,
        expectedLabel: current.targetPinyin,
        chosenLabel: option.pinyin || option.label,
        pinyin: current.targetPinyin,
        ipa: formatIpaStrict(current.targetIpa),
        ttsText: current.ttsText,
        noteIt: current.explanationIt,
        contrastPairIt: current.contrastFeatureIt,
        responseTimeMs,
      };

      setAttempts((prev) => [...prev, attempt]);
      onAnswer(attempt);
    },
    [current, isAnswered, onAnswer],
  );

  const handleNext = useCallback(() => {
    stop();
    if (index + 1 >= questions.length) {
      onComplete(attempts);
      return;
    }
    setIndex((prev) => prev + 1);
  }, [attempts, index, onComplete, questions.length, stop]);

  // Scorciatoie da tastiera per uso desktop rapido (1-4 scelta, R riascolta, Enter avanti)
  useEffect(() => {
    if (!current) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        speak(current.ttsText, 1, 'prompt');
      } else if (e.key === 'Enter' && isAnswered) {
        e.preventDefault();
        handleNext();
      } else if (!isAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const opt = current.options[Number(e.key) - 1];
        if (opt) {
          e.preventDefault();
          handleSelect(opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [current, handleNext, handleSelect, isAnswered, speak]);

  const selectedOption = useMemo(
    () => current?.options.find((opt) => opt.id === selectedId) ?? null,
    [current, selectedId],
  );

  if (!current) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6 text-center text-ink">
        <p className="text-base font-medium">
          Nessuna coppia minima disponibile per questo filtro.
        </p>
        {onExit && (
          <button
            type="button"
            onClick={onExit}
            className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-lg border border-ink px-5 text-sm font-medium text-ink hover:bg-ink hover:text-paper"
          >
            Torna indietro
          </button>
        )}
      </div>
    );
  }

  const progressPct = Math.round(((index + (isAnswered ? 1 : 0)) / questions.length) * 100);
  const domainMeta = DOMAIN_META[current.domain];

  return (
    <section
      aria-label="Esercizio coppie minime"
      className="mx-auto flex w-full max-w-2xl flex-col gap-5 text-ink"
    >
      {/* Barra superiore: uscita, progresso e sigillo dominio */}
      <header className="flex items-center justify-between gap-3">
        {onExit ? (
          <button
            type="button"
            onClick={() => {
              stop();
              onExit();
            }}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-lg px-2 text-sm text-muted transition-colors hover:bg-line/50 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Esci</span>
          </button>
        ) : (
          <span />
        )}

        <div className="flex flex-1 flex-col items-center gap-1.5 px-2">
          <div className="flex w-full items-center justify-between text-xs text-muted">
            <span className="font-medium text-ink">
              {current.subtype === 'tone' ? 'Coppia Tonale' : 'Coppia Consonantica'}
            </span>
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
          aria-label={domainMeta.labelIt}
        >
          {domainMeta.seal}
        </span>
      </header>

      {/* Scheda stimolo audio */}
      <div className="rounded-xl border border-line bg-surface px-5 py-6 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-muted">
            {current.instructionsIt}
          </p>
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-pressed={autoPlay}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {autoPlay ? (
              <Volume2 className="h-3.5 w-3.5 text-accent" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span>Auto-audio</span>
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => speak(current.ttsText, 1, 'prompt')}
              disabled={speechStatus === 'unsupported'}
              className={`inline-flex min-h-[56px] min-w-[164px] items-center justify-center gap-2.5 rounded-full border-2 px-6 text-base font-medium transition-all active:scale-[0.98] disabled:opacity-50 ${
                speakingTag === 'prompt'
                  ? 'border-accent bg-accent text-paper'
                  : 'border-ink bg-ink text-paper hover:border-accent hover:bg-accent'
              }`}
            >
              <Volume2 className="h-5 w-5" />
              <span>Ascolta · 1.0x</span>
            </button>

            <button
              type="button"
              onClick={() => speak(current.ttsText, 0.7, 'prompt-slow')}
              disabled={speechStatus === 'unsupported'}
              className={`inline-flex min-h-[56px] min-w-[120px] items-center justify-center gap-2 rounded-full border px-5 text-sm font-medium transition-all active:scale-[0.98] disabled:opacity-50 ${
                speakingTag === 'prompt-slow'
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-line bg-paper text-ink hover:border-accent hover:text-accent'
              }`}
            >
              <Volume2 className="h-4 w-4" />
              <span>Lento · 0.7x</span>
            </button>
          </div>

          {speechStatus !== 'ready' && (
            <div className="w-full rounded-lg border border-dashed border-line bg-paper px-4 py-3 text-center text-xs text-muted">
              Voce sintetica <code>zh-CN</code> non rilevata sul dispositivo. Stimolo
              testuale di riserva:{' '}
              <strong className="text-base font-normal text-ink">
                {current.targetHanzi ?? current.ttsText}
              </strong>
              {current.targetMeaningIt ? ` (${current.targetMeaningIt})` : ''}
            </div>
          )}

          {/* Rivela carattere + Pinyin + IPA dopo la risposta */}
          {isAnswered && (
            <div className="mt-1 flex flex-col items-center gap-1 border-t border-line pt-4 text-center">
              {current.targetHanzi && (
                <p className="font-serif text-4xl leading-tight tracking-wide text-ink">
                  {current.targetHanzi}
                </p>
              )}
              <div className="flex flex-wrap items-baseline justify-center gap-2.5">
                <span className="text-xl font-semibold text-ink" lang="zh-Latn-pinyin">
                  {current.targetPinyin}
                </span>
                <span className="font-mono text-sm text-muted">
                  {formatIpaStrict(current.targetIpa)}
                </span>
              </div>
              {current.targetMeaningIt && (
                <p className="text-sm text-muted">{current.targetMeaningIt}</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Griglia delle scelte (touch-first) */}
      <div
        role="radiogroup"
        aria-label="Opzioni di risposta"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {current.options.map((option, idx) => {
          const isPicked = selectedId === option.id;
          let cardClasses =
            'border-line bg-surface hover:border-ink active:bg-paper';
          if (isAnswered) {
            if (option.isCorrect) {
              cardClasses = 'border-ok bg-ok/[0.06]';
            } else if (isPicked && !option.isCorrect) {
              cardClasses = 'border-accent bg-accent/[0.07]';
            } else {
              cardClasses = 'border-line bg-paper/70 opacity-75';
            }
          }

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => {
                if (!isAnswered) {
                  handleSelect(option);
                } else {
                  // Dopo la risposta, toccare una card permette di confrontarne l'audio!
                  speak(option.hanzi ?? option.pinyin, 0.7, `opt-${option.id}`);
                }
              }}
              className={`group relative flex min-h-[82px] flex-col justify-between gap-2 rounded-xl border-2 px-4 py-3.5 text-left transition-all ${cardClasses}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col gap-1">
                  {current.subtype === 'tone' && option.tonePattern ? (
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        {option.tonePattern.map((tone, tIdx) => (
                          <ToneContourSvg key={`${option.id}-t-${tIdx}`} tone={tone} />
                        ))}
                      </div>
                      {option.hanzi && (
                        <span className="font-serif text-2xl text-ink">
                          {option.hanzi}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif text-2xl font-medium text-ink">
                        {option.label}
                      </span>
                      {option.sublabel && (
                        <span className="text-xs text-muted">{option.sublabel}</span>
                      )}
                    </div>
                  )}

                  {current.subtype === 'tone' && option.tonePattern && (
                    <span className="text-xs text-muted">
                      {option.sublabel ?? formatTonePatternLabel(option.tonePattern)}
                    </span>
                  )}
                </div>

                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs">
                  {!isAnswered ? (
                    <span className="text-muted">{idx + 1}</span>
                  ) : option.isCorrect ? (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-ok text-paper">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  ) : isPicked ? (
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-paper">
                      <X className="h-3.5 w-3.5" />
                    </span>
                  ) : null}
                </span>
              </div>

              {/* Feedback fonetico: Pinyin + IPA mostrati solo dopo la scelta */}
              {isAnswered && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className="text-sm font-semibold text-ink"
                      lang="zh-Latn-pinyin"
                    >
                      {option.pinyin}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {formatIpaStrict(option.ipa)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted group-hover:text-accent">
                    <Volume2 className="h-3 w-3" />
                    <span>Confronta</span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Box spiegazione articolatoria / tonale e bottone Avanti */}
      {isAnswered && selectedOption && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border px-5 py-4 ${
            selectedOption.isCorrect
              ? 'border-ok/40 bg-ok/[0.05]'
              : 'border-accent/40 bg-accent/[0.05]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p
                className={`text-sm font-semibold ${
                  selectedOption.isCorrect ? 'text-ok' : 'text-accent'
                }`}
              >
                {selectedOption.isCorrect
                  ? 'Discriminazione corretta'
                  : 'Attenzione al contrasto fonetico'}
              </p>
              <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-muted">
                {current.contrastFeatureIt}
              </p>
            </div>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-ink">
            {current.explanationIt}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className="mt-4 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent active:scale-[0.99]"
          >
            <span>
              {index + 1 >= questions.length
                ? 'Vedi riepilogo sessione'
                : 'Prossima coppia'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
