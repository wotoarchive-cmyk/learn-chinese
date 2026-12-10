/**
 * Motore fonologico del pinyin: inventario di iniziali/finali, fonotassi,
 * conversione ortografica (numerico ⇄ diacritici) e trascrizione IPA.
 *
 * Rappresentazione interna: ogni sillaba = (iniziale, finale "sottostante", tono).
 * Le finali sono nella forma piena, NON abbreviata dall'ortografia:
 *   iu → iou, ui → uei, un → uen, ju → jü, yu → ü, wo → uo …
 * L'ortografia standard viene ricostruita da `spellSyllable`.
 */
import type { ToneNumber } from '../types/curriculum';

/* ------------------------------------------------------------------ */
/* Inventario                                                          */
/* ------------------------------------------------------------------ */

export const INITIALS = [
  'b', 'p', 'm', 'f',
  'd', 't', 'n', 'l',
  'g', 'k', 'h',
  'j', 'q', 'x',
  'zh', 'ch', 'sh', 'r',
  'z', 'c', 's',
  '', // iniziale zero (Ø)
] as const;
export type Initial = (typeof INITIALS)[number];

export const FINALS = [
  // finali "aperte" (senza mediale)
  'a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'er',
  // mediale i-
  'i', 'ia', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'iong',
  // mediale u-
  'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang', 'ueng',
  // mediale ü-
  'ü', 'üe', 'üan', 'ün',
] as const;
export type Final = (typeof FINALS)[number];

/** Gruppo della finale secondo il mediale (四呼 sìhū, semplificato). */
export type FinalGroup = 'open' | 'i' | 'u' | 'ü';

export function finalGroup(f: Final): FinalGroup {
  if (f.startsWith('ü')) return 'ü';
  if (f === 'ong') return 'open';
  if (f.startsWith('i')) return 'i';
  if (f.startsWith('u')) return 'u';
  return 'open';
}

const DENTAL_SIBILANTS: ReadonlySet<Initial> = new Set(['z', 'c', 's']);
const RETROFLEXES: ReadonlySet<Initial> = new Set(['zh', 'ch', 'sh', 'r']);
const PALATALS: ReadonlySet<Initial> = new Set(['j', 'q', 'x']);

/**
 * Tabella fonotattica del mandarino standard: finali ammesse per ciascuna iniziale.
 * Per z/c/s e zh/ch/sh/r la finale `i` rappresenta la vocale apicale (ɿ / ʅ).
 * Sono escluse le sillabe interiettive o marginali (ê, m, n, ng, lo, yo, den, …).
 */
const PHONOTACTICS: Record<Initial, readonly Final[]> = {
  b: ['a', 'o', 'ai', 'ei', 'ao', 'an', 'en', 'ang', 'eng', 'i', 'ie', 'iao', 'ian', 'in', 'ing', 'u'],
  p: ['a', 'o', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'i', 'ie', 'iao', 'ian', 'in', 'ing', 'u'],
  m: ['a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'i', 'ie', 'iao', 'iou', 'ian', 'in', 'ing', 'u'],
  f: ['a', 'o', 'ei', 'ou', 'an', 'en', 'ang', 'eng', 'u'],
  d: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'ia', 'ie', 'iao', 'iou', 'ian', 'ing', 'u', 'uo', 'uei', 'uan', 'uen'],
  t: ['a', 'e', 'ai', 'ao', 'ou', 'an', 'ang', 'eng', 'ong', 'i', 'ie', 'iao', 'ian', 'ing', 'u', 'uo', 'uei', 'uan', 'uen'],
  n: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'u', 'uo', 'uan', 'ü', 'üe'],
  l: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'ang', 'eng', 'ong', 'i', 'ia', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'u', 'uo', 'uan', 'uen', 'ü', 'üe'],
  g: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang'],
  k: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang'],
  h: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang'],
  j: ['i', 'ia', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'iong', 'ü', 'üe', 'üan', 'ün'],
  q: ['i', 'ia', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'iong', 'ü', 'üe', 'üan', 'ün'],
  x: ['i', 'ia', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'iong', 'ü', 'üe', 'üan', 'ün'],
  zh: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang'],
  ch: ['a', 'e', 'ai', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang'],
  sh: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'i', 'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang'],
  r: ['e', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'u', 'ua', 'uo', 'uei', 'uan', 'uen'],
  z: ['a', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'u', 'uo', 'uei', 'uan', 'uen'],
  c: ['a', 'e', 'ai', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'u', 'uo', 'uei', 'uan', 'uen'],
  s: ['a', 'e', 'ai', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong', 'i', 'u', 'uo', 'uei', 'uan', 'uen'],
  '': [
    'a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'er',
    'i', 'ia', 'ie', 'iao', 'iou', 'ian', 'in', 'iang', 'ing', 'iong',
    'u', 'ua', 'uo', 'uai', 'uei', 'uan', 'uen', 'uang', 'ueng',
    'ü', 'üe', 'üan', 'ün',
  ],
};

