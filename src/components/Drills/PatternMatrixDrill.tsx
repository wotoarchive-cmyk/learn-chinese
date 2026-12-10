import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import type {
  PatternMatrixBlock,
  PatternMatrixQuestion,
  SessionAttempt,
} from './drillTypes';
import { useDrillSpeech } from './drillAudio';
import { DOMAIN_META, formatIpaStrict, shuffleArray } from './toneUtils';

export interface PatternMatrixDrillProps {
  questions: readonly PatternMatrixQuestion[];
  onAnswer: (attempt: SessionAttempt) => void;
  onComplete: (attempts: SessionAttempt[]) => void;
  onExit?: () => void;
  initialShowReading?: boolean;
}

/** Garantisce che i blocchi mescolati non coincidano subito con l'ordine finale (se ≥ 2 elementi). */
function scrambleBlocks(blocks: readonly PatternMatrixBlock[]): PatternMatrixBlock[] {
  if (blocks.length < 2) return [...blocks];
  const targetSeq = blocks.map((b) => b.zh).join('|');
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = shuffleArray(blocks);
    if (candidate.map((b) => b.zh).join('|') !== targetSeq) {
      return candidate;
    }
  }
  // Fallback deterministico: ruota di 1 posizione
  const [first, ...rest] = blocks;
  return first ? [...rest, first] : [...blocks];
}

