/**
 * Radicali del lessico, raggruppati per famiglia: chi parte da zero vede un
 * segno, non sa che `钅` e `金` (o `火` e `灬`) sono lo stesso radicale.
 */
import type { LexicalItem } from '../../types/curriculum';

/**
 * Il primo segno è la chiave della famiglia. Seguono la forma intera, quella
 * tradizionale (si incontra a Hong Kong) e il segno delle tabelle Unicode.
 */
const VARIANTS: readonly (readonly string[])[] = [
  ['亻', '人'],
  ['钅', '金', '釒', '⻐'],
  ['饣', '食', '飠', '⻠'],
  ['贝', '貝', '⻉'],
  ['讠', '言', '訁', '⻈'],
  ['氵', '水'],
  ['扌', '手'],
  ['火', '灬'],
  ['艹', '艸', '草'],
  ['心', '忄'],
  ['辶', '辵'],
];

const CANONICAL = new Map(
  VARIANTS.flatMap(([key = '', ...others]) => others.map((glyph) => [glyph, key] as const)),
);

/** I segni che si incontrano più spesso tra menu, mercati e fabbriche. */
export const QUICK_RADICALS: readonly string[] = ['口', '饣', '钅', '贝', '火', '氵', '扌', '亻'];

export interface RadicalFamily {
  key: string;
  /** Le forme presenti nel lessico, quella principale per prima. */
  forms: string[];
  meaning: string;
  /** Numero di voci che contengono il radicale. */
  count: number;
}

/** NFKC riporta il blocco "Kangxi Radicals" agli ideogrammi comuni. */
export function radicalKey(glyph: string): string {
  const normal = CANONICAL.get(glyph) ?? glyph.normalize('NFKC');
  return CANONICAL.get(normal) ?? normal;
}

export function hasRadical(item: LexicalItem, key: string): boolean {
  return item.breakdown.some((part) => radicalKey(part.radical) === key);
}

export function listRadicals(items: readonly LexicalItem[]): RadicalFamily[] {
  const found = new Map<string, { meanings: Map<string, string>; count: number }>();
  for (const item of items) {
    const seen = new Set<string>();
    for (const part of item.breakdown) {
      const key = radicalKey(part.radical);
      const family = found.get(key) ?? { meanings: new Map<string, string>(), count: 0 };
      family.meanings.set(part.radical, part.radicalMeaningIt);
      if (!seen.has(key)) family.count += 1;
      seen.add(key);
      found.set(key, family);
    }
  }

  return [...found]
    .map(([key, { meanings, count }]) => {
      const forms = [...meanings.keys()].sort((a, b) => Number(b === key) - Number(a === key));
      return { key, forms, count, meaning: meanings.get(forms[0] ?? key) ?? '' };
    })
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key, 'zh'));
}

const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

/** Famiglie indicate dalla query: il segno stesso o il suo significato italiano. */
export function matchRadicals(
  families: readonly RadicalFamily[],
  query: string,
): RadicalFamily[] {
  const q = query.trim();
  if (Array.from(q).length === 1) {
    const key = radicalKey(q);
    return families.filter((family) => family.key === key);
  }

  const word = fold(q);
  if (word.length < 3) return []; // "in", "di": troppo generiche.
  return families.filter((family) =>
    fold(family.meaning)
      .split('/')
      .some((sense) => sense.trim() === word || sense.trim().split(' ').includes(word)),
  );
}
