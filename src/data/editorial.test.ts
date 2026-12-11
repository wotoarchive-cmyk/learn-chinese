import { describe, expect, it } from 'vitest';
import { dialogues } from './dialogues';
import { lessonDrills, lessons } from './lessons';
import { lexicon } from './lexicon';
import { phonemes } from './phonemes';

/** Testi esplicativi mostrati a chi studia (non le battute dei dialoghi, che seguono il cinese). */
const TEXTS: [where: string, text: string][] = [
  ...lexicon.flatMap((item): [string, string][] => [
    [`${item.id} nota`, item.usageNoteIt],
    ...item.breakdown.map((c): [string, string] => [`${item.id} ${c.char}`, c.semanticNoteIt]),
  ]),
  ...lessons.flatMap((unit): [string, string][] =>
    [unit.subtitleIt, unit.grammarAndPhoneticsNoteIt, unit.shenzhenFieldTipIt, ...unit.objectivesIt].map(
      (text) => [unit.id, text],
    ),
  ),
  ...lessonDrills.flatMap((d): [string, string][] =>
    [d.instructionsIt, d.explanationIt ?? ''].map((text) => [d.id, text]),
  ),
  ...phonemes.flatMap((p): [string, string][] => [
    [p.id, p.tonguePositionIt],
    ...p.minimalPairContrast.map((c): [string, string] => [p.id, c.noteIt ?? '']),
  ]),
  ...dialogues.flatMap((d): [string, string][] =>
    [d.titleIt, d.summaryIt, d.localPracticeNoteIt, ...d.lines.map((l) => l.contextNoteIt ?? '')].map(
      (text) => [d.id, text],
    ),
  ),
];

/** Sigle di tre o più lettere che restano maiuscole. */
const ACRONYMS = new Set(
  'API AQL BMS BOM BYD CNC DIP DVT ESD EVT EXW FOB HQB IMU IPA IPQC IQC IVA MOQ MSDS PCB PCBA PMIC PVT RMB SEG SMD SMT TTS UART USB'.split(
    ' ',
  ),
);

describe('tono editoriale', () => {
  it('non usa punti esclamativi nel testo italiano (quelli cinesi ！ restano)', () => {
    expect(TEXTS.filter(([, text]) => text.includes('!'))).toEqual([]);
  });

  it('non usa parole in maiuscolo per dare enfasi', () => {
    const shouted = TEXTS.flatMap(([where, text]) =>
      // `[NUMERO] + [CLASSIFICATORE]` è notazione di schema, non enfasi.
      [...text.replace(/\[[^\]]*\]/g, '').matchAll(/(?<!\p{L})\p{Lu}{3,}(?!\p{L})/gu)]
        .filter(([word]) => !ACRONYMS.has(word))
        .map(([word]) => `${where}: ${word}`),
    );
    expect(shouted).toEqual([]);
  });
});

describe('letture standard dei caratteri polifoni', () => {
  const entry = (id: string) => lexicon.find((item) => item.id === id);

  it.each([
    // id, pinyin, pinyinNumeric
    ['food-zha', 'zhá', 'zha2'], // 炸 friggere (zhà = esplodere)
    ['tech-kaimo', 'kāimú', 'kai1mu2'], // 模 stampo (mó = modello)
  ])('%s si legge %s', (id, pinyin, numeric) => {
    expect(entry(id)).toMatchObject({ pinyin, pinyinNumeric: numeric });
  });

  it('nessun esempio o dialogo reintroduce le letture sbagliate', () => {
    const readings = [
      ...lexicon.flatMap((item) => item.examples.map((e) => e.pinyin)),
      ...lessons.flatMap((unit) => unit.dialogue.turns.map((t) => t.pinyin)),
      ...dialogues.flatMap((d) => d.lines.map((l) => l.pinyin)),
    ].join('\n');
    expect(readings).not.toMatch(/kāimó|gōngmó|sīmó|zhà(?:guo| (?:chūnjuǎn|jī))/i);
  });
});
