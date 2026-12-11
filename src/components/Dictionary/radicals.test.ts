import { describe, expect, it } from 'vitest';
import { lexicon } from '../../data/lexicon';
import type { LexicalItem } from '../../types/curriculum';
import { QUICK_RADICALS, hasRadical, listRadicals, matchRadicals, radicalKey } from './radicals';
import { buildIndex, searchEntries } from './search';

const index = buildIndex(lexicon);
const families = listRadicals(lexicon);
const words = (items: LexicalItem[]) => items.map((item) => item.simplified);
const withForms = (...forms: string[]) =>
  words(lexicon.filter((item) => item.breakdown.some((part) => forms.includes(part.radical))));
const keys = (query: string) => matchRadicals(families, query).map((family) => family.key);

describe('radicalKey', () => {
  it.each([
    ['金', '钅'],
    ['釒', '钅'],
    ['食', '饣'],
    ['貝', '贝'],
    ['人', '亻'],
    ['灬', '火'],
    ['水', '氵'],
    ['手', '扌'],
    ['⼝', '口'], // ⼝ dal blocco "Kangxi Radicals", come nelle tabelle copiate
    ['⻉', '贝'], // ⻉ dal blocco "CJK Radicals Supplement"
    ['口', '口'],
  ])('riconduce %s alla famiglia %s', (glyph, key) => {
    expect(radicalKey(glyph)).toBe(key);
  });
});

describe('listRadicals', () => {
  it('riunisce le varianti in una sola famiglia, con le forme presenti nel lessico', () => {
    const metal = families.find((family) => family.key === '钅');
    expect(metal?.forms).toEqual(['钅', '金']);
    expect(metal?.meaning).toBe('metallo');
    expect(metal?.count).toBe(withForms('钅', '金').length);
    expect(families.some((family) => family.key === '金')).toBe(false);
  });

  it('copre ogni radicale del lessico', () => {
    const known = new Set(families.map((family) => family.key));
    const missing = lexicon.flatMap((item) =>
      item.breakdown.filter((part) => !known.has(radicalKey(part.radical))),
    );
    expect(missing).toEqual([]);
  });

  it('ordina dalla famiglia più frequente', () => {
    const counts = families.map((family) => family.count);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
  });

  it('ha tutti i radicali della riga rapida', () => {
    const known = new Set(families.map((family) => family.key));
    expect(QUICK_RADICALS.filter((key) => !known.has(key))).toEqual([]);
  });
});

describe('ricerca per radicale', () => {
  it.each(['钅', '饣', '贝', '口', '火'])('%s trova tutte le parole della famiglia', (glyph) => {
    const found = searchEntries(index, glyph);
    const expected = lexicon.filter((item) => hasRadical(item, radicalKey(glyph)));
    expect(expected.length).toBeGreaterThan(0);
    expect(words(found)).toEqual(expect.arrayContaining(words(expected)));
  });

  it('钅 trova anche le parole con la forma intera 金', () => {
    expect(words(searchEntries(index, '钅')).sort()).toEqual(withForms('钅', '金').sort());
  });

  it('mette le parole che contengono il carattere prima di quelle che ne hanno solo il radicale', () => {
    const found = words(searchEntries(index, '口'));
    const containing = found.map((word) => word.includes('口'));
    expect(containing).toContain(true);
    expect(containing).toContain(false);
    expect(containing).toEqual([...containing].sort((a, b) => Number(b) - Number(a)));
  });

  it('non applica il radicale alle query di più caratteri', () => {
    expect(words(searchEntries(index, '口口'))).toEqual([]);
  });
});

describe('matchRadicals', () => {
  it('riconosce il carattere, anche in una variante', () => {
    expect(keys('钅')).toEqual(['钅']);
    expect(keys(' 金 ')).toEqual(['钅']);
  });

  it('riconosce il significato italiano a parola intera', () => {
    expect(keys('metallo')).toEqual(['钅']);
    expect(keys('Fuoco')).toEqual(['火']);
    expect(keys('metal')).toEqual([]);
  });

  it('ignora query vuote, troppo corte o fuori dal lessico', () => {
    expect(keys('')).toEqual([]);
    expect(keys('in')).toEqual([]);
    expect(keys('龘')).toEqual([]);
    expect(keys('baojia')).toEqual([]);
  });
});