const PHONOTACTIC_SETS = new Map<Initial, ReadonlySet<Final>>(
  INITIALS.map((i) => [i, new Set(PHONOTACTICS[i])]),
);

/** `true` se la combinazione iniziale+finale è una sillaba esistente del mandarino standard. */
export function isValidSyllable(initial: Initial, final: Final): boolean {
  return PHONOTACTIC_SETS.get(initial)?.has(final) ?? false;
}

/* ------------------------------------------------------------------ */
/* Ortografia                                                          */
/* ------------------------------------------------------------------ */

/** Ortografia standard (senza tono) di una sillaba. */
export function spellSyllable(initial: Initial, final: Final): string {
  if (initial === '') {
    switch (final) {
      case 'i': return 'yi';
      case 'in': return 'yin';
      case 'ing': return 'ying';
      case 'u': return 'wu';
      case 'ü': return 'yu';
      case 'üe': return 'yue';
      case 'üan': return 'yuan';
      case 'ün': return 'yun';
      case 'iou': return 'you';
      default:
        if (final.startsWith('i')) return 'y' + final.slice(1);
        if (final.startsWith('u')) return 'w' + final.slice(1);
        return final;
    }
  }
  const abbreviated: Partial<Record<Final, string>> = { iou: 'iu', uei: 'ui', uen: 'un' };
  let f: string = abbreviated[final] ?? final;
  if (PALATALS.has(initial)) f = f.replace('ü', 'u'); // ju, que, xuan, jun
  return initial + f;
}

const TONE_MARKS: Record<'a' | 'e' | 'i' | 'o' | 'u' | 'ü', readonly [string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};
type MarkableVowel = keyof typeof TONE_MARKS;
const isMarkable = (c: string): c is MarkableVowel => c in TONE_MARKS;

/**
 * Applica il diacritico tonale a una sillaba ortografica.
 * Regola: `a` o `e` se presenti; in `ou` la `o`; altrimenti l'ultima vocale.
 */
export function addToneMark(spelled: string, tone: ToneNumber): string {
  if (tone === 5) return spelled;
  let idx = spelled.search(/[ae]/);
  if (idx === -1) idx = spelled.indexOf('ou');
  if (idx === -1) {
    for (let i = spelled.length - 1; i >= 0; i--) {
      if (isMarkable(spelled.charAt(i))) { idx = i; break; }
    }
  }
  if (idx === -1) return spelled;
  const v = spelled.charAt(idx);
  if (!isMarkable(v)) return spelled;
  return spelled.slice(0, idx) + TONE_MARKS[v][tone - 1] + spelled.slice(idx + 1);
}

/** Ricostruisce la finale sottostante a partire dall'ortografia. */
function underlyingFinal(initial: Initial, rest: string): string {
  if (initial === '') {
    if (rest === 'yi') return 'i';
    if (rest === 'yin') return 'in';
    if (rest === 'ying') return 'ing';
    if (rest === 'wu') return 'u';
    if (rest === 'you') return 'iou';
    if (rest.startsWith('yu')) return 'ü' + rest.slice(2);
    if (rest.startsWith('y')) return 'i' + rest.slice(1);
    if (rest.startsWith('w')) return 'u' + rest.slice(1);
    return rest;
  }
  let f = rest;
  if (PALATALS.has(initial) && f.startsWith('u')) f = 'ü' + f.slice(1);
  if (f === 'iu') return 'iou';
  if (f === 'ui') return 'uei';
  if (f === 'un') return 'uen';
  return f;
}

const FINAL_SET: ReadonlySet<string> = new Set(FINALS);
const isFinal = (s: string): s is Final => FINAL_SET.has(s);
const INITIALS_LONGEST_FIRST = [...INITIALS].filter(Boolean).sort((a, b) => b.length - a.length);

