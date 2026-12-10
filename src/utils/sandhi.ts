/**
 * Motore di Tone Sandhi del mandarino standard.
 *
 * Pipeline (ordine delle regole):
 *   1. 一 yī  → yí (davanti a 4° tono) / yì (davanti a 1°-2°-3°) / yi neutro (A一A)
 *              / yī invariato (fine enunciato, ordinale dopo 第, sillaba bloccata).
 *   2. 不 bù  → bú (davanti a 4° tono) / bu neutro (A不A).
 *   3. 3°+3° → 2°+3°: prima all'interno di ogni parola prosodica (sequenze di 3° tono:
 *              tutti 2° tranne l'ultimo), poi ai confini tra parole, da destra a sinistra
 *              sui toni di superficie (modello ciclico: [小[雨伞]] → xiǎo yúsǎn,
 *              [[展览]馆] → zhǎnlǎn → zhánlánguǎn).
 *   4. Realizzazione fonetica: mezzo 3° tono ˨˩ davanti a non-3°, 4°+4° → ˥˧+˥˩,
 *              altezza del tono neutro in funzione del tono precedente (Chao).
 *
 * Le regole di 一/不 guardano al tono LESSICALE della sillaba seguente
 * (es. 一个 yí ge: 个 è lessicalmente gè, quindi va scritto `ge4`).
 */
import type { ToneNumber } from '../types/curriculum';
import {
  CITATION_TONE_LETTERS,
  type Final,
  type Initial,
  normalizeUmlaut,
  parseNumericSyllable,
  segmentMarkedWord,
  syllableIpa,
  toMarked,
  toNumeric,
} from './pinyin';

/* ------------------------------------------------------------------ */
/* Tipi                                                                */
/* ------------------------------------------------------------------ */

/** Sillaba in ingresso al motore di sandhi. */
export interface SyllableToken {
  initial: Initial;
  final: Final;
  /** Ortografia standard senza tono. */
  spelled: string;
  /** Tono lessicale (sottostante). */
  tone: ToneNumber;
  /** Carattere associato (facoltativo): abilita il riconoscimento certo di 一/不 e il TTS sui caratteri. */
  hanzi?: string;
  /** Indice della parola prosodica a cui appartiene la sillaba (0-based, contiguo). */
  wordIndex: number;
  /** Se `true`, la sillaba è esclusa da ogni regola (es. 一 numerale in 一百一十). */
  locked?: boolean;
}

export type SandhiRuleId =
  | 'third-tone'
  | 'yi-before-fourth'
  | 'yi-before-other'
  | 'yi-reduplication'
  | 'yi-citation'
  | 'bu-before-fourth'
  | 'bu-a-not-a';

/** Realizzazione fonetica del tono di superficie. */
export type ToneRealization =
  | 'citation' // contorno pieno
  | 'half-third' // 3° tono troncato ˨˩
  | 'falling-53' // 4° tono davanti a 4°: ˥˧
  | 'neutral'; // tono neutro, altezza contestuale

export interface SandhiSyllable {
  token: SyllableToken;
  underlyingTone: ToneNumber;
  surfaceTone: ToneNumber;
  realization: ToneRealization;
  /** Regole fonologiche applicate a questa sillaba. */
  rules: SandhiRuleId[];
  /** Lettere tonali di Chao effettivamente realizzate. */
  toneLetters: string;
  pinyinUnderlying: string;
  pinyinSurface: string;
  numericUnderlying: string;
  numericSurface: string;
  /** IPA della forma di citazione (sillaba isolata). */
  ipaCitation: string;
  /** IPA di superficie (dopo sandhi e realizzazione), senza slash. */
  ipaSurface: string;
}

export interface SandhiResult {
  syllables: SandhiSyllable[];
  /** Pinyin di superficie, parole separate da spazio. */
  pinyinSurface: string;
  /** Pinyin lessicale (senza sandhi), parole separate da spazio. */
  pinyinUnderlying: string;
  /** IPA di superficie tra slash. */
  ipaSurface: string;
  /** IPA "ingenuo" (concatenazione delle forme di citazione) tra slash. */
  ipaUnderlying: string;
  /** Regole applicate almeno una volta. */
  appliedRules: SandhiRuleId[];
}

