import { describe, expect, it } from 'vitest';
import {
  addToneMark,
  citationIpa,
  parseNumericSyllable,
  segmentMarkedWord,
  spellSyllable,
} from './pinyin';
import { applySandhi, sandhiFromString, tokenize, ttsText } from './sandhi';

const surface = (s: string) => sandhiFromString(s).pinyinSurface;

describe('pinyin: ortografia', () => {
  it.each([
    ['', 'iou', 'you'], ['', 'uei', 'wei'], ['', 'ü', 'yu'], ['', 'üan', 'yuan'],
    ['j', 'ü', 'ju'], ['x', 'üe', 'xue'], ['q', 'ün', 'qun'], ['n', 'ü', 'nü'],
    ['l', 'iou', 'liu'], ['d', 'uei', 'dui'], ['ch', 'uen', 'chun'], ['', 'ueng', 'weng'],
  ] as const)('spell(%s, %s) = %s', (i, f, expected) => {
    expect(spellSyllable(i, f)).toBe(expected);
  });

  it.each([
    ['hao', 3, 'hǎo'], ['liu', 2, 'liú'], ['dui', 4, 'duì'], ['lü', 4, 'lǜ'],
    ['gou', 3, 'gǒu'], ['xue', 2, 'xué'], ['er', 4, 'èr'], ['ma', 5, 'ma'],
  ] as const)('addToneMark(%s, %i) = %s', (s, t, expected) => {
    expect(addToneMark(s, t)).toBe(expected);
  });

  it('analizza il numerico e rifiuta sillabe inesistenti', () => {
    expect(parseNumericSyllable('lv4')).toMatchObject({ initial: 'l', final: 'ü', tone: 4 });
    expect(parseNumericSyllable('jun1')).toMatchObject({ initial: 'j', final: 'ün' });
    expect(parseNumericSyllable('zhi1')).toMatchObject({ initial: 'zh', final: 'i' });
    expect(parseNumericSyllable('ma0')).toMatchObject({ tone: 5 });
    expect(parseNumericSyllable('ji4')).not.toBeNull();
    expect(parseNumericSyllable('zhü1')).toBeNull();
    expect(parseNumericSyllable('gi1')).toBeNull();
    expect(parseNumericSyllable('jiou1')).toBeNull(); // grafia non canonica
  });

  it('segmenta il pinyin con diacritici', () => {
    expect(segmentMarkedWord('zhǎnlǎnguǎn')?.map((s) => s.spelled)).toEqual(['zhan', 'lan', 'guan']);
    expect(segmentMarkedWord("xī'ān")?.map((s) => [s.spelled, s.tone])).toEqual([['xi', 1], ['an', 1]]);
    expect(segmentMarkedWord('xiān')?.map((s) => s.spelled)).toEqual(['xian']);
    expect(segmentMarkedWord('nǚ')?.[0]).toMatchObject({ final: 'ü', tone: 3 });
  });
});

describe('pinyin: IPA', () => {
  it.each([
    ['zhi1', '/ʈʂʅ˥/'], ['chi1', '/ʈʂʰʅ˥/'], ['shi4', '/ʂʅ˥˩/'], ['ri4', '/ɻʅ˥˩/'],
    ['zi4', '/tsɿ˥˩/'], ['ci2', '/tsʰɿ˧˥/'], ['si1', '/sɿ˥/'],
    ['ji1', '/tɕi˥/'], ['qi1', '/tɕʰi˥/'], ['xi1', '/ɕi˥/'],
    ['bo1', '/pwo˥/'], ['xue2', '/ɕɥɛ˧˥/'], ['lv4', '/ly˥˩/'], ['jiu3', '/tɕjou̯˨˩˦/'],
  ])('%s → %s', (num, ipa) => {
    const p = parseNumericSyllable(num);
    expect(p).not.toBeNull();
    if (p) expect(citationIpa(p)).toBe(ipa);
  });
});