export interface ParsedSyllable {
  initial: Initial;
  final: Final;
  tone: ToneNumber;
  /** Ortografia standard senza tono, es. `lü`, `jun`, `you`. */
  spelled: string;
}

/** Normalizza la grafia di `ü`: accetta `v`, `u:` e `ü`. */
export function normalizeUmlaut(s: string): string {
  return s.toLowerCase().replace(/u:/g, 'ü').replace(/v/g, 'ü');
}

/**
 * Analizza una sillaba ortografica senza tono (es. `jun`, `lv`, `wei`) in iniziale+finale.
 * Restituisce `null` se la sillaba non esiste o non è scritta in forma canonica.
 */
export function parseSpelled(spelledRaw: string): { initial: Initial; final: Final } | null {
  const spelled = normalizeUmlaut(spelledRaw);
  let initial: Initial = '';
  for (const ini of INITIALS_LONGEST_FIRST) {
    if (spelled.startsWith(ini) && spelled.length > ini.length) { initial = ini; break; }
  }
  const rest = initial === '' ? spelled : spelled.slice(initial.length);
  const f = underlyingFinal(initial, rest);
  if (!isFinal(f) || !isValidSyllable(initial, f)) return null;
  // Rifiuta grafie non canoniche (es. "jü", "iou" con iniziale, "yiou").
  if (spelled !== spellSyllable(initial, f)) return null;
  return { initial, final: f };
}

/** Analizza una sillaba con tono numerico, es. `zhan3`, `lv4`, `ma` (→ tono 5), `ma0`. */
export function parseNumericSyllable(raw: string): ParsedSyllable | null {
  const m = /^([a-zü:]+)([0-5])?$/.exec(normalizeUmlaut(raw.trim()));
  if (!m) return null;
  const letters = m[1] ?? '';
  const digit = m[2] === undefined ? 5 : Number(m[2]);
  const tone = (digit === 0 ? 5 : digit) as ToneNumber;
  const parsed = parseSpelled(letters);
  if (!parsed) return null;
  return { ...parsed, tone, spelled: spellSyllable(parsed.initial, parsed.final) };
}

/** Forma numerica canonica (con `v` per `ü`), es. `lv4`. */
export function toNumeric(p: { spelled: string; tone: ToneNumber }): string {
  return p.spelled.replace(/ü/g, 'v') + String(p.tone);
}

/** Forma con diacritici, es. `lǜ`. */
export function toMarked(p: { spelled: string; tone: ToneNumber }): string {
  return addToneMark(p.spelled, p.tone);
}

/* ------------------------------------------------------------------ */
/* Sillabe con diacritici → struttura                                  */
/* ------------------------------------------------------------------ */

const COMBINING_TONE: Record<string, ToneNumber> = {
  '\u0304': 1, // macron
  '\u0301': 2, // acuto
  '\u030C': 3, // caron
  '\u0300': 4, // grave
};

/** Lettera base con eventuale tono marcato (da input con diacritici). */
interface MarkedChar { ch: string; tone: ToneNumber | null }

function decomposeMarked(word: string): MarkedChar[] | null {
  const out: MarkedChar[] = [];
  for (const c of word.toLowerCase().normalize('NFD')) {
    const tone = COMBINING_TONE[c];
    if (tone !== undefined) {
      const last = out[out.length - 1];
      if (!last || last.tone !== null) return null;
      last.tone = tone;
    } else if (c === '\u0308') {
      const last = out[out.length - 1];
      if (!last || last.ch !== 'u') return null;
      last.ch = 'ü';
    } else if (/[a-z]/.test(c)) {
      out.push({ ch: c === 'v' ? 'ü' : c, tone: null });
    } else {
      return null;
    }
  }
  return out;
}

const ALL_SPELLED: ReadonlySet<string> = new Set(
  INITIALS.flatMap((i) => PHONOTACTICS[i].map((f) => spellSyllable(i, f))),
);

/**
 * Segmenta una parola in pinyin con diacritici (es. `zhǎnlǎnguǎn`, `xī'ān`) in sillabe.
 * Programmazione dinamica: minimizza il numero di sillabe, con al più un diacritico
 * per sillaba. Apostrofi e trattini forzano un confine. Sillabe senza diacritico → tono 5.
 */