export function PatternMatrixDrill({
  questions,
  onAnswer,
  onComplete,
  onExit,
  initialShowReading = true,
}: PatternMatrixDrillProps) {
  const [index, setIndex] = useState(0);
  const [showReading, setShowReading] = useState(initialShowReading);
  const [bankBlocks, setBankBlocks] = useState<PatternMatrixBlock[]>(() =>
    questions[0] ? scrambleBlocks(questions[0].blocks) : [],
  );
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [attempts, setAttempts] = useState<SessionAttempt[]>([]);
  const startTimeRef = useRef<number>(Date.now());
  const { speak, stop, status: speechStatus, speakingTag } = useDrillSpeech();

  const current = questions[index];

  useEffect(() => {
    startTimeRef.current = Date.now();
    setPlacedIds([]);
    setSubmitted(false);
    setBankBlocks(current ? scrambleBlocks(current.blocks) : []);
  }, [index, current]);

  useEffect(() => () => stop(), [stop]);

  const blockById = useMemo(() => {
    const map = new Map<string, PatternMatrixBlock>();
    if (current) {
      for (const b of current.blocks) {
        map.set(b.id, b);
      }
    }
    return map;
  }, [current]);

  const placedBlocks = useMemo(
    () =>
      placedIds
        .map((id) => blockById.get(id))
        .filter((b): b is PatternMatrixBlock => b !== undefined),
    [placedIds, blockById],
  );

  const isCompleteSelection = Boolean(
    current && placedBlocks.length === current.blocks.length,
  );

  const isCorrect = useMemo(() => {
    if (!current || placedBlocks.length !== current.blocks.length) return false;
    return current.blocks.every((expected, idx) => placedBlocks[idx]?.zh === expected.zh);
  }, [current, placedBlocks]);

  const handlePlaceBlock = useCallback(
    (blockId: string) => {
      if (submitted) return;
      setPlacedIds((prev) => (prev.includes(blockId) ? prev : [...prev, blockId]));
    },
    [submitted],
  );

  const handleRemoveBlock = useCallback(
    (blockId: string) => {
      if (submitted) return;
      setPlacedIds((prev) => prev.filter((id) => id !== blockId));
    },
    [submitted],
  );

  const handleClear = useCallback(() => {
    if (submitted) return;
    setPlacedIds([]);
  }, [submitted]);

  const handleSubmit = useCallback(() => {
    if (!current || !isCompleteSelection || submitted) return;
    const responseTimeMs = Math.max(300, Date.now() - startTimeRef.current);
    setSubmitted(true);

    const chosenZh = placedBlocks.map((b) => b.zh).join('');
    const attempt: SessionAttempt = {
      id: `${current.id}-${Date.now()}`,
      itemId: current.itemId,
      itemKind: 'lexical',
      drillMode: 'pattern-matrix',
      domain: current.domain,
      isCorrect,
      ...(isCorrect ? {} : { errorKind: 'meaning' as const }),
      promptLabel: current.translationIt,
      expectedLabel: current.fullZh,
      chosenLabel: chosenZh,
      pinyin: current.fullPinyin,
      ipa: formatIpaStrict(current.fullIpa),
      ttsText: current.fullZh,
      noteIt: `${current.patternName} · ${current.syntaxRuleIt}`,
      contrastPairIt: current.scenarioIt,
      responseTimeMs,
    };

    setAttempts((prev) => [...prev, attempt]);
    onAnswer(attempt);

    if (speechStatus === 'ready') {
      speak(current.fullZh, 1, 'sentence');
    }
  }, [
    current,
    isCompleteSelection,
    isCorrect,
    onAnswer,
    placedBlocks,
    speak,
    speechStatus,
    submitted,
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
          Nessuna matrice sintattica disponibile per questo dominio.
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
      aria-label="Costruzione frasi operative in sintassi cinese"
      className="mx-auto flex w-full max-w-2xl flex-col gap-5 text-ink"
    >
      {/* Header con barra di progresso e toggle Pinyin/IPA */}
      <header className="flex items-center justify-between gap-2.5">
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
            <span className="hidden sm:inline">Esci</span>
          </button>
        ) : (
          <span />
        )}

        <div className="flex flex-1 flex-col gap-1.5 px-1">
          <div className="flex items-center justify-between text-xs text-muted">
            <span className="font-medium text-ink">Matrice Sintattica</span>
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

        <button
          type="button"
          onClick={() => setShowReading((v) => !v)}
          aria-pressed={showReading}
          className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
            showReading
              ? 'border-ink bg-ink text-paper'
              : 'border-line bg-surface text-muted hover:border-ink hover:text-ink'
          }`}
        >
          {showReading ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>Pinyin/IPA</span>
        </button>
      </header>

      {/* Scheda scenario operativo */}
      <div className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(24,24,27,0.04)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span
              className="grid h-7 w-7 shrink-0 place-items-center rounded bg-accent font-serif text-xs text-paper"
              aria-label={domainMeta.labelIt}
            >
              {domainMeta.seal}
            </span>
            <span className="text-xs font-medium uppercase tracking-wider text-muted">
              {current.scenarioIt}
            </span>
          </div>
          <span className="rounded border border-line bg-paper px-2 py-0.5 text-[11px] font-medium text-muted">
            {current.patternName}
          </span>
        </div>

        <h2 className="mt-3 text-lg font-semibold leading-snug text-ink sm:text-xl">
          “{current.translationIt}”
        </h2>
        <p className="mt-1.5 text-xs text-muted">
          Tocca i blocchi nell&apos;ordine sintattico cinese. Tocca un blocco inserito per
          rimuoverlo.
        </p>
      </div>

      {/* Area di composizione frase */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            La tua frase ({placedBlocks.length}/{current.blocks.length})
          </span>
          {!submitted && placedIds.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs text-muted hover:text-accent"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Svuota</span>
            </button>
          )}
        </div>

        <div
          aria-label="Frase composta"
          className={`min-h-[96px] rounded-xl border-2 border-dashed p-3 transition-colors ${
            submitted
              ? isCorrect
                ? 'border-ok bg-ok/[0.04]'
                : 'border-accent bg-accent/[0.04]'
              : 'border-line bg-surface'
          }`}
        >
          {placedBlocks.length === 0 ? (
            <p className="flex min-h-[68px] items-center justify-center text-sm text-muted">
              Seleziona i blocchi lessicali qui sotto…
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {placedBlocks.map((block, posIdx) => {
                const slotMatches =
                  submitted && current.blocks[posIdx]?.zh === block.zh;

                let tileStyle =
                  'border-ink bg-paper text-ink hover:border-accent';
                if (submitted) {
                  tileStyle = slotMatches
                    ? 'border-ok bg-ok/10 text-ink'
                    : 'border-accent bg-accent/10 text-accent';
                }

                return (
                  <button
                    key={`placed-${block.id}`}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleRemoveBlock(block.id)}
                    className={`flex min-h-[54px] flex-col items-center justify-center rounded-lg border px-3.5 py-2 text-center transition-all active:scale-[0.97] ${tileStyle}`}
                  >
                    <span className="font-serif text-xl leading-tight">{block.zh}</span>
                    {showReading && (
                      <span className="mt-0.5 flex flex-col items-center leading-tight">
                        <span
                          className="text-[11px] font-medium text-ink"
                          lang="zh-Latn-pinyin"
                        >
                          {block.pinyin}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {formatIpaStrict(block.ipa)}
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Banca dei blocchi mescolati */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">
          Blocchi lessicali
        </span>
        <div className="flex flex-wrap gap-2.5">
          {bankBlocks.map((block) => {
            const isUsed = placedIds.includes(block.id);
            return (
              <button
                key={`bank-${block.id}`}
                type="button"
                disabled={isUsed || submitted}
                onClick={() => handlePlaceBlock(block.id)}
                className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-4 py-2 text-center transition-all active:scale-[0.97] ${
                  isUsed
                    ? 'border-dashed border-line bg-paper text-transparent opacity-40'
                    : 'border-line bg-surface text-ink shadow-[0_1px_0_var(--line)] hover:border-ink'
                }`}
              >
                <span className="font-serif text-xl leading-tight">{block.zh}</span>
                {showReading && (
                  <span className="mt-0.5 flex flex-col items-center leading-tight">
                    <span className="text-xs font-medium" lang="zh-Latn-pinyin">
                      {block.pinyin}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {formatIpaStrict(block.ipa)}
                    </span>
                  </span>
                )}
                {!isUsed && (
                  <span className="mt-0.5 text-[10px] text-muted">
                    {block.glossIt}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Verifica / Feedback sintattico */}
      {!submitted ? (
        <button
          type="button"
          disabled={!isCompleteSelection}
          onClick={handleSubmit}
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
        >
          Controlla sintassi
        </button>
      ) : (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border px-5 py-4 ${
            isCorrect
              ? 'border-ok/40 bg-ok/[0.05]'
              : 'border-accent/40 bg-accent/[0.05]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isCorrect ? (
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
                  isCorrect ? 'text-ok' : 'text-accent'
                }`}
              >
                {isCorrect ? 'Ordine sintattico corretto' : 'Ordine sintattico corretto:'}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => speak(current.fullZh, 1, 'sentence')}
                disabled={speechStatus === 'unsupported'}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-full border px-3 text-xs font-medium disabled:opacity-40 ${
                  speakingTag === 'sentence'
                    ? 'border-accent bg-accent text-paper'
                    : 'border-line bg-surface text-ink hover:border-accent'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>1.0x</span>
              </button>
              <button
                type="button"
                onClick={() => speak(current.fullZh, 0.7, 'sentence-slow')}
                disabled={speechStatus === 'unsupported'}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-full border px-3 text-xs font-medium disabled:opacity-40 ${
                  speakingTag === 'sentence-slow'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-line bg-surface text-ink hover:border-accent'
                }`}
              >
                <span>0.7x</span>
              </button>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-line bg-surface px-4 py-3">
            <p className="font-serif text-2xl leading-relaxed text-ink">
              {current.fullZh}
            </p>
            <p className="mt-1 text-sm font-medium text-ink" lang="zh-Latn-pinyin">
              {current.fullPinyin}
            </p>
            <p className="font-mono text-xs text-muted">
              {formatIpaStrict(current.fullIpa)}
            </p>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-ink">
            <span className="font-medium text-muted">Regola: </span>
            {current.syntaxRuleIt}
          </p>

          <button
            type="button"
            onClick={handleNext}
            className="mt-4 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            <span>
              {index + 1 >= questions.length
                ? 'Vedi riepilogo sessione'
                : 'Prossima frase'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
