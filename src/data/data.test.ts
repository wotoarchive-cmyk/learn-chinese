import { describe, expect, it } from 'vitest';
import { splitSyllables } from '../components/Dictionary/pinyin';
import { lessonDrills, lessons } from './lessons';
import { lexicon } from './lexicon';
import { finalPhonemes, initialPhonemes, phonemes } from './phonemes';

describe('src/data/phonemes.ts', () => {
  it('contains the complete inventory of Mandarin initials and finals with unique IDs and strict IPA', () => {
    expect(initialPhonemes.length).toBe(22);
    expect(finalPhonemes.length).toBeGreaterThanOrEqual(38);
    expect(phonemes.length).toBe(initialPhonemes.length + finalPhonemes.length);

    const ids = new Set(phonemes.map((p) => p.id));
    expect(ids.size).toBe(phonemes.length);

    for (const p of phonemes) {
      expect(p.ipaStrict).toMatch(/^\/.+\/$/);
      expect(p.tonguePositionIt.trim().length).toBeGreaterThan(20);
      for (const contrast of p.minimalPairContrast) {
        expect(ids.has(contrast.contrastWithId)).toBe(true);
        expect(contrast.pair[0].ipa).toMatch(/^\/.+\/$/);
        expect(contrast.pair[1].ipa).toMatch(/^\/.+\/$/);
      }
    }
  });
});

describe('src/data/lexicon.ts', () => {
  it('provides 60 rigorous entries across all four Shenzhen domains', () => {
    expect(lexicon.length).toBeGreaterThanOrEqual(60);

    const ids = new Set(lexicon.map((item) => item.id));
    expect(ids.size).toBe(lexicon.length);

    const byDomain = {
      core: lexicon.filter((i) => i.domain === 'core').length,
      food: lexicon.filter((i) => i.domain === 'food').length,
      business: lexicon.filter((i) => i.domain === 'business').length,
      tech: lexicon.filter((i) => i.domain === 'tech').length,
    };
    expect(byDomain.core).toBeGreaterThanOrEqual(12);
    expect(byDomain.food).toBeGreaterThanOrEqual(12);
    expect(byDomain.business).toBeGreaterThanOrEqual(12);
    expect(byDomain.tech).toBeGreaterThanOrEqual(12);
  });

  it('has coherent character breakdowns, strokes, radicals, Pinyin diacritics, Pinyin numeric, and strict IPA', () => {
    const radicalLabels = new Map<string, string>();

    for (const item of lexicon) {
      const chars = Array.from(item.simplified);
      expect(item.breakdown.length).toBe(chars.length);

      // Verifica allineamento sillabico con il parser Pinyin del Dizionario
      const syllables = splitSyllables(item.pinyin, item.pinyinNumeric);
      expect(syllables, `Syllable mismatch on ${item.id}: ${item.pinyin} vs ${item.pinyinNumeric}`).not.toBeNull();
      expect(syllables?.length).toBe(item.tonePattern.length);

      // Verifica coerenza numeri tonali tra pinyinNumeric e tonePattern
      const numericTones = Array.from(item.pinyinNumeric.matchAll(/[1-5]/g)).map((m) => Number(m[0]));
      expect(numericTones, `Tone pattern mismatch on ${item.id}`).toEqual(item.tonePattern);

      expect(item.ipaStrict).toMatch(/^\/.+\/$/);
      expect(item.examples.length).toBeGreaterThanOrEqual(2);

      item.breakdown.forEach((part, idx) => {
        expect(part.char).toBe(chars[idx]);
        expect(part.ipa).toMatch(/^\/.+\/$/);
        expect(part.radical.trim().length).toBeGreaterThan(0);
        expect(part.radicalMeaningIt.trim().length).toBeGreaterThan(0);
        expect(part.strokeCount).toBeGreaterThanOrEqual(1);
        expect(part.semanticNoteIt.trim().length).toBeGreaterThan(10);

        const existingLabel = radicalLabels.get(part.radical);
        if (existingLabel) {
          expect(
            part.radicalMeaningIt,
            `Inconsistent radical label for ${part.radical} in ${item.id}`,
          ).toBe(existingLabel);
        } else {
          radicalLabels.set(part.radical, part.radicalMeaningIt);
        }
      });
    }
  });
});

describe('src/data/lessons.ts', () => {
  it('links progressive units and structured drills solely to valid phoneme and lexical IDs', () => {
    expect(lessons.length).toBeGreaterThanOrEqual(6);
    expect(lessonDrills.length).toBeGreaterThanOrEqual(20);

    const phonemeIds = new Set(phonemes.map((p) => p.id));
    const lexiconIds = new Set(lexicon.map((l) => l.id));

    for (const unit of lessons) {
      expect(unit.dialogue.turns.length).toBeGreaterThanOrEqual(3);
      for (const pid of unit.phonemeIds) {
        expect(phonemeIds.has(pid), `Missing phoneme ${pid} in ${unit.id}`).toBe(true);
      }
      for (const lid of unit.lexicalItemIds) {
        expect(lexiconIds.has(lid), `Missing lexical item ${lid} in ${unit.id}`).toBe(true);
      }
    }

    for (const drill of lessonDrills) {
      if (drill.kind === 'phoneme-discrimination') {
        expect(phonemeIds.has(drill.targetPhonemeId)).toBe(true);
        for (const distId of drill.distractorPhonemeIds) {
          expect(phonemeIds.has(distId)).toBe(true);
        }
        if (drill.stimulus.lexicalItemId) {
          expect(lexiconIds.has(drill.stimulus.lexicalItemId)).toBe(true);
        }
      } else if (drill.kind === 'tone-discrimination') {
        expect(drill.correctIndex).toBeGreaterThanOrEqual(0);
        expect(drill.correctIndex).toBeLessThan(drill.options.length);
        if (drill.stimulus.lexicalItemId) {
          expect(lexiconIds.has(drill.stimulus.lexicalItemId)).toBe(true);
        }
      } else if (drill.kind === 'radical-decomposition') {
        if (drill.lexicalItemId) {
          expect(lexiconIds.has(drill.lexicalItemId)).toBe(true);
        }
      } else if (drill.kind === 'pattern-block') {
        for (const block of drill.blocks) {
          if (block.type === 'slot') {
            for (const lid of block.acceptedLexicalItemIds) {
              expect(lexiconIds.has(lid), `Missing slot item ${lid} in ${drill.id}`).toBe(true);
            }
          }
        }
        for (const filling of drill.referenceFillings) {
          for (const lid of Object.values(filling)) {
            expect(lexiconIds.has(lid), `Missing reference filling ${lid} in ${drill.id}`).toBe(true);
          }
        }
      }
    }
  });
});
