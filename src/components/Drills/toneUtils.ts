import type { Domain, ToneNumber } from '../../types/curriculum';

export interface ToneVisualMeta {
  number: ToneNumber;
  shortLabel: string;
  nameIt: string;
  chao: string;
  /** Colore testo coerente con la palette Shuǐmò (token `--tone-N` di index.css). */
  color: string;
  /** Percorso SVG su viewBox 0 0 36 20 che rappresenta la curva tonale. */
  svgPath: string;
}

export const TONE_VISUAL_META: Record<ToneNumber, ToneVisualMeta> = {
  1: {
    number: 1,
    shortLabel: '1°',
    nameIt: 'Alto piano',
    chao: '55 ˥',
    color: 'var(--tone-1)',
    svgPath: 'M 4 4 L 32 4',
  },
  2: {
    number: 2,
    shortLabel: '2°',
    nameIt: 'Ascendente',
    chao: '35 ˧˥',
    color: 'var(--tone-2)',
    svgPath: 'M 4 13 Q 18 11 32 4',
  },
  3: {
    number: 3,
    shortLabel: '3°',
    nameIt: 'Basso',
    chao: '214 ˨˩˦',
    color: 'var(--tone-3)',
    svgPath: 'M 4 12 Q 16 19 32 8',
  },
  4: {
    number: 4,
    shortLabel: '4°',
    nameIt: 'Discendente',
    chao: '51 ˥˩',
    color: 'var(--tone-4)',
    svgPath: 'M 4 4 Q 18 9 32 17',
  },
  5: {
    number: 5,
    shortLabel: 'N',
    nameIt: 'Neutro',
    chao: '轻声',
    color: 'var(--tone-5)',
    svgPath: 'M 16 10 A 2 2 0 1 0 20 10 A 2 2 0 1 0 16 10',
  },
};

export const DOMAIN_META: Record<Domain, { labelIt: string; seal: string }> = {
  core: { labelIt: 'Base', seal: '基' },
  food: { labelIt: 'Food & Cucina', seal: '食' },
  business: { labelIt: 'Affari', seal: '商' },
  tech: { labelIt: 'Tech & Hardware', seal: '科' },
};

const TONE_MARK_TO_NUMBER: Array<[RegExp, ToneNumber]> = [
  [/[āēīōūǖĀĒĪŌŪǕ]/, 1],
  [/[áéíóúǘÁÉÍÓÚǗ]/, 2],
  [/[ǎěǐǒǔǚǍĚǏǑǓǙ]/, 3],
  [/[àèìòùǜÀÈÌÒÙǛ]/, 4],
];

export function detectToneFromSyllable(syllable: string): ToneNumber {
  for (const [pattern, tone] of TONE_MARK_TO_NUMBER) {
    if (pattern.test(syllable)) return tone;
  }
  return 5;
}

export function formatIpaStrict(ipa: string): string {
  const trimmed = ipa.trim();
  if (!trimmed) return '';
  return /^[/[]/.test(trimmed) ? trimmed : `/${trimmed}/`;
}

export function formatTonePatternLabel(pattern: readonly ToneNumber[]): string {
  return pattern.map((t) => TONE_VISUAL_META[t].shortLabel).join(' + ');
}

/** Mescola in modo puro (Fisher-Yates) senza mutare l'array originale. */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    const swap = copy[j];
    if (tmp !== undefined && swap !== undefined) {
      copy[i] = swap;
      copy[j] = tmp;
    }
  }
  return copy;
}
