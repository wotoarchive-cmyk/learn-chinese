import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Domain, LexicalItem, Phoneme } from '../types/curriculum';

/* ------------------------------------------------------------------ */
/* Tipi pubblici del motore SRS                                        */
/* ------------------------------------------------------------------ */

export type SrsItemKind = 'lexical' | 'phoneme';

/**
 * Dimensione dell'errore registrato durante un esercizio attivo:
 * - `tone`: errore sul contorno tonale o sandhi
 * - `character`: errore su radicale, componente fonetico o riconoscimento hanzi
 * - `meaning`: errore su significato o ordine sintattico della frase
 * - `phoneme`: errore su consonante/iniziale o finale (es. zh/j/z, aspirazione)
 */
export type SrsErrorKind = 'tone' | 'character' | 'meaning' | 'phoneme';

export interface SrsErrorCounters {
  tone: number;
  character: number;
  meaning: number;
  phoneme: number;
}

/** Livello di padronanza da 0 (nuovo) a 5 (consolidato a lungo termine). */
export type MasteryLevel = 0 | 1 | 2 | 3 | 4 | 5;

export type RecommendedDrillKind = 'minimal-pairs' | 'radical-builder' | 'pattern-matrix';

export interface SrsCard {
  itemId: string;
  itemKind: SrsItemKind;
  domain: Domain;
  mastery: MasteryLevel;
  repetitions: number;
  /** Intervallo pianificato in giorni (0 = da ripassare a breve nella stessa giornata). */
  intervalDays: number;
  easeFactor: number;
  /** Timestamp epoch ms della prossima scadenza di ripasso. */
  nextReviewAt: number;
  lastReviewedAt: number | null;
  lapses: number;
  correctStreak: number;
  totalReviews: number;
  totalCorrect: number;
  errors: SrsErrorCounters;
  recentResponseMs: number | null;
}

export interface SrsReviewInput {
  itemId: string;
  itemKind: SrsItemKind;
  domain?: Domain;
  isCorrect: boolean;
  /** Qualità SM-2 opzionale (1–5). Se omessa viene derivata da `isCorrect` e tempo di risposta. */
  quality?: 1 | 2 | 3 | 4 | 5;
  errorKind?: SrsErrorKind;
  responseTimeMs?: number;
}

export interface DailyQueueItem {
  itemId: string;
  itemKind: SrsItemKind;
  domain: Domain;
  status: 'overdue' | 'due' | 'weak' | 'new';
  priority: number;
  card: SrsCard | null;
  recommendedDrill: RecommendedDrillKind;
}

export interface SrsAggregateStats {
  totalTracked: number;
  dueNow: number;
  masteredCount: number;
  learningCount: number;
  accuracyPercent: number;
  errors: SrsErrorCounters;
  dominantErrorKind: SrsErrorKind | null;
}

export interface SrsStoreState {
  version: 1;
  cards: Record<string, SrsCard>;
  dailyGoal: number;
  reviewedTodayDate: string;
  reviewedTodayKeys: string[];
  streakDays: number;
  lastActiveDate: string | null;
}

export interface DailyQueueOptions {
  domain?: Domain | 'all';
  itemKind?: SrsItemKind | 'all';
  maxItems?: number;
  newLimit?: number;
  now?: number;
}

export interface UseSrsOptions {
  lexicalItems?: readonly LexicalItem[];
  phonemes?: readonly Phoneme[];
  dailyGoal?: number;
  newItemsPerDay?: number;
  storageKey?: string;
}

/* ------------------------------------------------------------------ */
/* Costanti algoritmo SM-2 adattato                                    */
/* ------------------------------------------------------------------ */

export const DEFAULT_SRS_STORAGE_KEY = 'hanyu-lab:srs:v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const LAPSE_REQUEUE_MS = 10 * 60 * 1000; // 10 minuti dopo un errore
const MIN_EASE = 1.3;
const MAX_EASE = 2.8;
const INITIAL_EASE = 2.5;