export interface SandhiOptions {
  /**
   * Se `true` (default), le sillabe `yi1` e `bu4` SENZA carattere associato
   * sono trattate come 一 e 不. Con carattere associato fa fede il carattere.
   */
  inferYiBuFromPinyin?: boolean;
  /** Se `true` (default), applica la realizzazione ˥˧ al 4° tono davanti a 4°. */
  fourthToneCompression?: boolean;
}

/* ------------------------------------------------------------------ */
/* Descrizioni per l'interfaccia                                       */
/* ------------------------------------------------------------------ */

export const SANDHI_RULE_INFO: Record<SandhiRuleId, { labelIt: string; descriptionIt: string }> = {
  'third-tone': {
    labelIt: '3° + 3° → 2° + 3°',
    descriptionIt:
      'Un 3° tono seguito da un altro 3° tono si realizza come 2° tono. In catene di 3° toni l’esito dipende dalla struttura prosodica (parole separate da spazi).',
  },
  'yi-before-fourth': {
    labelIt: '一 + 4° → yí',
    descriptionIt: '一 diventa 2° tono davanti a un 4° tono (anche se quest’ultimo è neutralizzato, es. 一个 yí ge).',
  },
  'yi-before-other': {
    labelIt: '一 + 1°/2°/3° → yì',
    descriptionIt: '一 diventa 4° tono davanti a 1°, 2° e 3° tono.',
  },
  'yi-reduplication': {
    labelIt: 'A 一 A → yi neutro',
    descriptionIt: 'Tra due verbi reduplicati (看一看) 一 perde il tono.',
  },
  'yi-citation': {
    labelIt: '一 invariato (yī)',
    descriptionIt: 'In isolamento, a fine enunciato, come ordinale (第一) o in cifre, 一 mantiene il 1° tono.',
  },
  'bu-before-fourth': {
    labelIt: '不 + 4° → bú',
    descriptionIt: '不 diventa 2° tono davanti a un 4° tono (不是 bú shì).',
  },
  'bu-a-not-a': {
    labelIt: 'A 不 A → bu neutro',
    descriptionIt: 'Nelle domande A-non-A (是不是, 好不好) 不 è atono.',
  },
};

/* ------------------------------------------------------------------ */
/* Tokenizzazione                                                      */
/* ------------------------------------------------------------------ */

export interface TokenizeResult {
  tokens: SyllableToken[];
  errors: string[];
}

const HANZI = '\\u3400-\\u9fff';
const NUMERIC_SYLLABLE_RE = new RegExp(`([${HANZI}])?([a-zü:]+)([0-5])?(\\*)?`, 'gy');

/**
 * Converte una stringa di input in sillabe.
 *
 * Sintassi:
 * - gli spazi separano le parole prosodiche (`xiao3 yu3san3` ≠ `xiao3yu3 san3`);
 * - pinyin numerico (`ni3hao3`, `lv4`) oppure con diacritici (`nǐhǎo`, `xī'ān`);
 * - un carattere può precedere la sillaba numerica: `你ni3好hao3`;
 * - `*` dopo la sillaba la blocca (nessun sandhi): `yi1*`.
 */
