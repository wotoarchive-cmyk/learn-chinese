/** Utilità Pinyin: toni, normalizzazione e divisione in sillabe. Nessuna dipendenza. */

export type Tone = 1 | 2 | 3 | 4 | 5;

export interface Syllable {
  text: string;
  tone: Tone;
}

// Segni combinanti Unicode dopo NFD: macron, acuto, caron, grave.
const TONE_MARKS: Record<string, Tone> = {
  '\u0304': 1,
  '\u0301': 2,
  '\u030C': 3,
  '\u0300': 4,
};

const TONE_MARK_PATTERN = /[\u0304\u0301\u030C\u0300]/g;
const SEPARATOR = /[\s'’\-·.,，。！？!?]/;

export function toneOf(syllable: string): Tone {
  for (const char of syllable.normalize('NFD')) {
    const tone = TONE_MARKS[char];
    if (tone) return tone;
  }
  return 5;
}

/** Toglie solo il segno di tono: `ǚ` diventa `ü`, non `u`. */
export function stripTone(text: string): string {
  return text.normalize('NFD').replace(TONE_MARK_PATTERN, '').normalize('NFC');
}

/** Minuscolo, senza spazi né punteggiatura, con i toni conservati. */
export function compactPinyin(text: string): string {
  return Array.from(text.toLowerCase().normalize('NFC'))
    .filter((char) => !SEPARATOR.test(char))
    .join('');
}

/** `Lü4 se4` o `lu:4se4` diventano `lv4se4`; il tono neutro `0` diventa `5`. */
export function compactNumeric(text: string): string {
  return stripTone(text.toLowerCase())
    .replace(/u:|ü/g, 'v')
    .replace(/0/g, '5')
    .replace(/[^a-z1-5]/g, '');
}

/**
 * Divide il Pinyin con diacritici in sillabe, usando la forma numerica per
 * sapere dove finisce ogni sillaba. Restituisce `null` se le due forme non
 * combaciano: in quel caso il chiamante mostra la stringa così com'è.
 */
export function splitSyllables(pinyin: string, numeric: string): Syllable[] | null {
  const parts = numeric.toLowerCase().replace(/u:/g, 'ü').match(/[a-zü]+[0-5]?/g);
  if (!parts) return null;

  const chars = Array.from(pinyin.normalize('NFC'));
  const syllables: Syllable[] = [];
  let cursor = 0;

  for (const part of parts) {
    const length = part.replace(/[0-5]$/, '').length;
    let text = '';
    let letters = 0;
    while (cursor < chars.length && letters < length) {
      const char = chars[cursor] ?? '';
      cursor += 1;
      if (SEPARATOR.test(char)) {
        if (letters > 0) return null;
        continue;
      }
      text += char;
      letters += 1;
    }
    if (letters !== length) return null;
    syllables.push({ text, tone: toneOf(text) });
  }

  return chars.slice(cursor).every((char) => SEPARATOR.test(char)) ? syllables : null;
}
