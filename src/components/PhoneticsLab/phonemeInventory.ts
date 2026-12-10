/**
 * Accesso del Laboratorio Fonetico all'inventario fonemico.
 *
 * Unica fonte di verità: `src/data/phonemes.ts` (modulo dati). Il laboratorio
 * aggiunge solo il lookup da iniziale/finale pinyin (`utils/pinyin`) all'id del
 * fonema, così gli id coincidono con quelli usati dalle schede SRS dei drill.
 */
import { finalPhonemes, initialPhonemes, phonemes } from '../../data/phonemes';
import type { FinalPhoneme, InitialPhoneme, Phoneme } from '../../types/curriculum';
import type { Final, Initial } from '../../utils/pinyin';

export const INITIAL_PHONEMES: readonly InitialPhoneme[] = initialPhonemes;
export const FINAL_PHONEMES: readonly FinalPhoneme[] = finalPhonemes;
export const PHONEMES: readonly Phoneme[] = phonemes;

const BY_ID = new Map<string, Phoneme>(PHONEMES.map((p) => [p.id, p]));

export function phonemeById(id: string): Phoneme | undefined {
  return BY_ID.get(id);
}

export function initialPhoneme(initial: Initial): InitialPhoneme | undefined {
  const p = BY_ID.get(initial === '' ? 'ini-zero' : `ini-${initial}`);
  return p?.category === 'initial' ? p : undefined;
}

/** Finali la cui forma pinyin "abbreviata" dà il nome all'id nel modulo dati. */
const FINAL_ID_KEY: Partial<Record<Final, string>> = {
  iou: 'iu',
  uei: 'ui',
  uen: 'un',
};

const DENTAL_SIBILANTS: ReadonlySet<Initial> = new Set(['z', 'c', 's']);
const RETROFLEXES: ReadonlySet<Initial> = new Set(['zh', 'ch', 'sh', 'r']);

/** Fonema della finale nel contesto dell'iniziale (gestisce le vocali apicali ɿ/ʅ). */
export function finalPhoneme(final: Final, initial: Initial = ''): FinalPhoneme | undefined {
  let key = FINAL_ID_KEY[final] ?? final.replace(/ü/g, 'v');
  if (final === 'i' && DENTAL_SIBILANTS.has(initial)) key = 'apical-dental';
  if (final === 'i' && RETROFLEXES.has(initial)) key = 'apical-retroflex';
  const p = BY_ID.get(`fin-${key}`);
  return p?.category === 'final' ? p : undefined;
}

/**
 * Contrasto di sola aspirazione di un'iniziale (b/p, d/t, z/c…): stesso luogo e
 * modo di articolazione, aspirazione opposta. Strutturale, non dipende dal testo.
 */
export function aspirationContrast(p: InitialPhoneme) {
  return p.minimalPairContrast.find((c) => {
    const other = BY_ID.get(c.contrastWithId);
    return (
      other?.category === 'initial' &&
      other.articulationPlace === p.articulationPlace &&
      other.articulationManner === p.articulationManner &&
      other.aspirated !== p.aspirated
    );
  });
}
