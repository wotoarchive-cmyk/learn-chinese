/**
 * Ricerca stile Jisho: hanzi, radicale, Pinyin (con toni, senza toni, numerico),
 * significato in italiano o inglese. Più alto il punteggio, più è pertinente.
 */
import type { LexicalItem } from '../../types/curriculum';
import { compactNumeric, compactPinyin, stripTone } from './pinyin';
import { radicalKey } from './radicals';

const HANZI = /\p{Script=Han}/u;

export interface IndexedEntry {
  item: LexicalItem;
  toned: string;
  numeric: string;
  meaningIt: string;
  meaningEn: string;
  radicals: ReadonlySet<string>;
}

/** Per i significati: ignora maiuscole e accenti (`caffe` trova `caffè`). */
function foldText(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function buildIndex(items: readonly LexicalItem[]): IndexedEntry[] {
  return items.map((item) => ({
    item,
    toned: compactPinyin(item.pinyin),
    numeric: compactNumeric(item.pinyinNumeric),
    meaningIt: foldText(item.meaningIt),
    meaningEn: foldText(item.meaningEn),
    radicals: new Set(item.breakdown.map((part) => radicalKey(part.radical))),
  }));
}

/** Un carattere senza tono nella query accetta qualsiasi tono nella voce. */
function sameLetter(query: string, target: string): boolean {
  if (query === target) return true;
  const base = stripTone(target);
  if (query === base) return true;
  return base === 'ü' && (query === 'v' || query === 'u');
}

function scoreToned(query: string, target: string): number {
  const q = Array.from(query);
  const t = Array.from(target);
  for (let start = 0; start + q.length <= t.length; start += 1) {
    if (q.every((char, i) => sameLetter(char, t[start + i] ?? ''))) {
      if (start > 0) return 40;
      return q.length === t.length ? 90 : 70;
    }
  }
  return 0;
}

/** `bao4jia` : dove la query ha un numero deve combaciare, altrove è libero. */
function scoreNumeric(query: string, target: string): number {
  const source = Array.from(query)
    .map((char, i) => {
      if (/[1-5]/.test(char)) return char;
      return /[1-5]/.test(query[i + 1] ?? '') ? char : `${char}[1-5]?`;
    })
    .join('');
  const match = new RegExp(source).exec(target);
  if (!match) return 0;
  if (match.index > 0) return 40;
  return match[0].length === target.length ? 95 : 75;
}

/** Corrispondenza sui significati: parola intera > inizio parola > interno. */
function scoreMeaning(query: string, meaning: string): number {
  let best = 0;
  for (let at = meaning.indexOf(query); at !== -1; at = meaning.indexOf(query, at + 1)) {
    const startsWord = at === 0 || !/\p{L}/u.test(meaning.charAt(at - 1));
    const endsWord = !/\p{L}/u.test(meaning[at + query.length] ?? '');
    if (startsWord && endsWord) return at === 0 ? 85 : 80;
    best = Math.max(best, startsWord ? 60 : query.length >= 3 ? 20 : 0);
  }
  return best;
}

function scoreEntry(query: string, entry: IndexedEntry): number {
  if (HANZI.test(query)) {
    const hanzi = entry.item.simplified;
    const q = query.replace(/\s/g, '');
    if (hanzi === q) return 100;
    if (hanzi.startsWith(q)) return 80;
    if (hanzi.includes(q)) return 60;
    // Frase incollata: mostra le parole che contiene.
    if (q.includes(hanzi)) return 30 + hanzi.length;
    // Un solo segno: può essere il radicale di un carattere della parola.
    return Array.from(q).length === 1 && entry.radicals.has(radicalKey(q)) ? 50 : 0;
  }

  const meaningQuery = foldText(query);
  const meaning = Math.max(
    scoreMeaning(meaningQuery, entry.meaningIt),
    scoreMeaning(meaningQuery, entry.meaningEn),
  );

  let pinyin = 0;
  if (/[0-5]/.test(query)) {
    const numeric = compactNumeric(query);
    if (/[a-z]/.test(numeric)) pinyin = scoreNumeric(numeric, entry.numeric);
  } else {
    const toned = compactPinyin(query);
    if (toned) pinyin = scoreToned(toned, entry.toned);
  }

  return Math.max(meaning, pinyin);
}

export function searchEntries(index: readonly IndexedEntry[], query: string): LexicalItem[] {
  const q = query.trim().normalize('NFC').toLowerCase();
  if (!q) return index.map((entry) => entry.item);

  return index
    .map((entry) => ({ item: entry.item, score: scoreEntry(q, entry) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.item.simplified.length - b.item.simplified.length)
    .map((result) => result.item);
}