export function tokenize(input: string): TokenizeResult {
  const tokens: SyllableToken[] = [];
  const errors: string[] = [];
  const words = input.trim().split(/\s+/).filter(Boolean);
  let wordIndex = 0;

  for (const rawWord of words) {
    const word = rawWord.normalize('NFC');
    const before = tokens.length;
    if (/[0-5]/.test(word) || new RegExp(`[${HANZI}]`).test(word)) {
      const lower = normalizeUmlaut(word.replace(/['’-]/g, ''));
      NUMERIC_SYLLABLE_RE.lastIndex = 0;
      let consumed = 0;
      let m: RegExpExecArray | null;
      while (consumed < lower.length && (m = NUMERIC_SYLLABLE_RE.exec(lower)) !== null) {
        const [whole, hanzi, letters = '', digit, lock] = m;
        consumed += whole.length;
        const parsed = parseNumericSyllable(letters + (digit ?? ''));
        if (!parsed) {
          errors.push(`Sillaba non valida: "${letters}${digit ?? ''}" in "${rawWord}"`);
          continue;
        }
        tokens.push({
          initial: parsed.initial,
          final: parsed.final,
          spelled: parsed.spelled,
          tone: parsed.tone,
          wordIndex,
          ...(hanzi ? { hanzi } : {}),
          ...(lock ? { locked: true } : {}),
        });
      }
      if (consumed < lower.length) errors.push(`Impossibile analizzare "${rawWord}"`);
    } else {
      const locked = word.endsWith('*');
      const seg = segmentMarkedWord(locked ? word.slice(0, -1) : word);
      if (!seg) {
        errors.push(`Impossibile segmentare "${rawWord}"`);
      } else {
        for (const s of seg) {
          tokens.push({
            initial: s.initial,
            final: s.final,
            spelled: s.spelled,
            tone: s.tone,
            wordIndex,
            ...(locked ? { locked: true } : {}),
          });
        }
      }
    }
    if (tokens.length > before) wordIndex++;
  }
  return { tokens, errors };
}

/* ------------------------------------------------------------------ */
/* Regole                                                              */
/* ------------------------------------------------------------------ */

function isYi(t: SyllableToken, infer: boolean): boolean {
  if (t.hanzi !== undefined) return t.hanzi === '一';
  return infer && t.spelled === 'yi' && t.tone === 1;
}

function isBu(t: SyllableToken, infer: boolean): boolean {
  if (t.hanzi !== undefined) return t.hanzi === '不';
  return infer && t.spelled === 'bu' && t.tone === 4;
}

const sameSyllable = (a: SyllableToken | undefined, b: SyllableToken | undefined): boolean =>
  a !== undefined && b !== undefined && a.spelled === b.spelled && a.tone === b.tone &&
  (a.hanzi === undefined || b.hanzi === undefined || a.hanzi === b.hanzi);

/** Altezza del tono neutro in funzione del tono di superficie precedente (Chao). */
const NEUTRAL_AFTER: Record<ToneNumber, string> = {
  1: '˨', // 2
  2: '˧', // 3
  3: '˦', // 4
  4: '˩', // 1
  5: '˨',
};

/**
 * Applica tutte le regole di sandhi a una sequenza di sillabe.
 * Funzione pura: non modifica `tokens`.
 */
export function applySandhi(tokens: readonly SyllableToken[], options: SandhiOptions = {}): SandhiResult {
  const infer = options.inferYiBuFromPinyin ?? true;
  const compress4 = options.fourthToneCompression ?? true;
  const n = tokens.length;
  const surface: ToneNumber[] = tokens.map((t) => t.tone);
  const rules: SandhiRuleId[][] = tokens.map(() => []);

  // 1-2. 一 e 不 (guardano il tono lessicale delle sillabe adiacenti)
  for (let i = 0; i < n; i++) {
    const t = tokens[i];
    if (!t || t.locked) continue;
    const prev = tokens[i - 1];
    const next = tokens[i + 1];

    if (isYi(t, infer)) {
      if (prev && prev.spelled === 'di' && prev.tone === 4 && (prev.hanzi === undefined || prev.hanzi === '第')) {
        rules[i]?.push('yi-citation');
      } else if (sameSyllable(prev, next)) {
        surface[i] = 5;
        rules[i]?.push('yi-reduplication');
      } else if (!next) {
        rules[i]?.push('yi-citation');
      } else if (next.tone === 4) {
        surface[i] = 2;
        rules[i]?.push('yi-before-fourth');
      } else if (next.tone === 1 || next.tone === 2 || next.tone === 3) {
        surface[i] = 4;
        rules[i]?.push('yi-before-other');
      }
    } else if (isBu(t, infer)) {
      if (sameSyllable(prev, next)) {
        surface[i] = 5;
        rules[i]?.push('bu-a-not-a');
      } else if (next && next.tone === 4) {
        surface[i] = 2;
        rules[i]?.push('bu-before-fourth');
      }
    }
  }

  // 3a. 3° tono all'interno della parola prosodica: in una catena di 3°, tutti 2° tranne l'ultimo.
  for (let i = 0; i < n - 1; i++) {
    const a = tokens[i];
    const b = tokens[i + 1];
    if (!a || !b || a.locked || a.wordIndex !== b.wordIndex) continue;
    if (surface[i] === 3 && surface[i + 1] === 3) {
      surface[i] = 2;
      rules[i]?.push('third-tone');
    }
  }

  // 3b. Ai confini di parola, da destra a sinistra, sui toni di superficie.
  for (let i = n - 2; i >= 0; i--) {
    const a = tokens[i];
    const b = tokens[i + 1];
    if (!a || !b || a.locked || a.wordIndex === b.wordIndex) continue;
    if (surface[i] === 3 && surface[i + 1] === 3) {
      surface[i] = 2;
      rules[i]?.push('third-tone');
    }
  }

  // 4. Realizzazione fonetica.
  const syllables: SandhiSyllable[] = tokens.map((t, i) => {
    const s = surface[i] ?? t.tone;
    const nextSurface = surface[i + 1];
    let realization: ToneRealization = 'citation';
    let toneLetters = CITATION_TONE_LETTERS[s];
    if (s === 5) {
      realization = 'neutral';
      toneLetters = i === 0 ? '˧' : NEUTRAL_AFTER[surface[i - 1] ?? 5];
    } else if (s === 3 && nextSurface !== undefined && nextSurface !== 3) {
      realization = 'half-third';
      toneLetters = '˨˩';
    } else if (s === 4 && compress4 && nextSurface === 4) {
      realization = 'falling-53';
      toneLetters = '˥˧';
    }
    const seg = syllableIpa(t.initial, t.final);
    return {
      token: t,
      underlyingTone: t.tone,
      surfaceTone: s,
      realization,
      rules: rules[i] ?? [],
      toneLetters,
      pinyinUnderlying: toMarked({ spelled: t.spelled, tone: t.tone }),
      pinyinSurface: toMarked({ spelled: t.spelled, tone: s }),
      numericUnderlying: toNumeric({ spelled: t.spelled, tone: t.tone }),
      numericSurface: toNumeric({ spelled: t.spelled, tone: s }),
      ipaCitation: seg + CITATION_TONE_LETTERS[t.tone],
      ipaSurface: seg + toneLetters,
    };
  });

  const joinByWord = (pick: (s: SandhiSyllable) => string, sep: string): string => {
    let out = '';
    syllables.forEach((s, i) => {
      const prev = syllables[i - 1];
      if (prev) out += prev.token.wordIndex === s.token.wordIndex ? sep : ' ';
      out += pick(s);
    });
    return out;
  };

  const applied = new Set<SandhiRuleId>(syllables.flatMap((s) => s.rules));
  return {
    syllables,
    pinyinSurface: joinByWord((s) => s.pinyinSurface, ''),
    pinyinUnderlying: joinByWord((s) => s.pinyinUnderlying, ''),
    ipaSurface: `/${joinByWord((s) => s.ipaSurface, '.')}/`,
    ipaUnderlying: `/${joinByWord((s) => s.ipaCitation, '.')}/`,
    appliedRules: [...applied],
  };
}

/** Comodità: tokenizza e applica i sandhi in un solo passaggio. */
export function sandhiFromString(input: string, options?: SandhiOptions): SandhiResult & { errors: string[] } {
  const { tokens, errors } = tokenize(input);
  return { ...applySandhi(tokens, options), errors };
}

/**
 * Testo per il TTS. Se tutte le sillabe hanno un carattere, usa i caratteri
 * (il motore zh-CN applica da sé i sandhi); altrimenti il pinyin di superficie.
 * Con `syllableBySyllable` inserisce pause (，) che impediscono al motore di
 * applicare il sandhi: utile per l'ascolto "prima / dopo".
 */
export function ttsText(result: SandhiResult, syllableBySyllable = false): string {
  const all = result.syllables;
  const hasHanzi = all.length > 0 && all.every((s) => s.token.hanzi !== undefined);
  if (hasHanzi) {
    const chars = all.map((s) => s.token.hanzi ?? '');
    return syllableBySyllable ? chars.join('，') : chars.join('');
  }
  return syllableBySyllable
    ? all.map((s) => s.pinyinUnderlying).join(', ')
    : result.pinyinSurface;
}