export const MASTERY_LABELS_IT: Record<MasteryLevel, string> = {
  0: 'Nuovo',
  1: 'Avviato',
  2: 'In consolidamento',
  3: 'Stabile',
  4: 'Solido',
  5: 'Padronanza',
};

/* ------------------------------------------------------------------ */
/* Utility pure (testabili senza DOM/React)                            */
/* ------------------------------------------------------------------ */

export function srsCardKey(itemKind: SrsItemKind, itemId: string): string {
  return `${itemKind}:${itemId}`;
}

export function getLocalDateKey(now: number = Date.now()): string {
  const date = new Date(now);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getPreviousDateKey(dateKey: string): string {
  const [yStr, mStr, dStr] = dateKey.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt.getTime());
}

export function createInitialCard(
  itemKind: SrsItemKind,
  itemId: string,
  domain: Domain = 'core',
  now: number = Date.now(),
): SrsCard {
  return {
    itemId,
    itemKind,
    domain,
    mastery: 0,
    repetitions: 0,
    intervalDays: 0,
    easeFactor: INITIAL_EASE,
    nextReviewAt: now,
    lastReviewedAt: null,
    lapses: 0,
    correctStreak: 0,
    totalReviews: 0,
    totalCorrect: 0,
    errors: {
      tone: 0,
      character: 0,
      meaning: 0,
      phoneme: 0,
    },
    recentResponseMs: null,
  };
}

export function computeMasteryLevel(card: Pick<
  SrsCard,
  'totalReviews' | 'totalCorrect' | 'intervalDays' | 'correctStreak' | 'lapses'
>): MasteryLevel {
  if (card.totalReviews === 0) return 0;
  const accuracy = card.totalCorrect / card.totalReviews;

  if (card.intervalDays >= 21 && card.correctStreak >= 5 && accuracy >= 0.85) {
    return 5;
  }
  if (card.intervalDays >= 10 && card.correctStreak >= 4 && accuracy >= 0.78) {
    return 4;
  }
  if (card.intervalDays >= 4 && card.correctStreak >= 3) {
    return 3;
  }
  if (card.correctStreak >= 2 || card.intervalDays >= 1) {
    return 2;
  }
  return 1;
}

/**
 * Calcola il prossimo stato della carta SRS applicando una variante SM-2
 * tarata sull'apprendimento del cinese (penalità più rapida sugli errori di tono/carattere,
 * intervalli progressivi 1g → 3g → intervallo × EF).
 */
export function computeNextSrsCard(
  previous: SrsCard | null | undefined,
  input: SrsReviewInput,
  now: number = Date.now(),
): SrsCard {
  const base =
    previous ??
    createInitialCard(input.itemKind, input.itemId, input.domain ?? 'core', now);

  const quality: 1 | 2 | 3 | 4 | 5 =
    input.quality ??
    (input.isCorrect
      ? input.responseTimeMs !== undefined && input.responseTimeMs <= 3500
        ? 5
        : 4
      : 2);

  const passed = input.isCorrect && quality >= 3;

  const nextErrors: SrsErrorCounters = { ...base.errors };
  if (!passed) {
    const resolvedError: SrsErrorKind =
      input.errorKind ?? (input.itemKind === 'phoneme' ? 'phoneme' : 'meaning');
    nextErrors[resolvedError] += 1;
  }

  let nextRepetitions = base.repetitions;
  let nextIntervalDays = base.intervalDays;
  let nextEase = base.easeFactor;
  let nextLapses = base.lapses;
  let nextStreak = base.correctStreak;
  let nextReviewAt = now;

  if (!passed) {
    nextRepetitions = 0;
    nextIntervalDays = 0;
    nextLapses += 1;
    nextStreak = 0;
    nextEase = Math.max(MIN_EASE, Number((base.easeFactor - 0.2).toFixed(2)));
    nextReviewAt = now + LAPSE_REQUEUE_MS;
  } else {
    nextRepetitions += 1;
    nextStreak += 1;

    if (nextRepetitions === 1) {
      nextIntervalDays = 1;
    } else if (nextRepetitions === 2) {
      nextIntervalDays = 3;
    } else {
      const scaled = Math.round(Math.max(1, base.intervalDays) * base.easeFactor);
      nextIntervalDays = Math.max(base.intervalDays + 1, scaled);
    }

    const efDelta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
    nextEase = Math.min(
      MAX_EASE,
      Math.max(MIN_EASE, Number((base.easeFactor + efDelta).toFixed(2))),
    );
    nextReviewAt = now + nextIntervalDays * DAY_MS;
  }

  const totalReviews = base.totalReviews + 1;
  const totalCorrect = base.totalCorrect + (passed ? 1 : 0);

  const updated: SrsCard = {
    ...base,
    domain: input.domain ?? base.domain,
    repetitions: nextRepetitions,
    intervalDays: nextIntervalDays,
    easeFactor: nextEase,
    nextReviewAt,
    lastReviewedAt: now,
    lapses: nextLapses,
    correctStreak: nextStreak,
    totalReviews,
    totalCorrect,
    errors: nextErrors,
    recentResponseMs: input.responseTimeMs ?? base.recentResponseMs,
    mastery: computeMasteryLevel({
      totalReviews,
      totalCorrect,
      intervalDays: nextIntervalDays,
      correctStreak: nextStreak,
      lapses: nextLapses,
    }),
  };

  return updated;
}