describe('sandhi: 3° tono', () => {
  it('3+3 → 2+3', () => {
    expect(surface('ni3hao3')).toBe('níhǎo');
  });
  it('catena interna alla parola: tutti 2 tranne l’ultimo', () => {
    expect(surface('zhan3lan3guan3')).toBe('zhánlánguǎn');
  });
  it('struttura [[AB]C]', () => {
    expect(surface('zhan3lan3 guan3')).toBe('zhánlán guǎn');
  });
  it('struttura [A[BC]]: A resta mezzo 3° tono', () => {
    const r = sandhiFromString('xiao3 yu3san3');
    expect(r.pinyinSurface).toBe('xiǎo yúsǎn');
    expect(r.syllables[0]?.realization).toBe('half-third');
    expect(r.syllables[0]?.toneLetters).toBe('˨˩');
  });
  it('mezzo 3° davanti a non-3°, 3° pieno in finale', () => {
    const r = sandhiFromString('hao3chi1 hao3');
    expect(r.syllables.map((s) => s.realization)).toEqual(['half-third', 'citation', 'citation']);
    expect(r.syllables[2]?.toneLetters).toBe('˨˩˦');
  });
  it('sillaba bloccata non subisce sandhi', () => {
    expect(surface('ni3* hao3')).toBe('nǐ hǎo');
  });
});

describe('sandhi: 一 yī', () => {
  it.each([
    ['yi1ge4', 'yígè'],
    ['yi1 tian1', 'yì tiān'],
    ['yi1qi3', 'yìqǐ'],
    ['yi1zhi2', 'yìzhí'],
    ['di4yi1', 'dìyī'],
    ['shi2yi1', 'shíyī'],
    ['kan4yi1kan4', 'kànyikàn'],
    ['yi1', 'yī'],
  ])('%s → %s', (input, expected) => {
    expect(surface(input)).toBe(expected);
  });
  it('ordinale con carattere: 第一课', () => {
    const { tokens } = tokenize('第di4一yi1课ke4');
    expect(applySandhi(tokens).pinyinSurface).toBe('dìyīkè');
  });
  it('con carattere diverso da 一 nessuna regola', () => {
    const { tokens } = tokenize('衣yi1服fu5');
    expect(applySandhi(tokens).pinyinSurface).toBe('yīfu');
  });
});

describe('sandhi: 不 bù', () => {
  it.each([
    ['bu4shi4', 'búshì'],
    ['bu4 qu4', 'bú qù'],
    ['bu4hao3', 'bùhǎo'],
    ['bu4chi1', 'bùchī'],
    ['shi4bu4shi4', 'shìbushì'],
    ['hao3bu4hao3', 'hǎobuhǎo'],
  ])('%s → %s', (input, expected) => {
    expect(surface(input)).toBe(expected);
  });
});

describe('sandhi: interazioni e IPA', () => {
  it('不 + 3°+3°: bù xiáng zǒu', () => {
    expect(surface('bu4 xiang3 zou3')).toBe('bù xiáng zǒu');
  });
  it('IPA di superficie con tono neutro contestuale', () => {
    const r = sandhiFromString('shi4bu4shi4');
    expect(r.ipaSurface).toBe('/ʂʅ˥˩.pu˩.ʂʅ˥˩/');
  });
  it('4°+4° compresso ˥˧', () => {
    const r = sandhiFromString('bao4jia4');
    expect(r.ipaSurface).toBe('/pɑu̯˥˧.tɕja˥˩/');
  });
  it('TTS: caratteri se disponibili, con pause per la versione sillabata', () => {
    const { tokens } = tokenize('你ni3好hao3');
    const r = applySandhi(tokens);
    expect(ttsText(r)).toBe('你好');
    expect(ttsText(r, true)).toBe('你，好');
  });
  it('segnala errori di input', () => {
    expect(tokenize('xyz3').errors.length).toBeGreaterThan(0);
  });
});