export function segmentMarkedWord(word: string): ParsedSyllable[] | null {
  const pieces = word.split(/['’-]/).filter(Boolean);
  const result: ParsedSyllable[] = [];
  for (const piece of pieces) {
    const chars = decomposeMarked(piece);
    if (!chars || chars.length === 0) return null;
    const n = chars.length;
    const best: (ParsedSyllable[] | null)[] = new Array<ParsedSyllable[] | null>(n + 1).fill(null);
    best[0] = [];
    for (let end = 1; end <= n; end++) {
      for (let start = Math.max(0, end - 6); start < end; start++) {
        const prev = best[start];
        if (!prev) continue;
        const span = chars.slice(start, end);
        const tones = span.map((c) => c.tone).filter((t): t is ToneNumber => t !== null);
        if (tones.length > 1) continue;
        const spelled = span.map((c) => c.ch).join('');
        if (!ALL_SPELLED.has(spelled)) continue;
        const parsed = parseSpelled(spelled);
        if (!parsed) continue;
        const candidate: ParsedSyllable[] = [...prev, { ...parsed, spelled, tone: tones[0] ?? 5 }];
        const current = best[end];
        if (!current || candidate.length < current.length) best[end] = candidate;
      }
    }
    const seg = best[n];
    if (!seg) return null;
    result.push(...seg);
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* IPA                                                                 */
/* ------------------------------------------------------------------ */

/** IPA stretta delle iniziali. */
export const INITIAL_IPA: Record<Initial, string> = {
  b: 'p', p: 'pʰ', m: 'm', f: 'f',
  d: 't', t: 'tʰ', n: 'n', l: 'l',
  g: 'k', k: 'kʰ', h: 'x',
  j: 'tɕ', q: 'tɕʰ', x: 'ɕ',
  // r = approssimante /ɻ/, come in `data/phonemes.ts` e nel lessico.
  zh: 'ʈʂ', ch: 'ʈʂʰ', sh: 'ʂ', r: 'ɻ',
  z: 'ts', c: 'tsʰ', s: 's',
  '': '',
};

/** IPA delle finali (forma sottostante). La `i` dopo sibilanti è gestita in `finalIpa`. */
export const FINAL_IPA: Record<Final, string> = {
  a: 'a', o: 'o', e: 'ɤ', ai: 'ai̯', ei: 'ei̯', ao: 'ɑu̯', ou: 'ou̯',
  an: 'an', en: 'ən', ang: 'ɑŋ', eng: 'əŋ', ong: 'ʊŋ', er: 'ɚ',
  i: 'i', ia: 'ja', ie: 'jɛ', iao: 'jɑu̯', iou: 'jou̯', ian: 'jɛn', in: 'in',
  iang: 'jɑŋ', ing: 'iŋ', iong: 'jʊŋ',
  u: 'u', ua: 'wa', uo: 'wo', uai: 'wai̯', uei: 'wei̯', uan: 'wan', uen: 'wən',
  uang: 'wɑŋ', ueng: 'wəŋ',
  ü: 'y', üe: 'ɥɛ', üan: 'ɥɛn', ün: 'yn',
};

/** IPA della finale nel contesto dell'iniziale (vocali apicali ɿ/ʅ, `o` dopo labiale → wo). */
export function finalIpa(initial: Initial, final: Final): string {
  if (final === 'i' && DENTAL_SIBILANTS.has(initial)) return 'ɿ';
  if (final === 'i' && RETROFLEXES.has(initial)) return 'ʅ';
  if (final === 'o' && (initial === 'b' || initial === 'p' || initial === 'm' || initial === 'f')) return 'wo';
  return FINAL_IPA[final];
}

/** IPA segmentale (senza tono) di una sillaba. */
export function syllableIpa(initial: Initial, final: Final): string {
  return INITIAL_IPA[initial] + finalIpa(initial, final);
}

/** Lettere tonali di Chao per la forma di citazione. */
export const CITATION_TONE_LETTERS: Record<ToneNumber, string> = {
  1: '˥', // 55
  2: '˧˥', // 35
  3: '˨˩˦', // 214
  4: '˥˩', // 51
  5: '', // il neutro dipende dal tono precedente: vedi sandhi.ts
};

/** IPA di una sillaba isolata (forma di citazione), es. `/ʈʂʅ˥/`. */
export function citationIpa(p: { initial: Initial; final: Final; tone: ToneNumber }): string {
  return `/${syllableIpa(p.initial, p.final)}${CITATION_TONE_LETTERS[p.tone]}/`;
}