function chooseRecommendedDrill(
  itemKind: SrsItemKind,
  card: SrsCard | null,
  hasMultiCharOrPhonetic: boolean,
): RecommendedDrillKind {
  if (itemKind === 'phoneme') {
    return 'minimal-pairs';
  }
  if (!card) {
    return hasMultiCharOrPhonetic ? 'radical-builder' : 'minimal-pairs';
  }
  const { tone, phoneme, character, meaning } = card.errors;
  if (tone + phoneme >= character && tone + phoneme >= meaning && tone + phoneme > 0) {
    return 'minimal-pairs';
  }
  if (character >= meaning && character > 0 && hasMultiCharOrPhonetic) {
    return 'radical-builder';
  }
  if (meaning > 0) {
    return 'pattern-matrix';
  }
  return hasMultiCharOrPhonetic ? 'radical-builder' : 'pattern-matrix';
}

/**
 * Genera la coda giornaliera prioritaria di ripasso combinando:
 * 1. Carte scadute / in ritardo (con boost per errori fonetici e tonali)
 * 2. Carte deboli (accuratezza < 70% o con lapse recenti)
 * 3. Nuovi elementi fino a `newLimit`, bilanciati tra fonemi e lessico.
 */
export function buildDailyQueue(params: {
  lexicalItems: readonly LexicalItem[];
  phonemes: readonly Phoneme[];
  cards: Record<string, SrsCard>;
  options?: DailyQueueOptions;
}): DailyQueueItem[] {
  const { lexicalItems, phonemes, cards, options } = params;
  const now = options?.now ?? Date.now();
  const domainFilter = options?.domain ?? 'all';
  const kindFilter = options?.itemKind ?? 'all';
  const maxItems = options?.maxItems ?? 20;
  const newLimit = options?.newLimit ?? 8;

  const dueAndWeak: DailyQueueItem[] = [];
  const newLexical: DailyQueueItem[] = [];
  const newPhonemes: DailyQueueItem[] = [];

  if (kindFilter === 'all' || kindFilter === 'phoneme') {
    if (domainFilter === 'all' || domainFilter === 'core') {
      for (const phoneme of phonemes) {
        const key = srsCardKey('phoneme', phoneme.id);
        const card = cards[key] ?? null;
        if (!card) {
          // Dai priorità ai fonemi con coppie minime critiche
          const contrastWeight = phoneme.minimalPairContrast.length > 0 ? 15 : 5;
          newPhonemes.push({
            itemId: phoneme.id,
            itemKind: 'phoneme',
            domain: 'core',
            status: 'new',
            priority: contrastWeight,
            card: null,
            recommendedDrill: 'minimal-pairs',
          });
          continue;
        }

        const totalErrors =
          card.errors.tone + card.errors.phoneme + card.errors.character + card.errors.meaning;
        const accuracy = card.totalReviews > 0 ? card.totalCorrect / card.totalReviews : 1;

        if (card.nextReviewAt <= now) {
          const overdueDays = Math.max(0, (now - card.nextReviewAt) / DAY_MS);
          const status = overdueDays >= 1 ? 'overdue' : 'due';
          const priority =
            100 +
            Math.min(60, overdueDays * 12) +
            card.lapses * 15 +
            totalErrors * 6 +
            (5 - card.mastery) * 4;
          dueAndWeak.push({
            itemId: phoneme.id,
            itemKind: 'phoneme',
            domain: 'core',
            status,
            priority,
            card,
            recommendedDrill: 'minimal-pairs',
          });
        } else if (accuracy < 0.7 || (card.lapses >= 2 && card.mastery <= 2)) {
          dueAndWeak.push({
            itemId: phoneme.id,
            itemKind: 'phoneme',
            domain: 'core',
            status: 'weak',
            priority: 60 + card.lapses * 10 + Math.round((1 - accuracy) * 30),
            card,
            recommendedDrill: 'minimal-pairs',
          });
        }
      }
    }
  }

  if (kindFilter === 'all' || kindFilter === 'lexical') {
    for (const item of lexicalItems) {
      if (domainFilter !== 'all' && item.domain !== domainFilter) continue;

      const key = srsCardKey('lexical', item.id);
      const card = cards[key] ?? null;
      const hasPhoneticOrRadical = item.breakdown.length > 0;

      if (!card) {
        newLexical.push({
          itemId: item.id,
          itemKind: 'lexical',
          domain: item.domain,
          status: 'new',
          priority: item.domain === 'core' ? 12 : 10,
          card: null,
          recommendedDrill: chooseRecommendedDrill('lexical', null, hasPhoneticOrRadical),
        });
        continue;
      }

      const totalErrors =
        card.errors.tone + card.errors.phoneme + card.errors.character + card.errors.meaning;
      const accuracy = card.totalReviews > 0 ? card.totalCorrect / card.totalReviews : 1;

      if (card.nextReviewAt <= now) {
        const overdueDays = Math.max(0, (now - card.nextReviewAt) / DAY_MS);
        const status = overdueDays >= 1 ? 'overdue' : 'due';
        const priority =
          100 +
          Math.min(60, overdueDays * 12) +
          card.lapses * 14 +
          totalErrors * 5 +
          (5 - card.mastery) * 4;
        dueAndWeak.push({
          itemId: item.id,
          itemKind: 'lexical',
          domain: item.domain,
          status,
          priority,
          card,
          recommendedDrill: chooseRecommendedDrill('lexical', card, hasPhoneticOrRadical),
        });
      } else if (accuracy < 0.7 || (card.lapses >= 2 && card.mastery <= 2)) {
        dueAndWeak.push({
          itemId: item.id,
          itemKind: 'lexical',
          domain: item.domain,
          status: 'weak',
          priority: 55 + card.lapses * 10 + Math.round((1 - accuracy) * 30),
          card,
          recommendedDrill: chooseRecommendedDrill('lexical', card, hasPhoneticOrRadical),
        });
      }
    }
  }

  dueAndWeak.sort((a, b) => b.priority - a.priority);

  // Intercala nuovi fonemi e nuove voci lessicali (es. 1 fonema ogni 2 voci lessicali)
  newPhonemes.sort((a, b) => b.priority - a.priority);
  newLexical.sort((a, b) => b.priority - a.priority);

  const selectedNew: DailyQueueItem[] = [];
  let pIdx = 0;
  let lIdx = 0;
  while (selectedNew.length < newLimit && (pIdx < newPhonemes.length || lIdx < newLexical.length)) {
    const pickPhoneme =
      pIdx < newPhonemes.length &&
      (selectedNew.length % 3 === 0 || lIdx >= newLexical.length);
    if (pickPhoneme) {
      const nextP = newPhonemes[pIdx];
      if (nextP) selectedNew.push(nextP);
      pIdx += 1;
    } else if (lIdx < newLexical.length) {
      const nextL = newLexical[lIdx];
      if (nextL) selectedNew.push(nextL);
      lIdx += 1;
    }
  }

  return [...dueAndWeak, ...selectedNew].slice(0, maxItems);
}

/* ------------------------------------------------------------------ */
/* Persistenza sicura su localStorage                                  */
/* ------------------------------------------------------------------ */

function createEmptyStore(dailyGoal: number, now: number = Date.now()): SrsStoreState {
  return {
    version: 1,
    cards: {},
    dailyGoal,
    reviewedTodayDate: getLocalDateKey(now),
    reviewedTodayKeys: [],
    streakDays: 0,
    lastActiveDate: null,
  };
}

function isValidErrorCounters(value: unknown): value is SrsErrorCounters {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj['tone'] === 'number' &&
    typeof obj['character'] === 'number' &&
    typeof obj['meaning'] === 'number'
  );
}

function sanitizeCard(raw: unknown): SrsCard | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj['itemId'] !== 'string') return null;
  if (obj['itemKind'] !== 'lexical' && obj['itemKind'] !== 'phoneme') return null;
  const domain = obj['domain'];
  const validDomain: Domain =
    domain === 'core' || domain === 'food' || domain === 'business' || domain === 'tech'
      ? domain
      : 'core';

  const rawErrors = obj['errors'];
  const errors: SrsErrorCounters = isValidErrorCounters(rawErrors)
    ? {
        tone: rawErrors.tone,
        character: rawErrors.character,
        meaning: rawErrors.meaning,
        phoneme: typeof rawErrors.phoneme === 'number' ? rawErrors.phoneme : 0,
      }
    : { tone: 0, character: 0, meaning: 0, phoneme: 0 };

  const totalReviews = typeof obj['totalReviews'] === 'number' ? obj['totalReviews'] : 0;
  const totalCorrect = typeof obj['totalCorrect'] === 'number' ? obj['totalCorrect'] : 0;
  const intervalDays = typeof obj['intervalDays'] === 'number' ? obj['intervalDays'] : 0;
  const correctStreak = typeof obj['correctStreak'] === 'number' ? obj['correctStreak'] : 0;
  const lapses = typeof obj['lapses'] === 'number' ? obj['lapses'] : 0;

  return {
    itemId: obj['itemId'],
    itemKind: obj['itemKind'],
    domain: validDomain,
    repetitions: typeof obj['repetitions'] === 'number' ? obj['repetitions'] : 0,
    intervalDays,
    easeFactor: typeof obj['easeFactor'] === 'number' ? obj['easeFactor'] : INITIAL_EASE,
    nextReviewAt: typeof obj['nextReviewAt'] === 'number' ? obj['nextReviewAt'] : Date.now(),
    lastReviewedAt: typeof obj['lastReviewedAt'] === 'number' ? obj['lastReviewedAt'] : null,
    lapses,
    correctStreak,
    totalReviews,
    totalCorrect,
    errors,
    recentResponseMs:
      typeof obj['recentResponseMs'] === 'number' ? obj['recentResponseMs'] : null,
    mastery: computeMasteryLevel({
      totalReviews,
      totalCorrect,
      intervalDays,
      correctStreak,
      lapses,
    }),
  };
}

export function loadSrsStore(
  storageKey: string = DEFAULT_SRS_STORAGE_KEY,
  dailyGoal: number = 15,
  now: number = Date.now(),
): SrsStoreState {
  if (typeof window === 'undefined' || !('localStorage' in window)) {
    return createEmptyStore(dailyGoal, now);
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return createEmptyStore(dailyGoal, now);
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return createEmptyStore(dailyGoal, now);

    const cards: Record<string, SrsCard> = {};
    const rawCards = parsed['cards'];
    if (rawCards && typeof rawCards === 'object') {
      for (const [k, v] of Object.entries(rawCards as Record<string, unknown>)) {
        const clean = sanitizeCard(v);
        if (clean) {
          cards[k] = clean;
        }
      }
    }

    const today = getLocalDateKey(now);
    const savedDate =
      typeof parsed['reviewedTodayDate'] === 'string' ? parsed['reviewedTodayDate'] : today;
    const isSameDay = savedDate === today;

    const rawReviewed = Array.isArray(parsed['reviewedTodayKeys'])
      ? parsed['reviewedTodayKeys'].filter((v): v is string => typeof v === 'string')
      : [];

    const lastActiveDate =
      typeof parsed['lastActiveDate'] === 'string' ? parsed['lastActiveDate'] : null;
    const savedStreak = typeof parsed['streakDays'] === 'number' ? parsed['streakDays'] : 0;

    // Mantieni lo streak solo se attivo oggi o ieri
    const yesterday = getPreviousDateKey(today);
    const streakDays =
      lastActiveDate === today || lastActiveDate === yesterday ? savedStreak : 0;

    return {
      version: 1,
      cards,
      dailyGoal:
        typeof parsed['dailyGoal'] === 'number' && parsed['dailyGoal'] > 0
          ? parsed['dailyGoal']
          : dailyGoal,
      reviewedTodayDate: today,
      reviewedTodayKeys: isSameDay ? rawReviewed : [],
      streakDays,
      lastActiveDate,
    };
  } catch {
    return createEmptyStore(dailyGoal, now);
  }
}

function saveSrsStore(storageKey: string, store: SrsStoreState): void {
  if (typeof window === 'undefined' || !('localStorage' in window)) return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(store));
  } catch {
    // Ignora quota esaurita o modalità privata restrittiva
  }
}

/* ------------------------------------------------------------------ */
/* Hook React: useSRS                                                  */
/* ------------------------------------------------------------------ */

export function useSRS(options: UseSrsOptions = {}) {
  const {
    lexicalItems = [],
    phonemes = [],
    dailyGoal = 15,
    newItemsPerDay = 8,
    storageKey = DEFAULT_SRS_STORAGE_KEY,
  } = options;

  const [store, setStore] = useState<SrsStoreState>(() =>
    loadSrsStore(storageKey, dailyGoal),
  );

  // Sincronizza eventuali aggiornamenti provenienti da altre schede
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (event: StorageEvent) => {
      if (event.key === storageKey) {
        setStore(loadSrsStore(storageKey, dailyGoal));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [storageKey, dailyGoal]);

  const recordReview = useCallback(
    (input: SrsReviewInput): SrsCard => {
      const now = Date.now();
      const key = srsCardKey(input.itemKind, input.itemId);
      let computedCard: SrsCard | null = null;

      setStore((prev) => {
        const nextCard = computeNextSrsCard(prev.cards[key], input, now);
        computedCard = nextCard;

        const today = getLocalDateKey(now);
        const isSameDay = prev.reviewedTodayDate === today;
        const reviewedTodayKeys = isSameDay
          ? prev.reviewedTodayKeys.includes(key)
            ? prev.reviewedTodayKeys
            : [...prev.reviewedTodayKeys, key]
          : [key];

        let streakDays = prev.streakDays;
        if (prev.lastActiveDate !== today) {
          const yesterday = getPreviousDateKey(today);
          streakDays = prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1;
        }

        const nextStore: SrsStoreState = {
          ...prev,
          cards: {
            ...prev.cards,
            [key]: nextCard,
          },
          reviewedTodayDate: today,
          reviewedTodayKeys,
          streakDays,
          lastActiveDate: today,
        };
        saveSrsStore(storageKey, nextStore);
        return nextStore;
      });

      return (
        computedCard ??
        computeNextSrsCard(store.cards[key], input, now)
      );
    },
    [storageKey, store.cards],
  );

  const getCard = useCallback(
    (itemKind: SrsItemKind, itemId: string): SrsCard | null => {
      return store.cards[srsCardKey(itemKind, itemId)] ?? null;
    },
    [store.cards],
  );

  const getMastery = useCallback(
    (itemKind: SrsItemKind, itemId: string): MasteryLevel => {
      return store.cards[srsCardKey(itemKind, itemId)]?.mastery ?? 0;
    },
    [store.cards],
  );

  const getDailyQueue = useCallback(
    (queueOptions?: DailyQueueOptions): DailyQueueItem[] => {
      const resolvedOptions: DailyQueueOptions = {
        newLimit: newItemsPerDay,
        ...queueOptions,
      };
      return buildDailyQueue({
        lexicalItems,
        phonemes,
        cards: store.cards,
        options: resolvedOptions,
      });
    },
    [lexicalItems, phonemes, store.cards, newItemsPerDay],
  );

  const dailyQueue = useMemo(() => getDailyQueue(), [getDailyQueue]);

  const stats: SrsAggregateStats = useMemo(() => {
    const now = Date.now();
    const allCards = Object.values(store.cards);
    const errors: SrsErrorCounters = {
      tone: 0,
      character: 0,
      meaning: 0,
      phoneme: 0,
    };

    let dueNow = 0;
    let masteredCount = 0;
    let learningCount = 0;
    let totalReviews = 0;
    let totalCorrect = 0;

    for (const card of allCards) {
      if (card.nextReviewAt <= now) dueNow += 1;
      if (card.mastery >= 4) masteredCount += 1;
      else if (card.mastery >= 1) learningCount += 1;

      totalReviews += card.totalReviews;
      totalCorrect += card.totalCorrect;
      errors.tone += card.errors.tone;
      errors.character += card.errors.character;
      errors.meaning += card.errors.meaning;
      errors.phoneme += card.errors.phoneme;
    }

    const errorEntries: Array<[SrsErrorKind, number]> = [
      ['tone', errors.tone],
      ['phoneme', errors.phoneme],
      ['character', errors.character],
      ['meaning', errors.meaning],
    ];
    errorEntries.sort((a, b) => b[1] - a[1]);
    const topEntry = errorEntries[0];
    const dominantErrorKind: SrsErrorKind | null =
      topEntry && topEntry[1] > 0 ? topEntry[0] : null;

    return {
      totalTracked: allCards.length,
      dueNow,
      masteredCount,
      learningCount,
      accuracyPercent:
        totalReviews > 0 ? Math.round((totalCorrect / totalReviews) * 100) : 100,
      errors,
      dominantErrorKind,
    };
  }, [store.cards]);

  const getWeakItems = useCallback(
    (limit: number = 8): SrsCard[] => {
      return Object.values(store.cards)
        .filter((card) => {
          const totalErr =
            card.errors.tone +
            card.errors.phoneme +
            card.errors.character +
            card.errors.meaning;
          return totalErr > 0 || card.lapses > 0;
        })
        .sort((a, b) => {
          const errA =
            a.errors.tone + a.errors.phoneme + a.errors.character + a.errors.meaning;
          const errB =
            b.errors.tone + b.errors.phoneme + b.errors.character + b.errors.meaning;
          if (errB !== errA) return errB - errA;
          return b.lapses - a.lapses;
        })
        .slice(0, limit);
    },
    [store.cards],
  );

  const resetProgress = useCallback(() => {
    const fresh = createEmptyStore(dailyGoal);
    saveSrsStore(storageKey, fresh);
    setStore(fresh);
  }, [dailyGoal, storageKey]);

  return {
    cards: store.cards,
    dailyQueue,
    stats,
    dailyGoal: store.dailyGoal,
    reviewedTodayCount: store.reviewedTodayKeys.length,
    streakDays: store.streakDays,
    recordReview,
    getCard,
    getMastery,
    getDailyQueue,
    getWeakItems,
    resetProgress,
  };
}
