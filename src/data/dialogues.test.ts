import { describe, expect, it } from 'vitest';
import { dialogues } from './dialogues';
import { lexicon } from './lexicon';

const lexiconIds = new Set(lexicon.map((item) => item.id));
const used = dialogues.flatMap((d) => [...d.lexicalItemIds, ...d.lines.flatMap((l) => l.lexicalItemIds)]);

describe('mini-dialoghi di Shenzhen', () => {
  it('ha identificativi univoci per scenari e battute', () => {
    const ids = dialogues.flatMap((d) => [d.id, ...d.lines.map((l) => l.id)]);
    expect(ids.length).toBe(new Set(ids).size);
  });

  it('rimanda solo a voci che esistono nel lessico', () => {
    expect(used.filter((id) => !lexiconIds.has(id))).toEqual([]);
  });

  it('mette in pratica tutte le voci del lessico', () => {
    const covered = new Set(used);
    expect([...lexiconIds].filter((id) => !covered.has(id))).toEqual([]);
  });

  it('dà a ogni battuta cinese, pinyin, IPA e traduzione', () => {
    const incomplete = dialogues
      .flatMap((d) => d.lines)
      .filter((l) => ![l.simplified, l.pinyin, l.ipaStrict, l.translationIt].every((t) => t.trim()));
    expect(incomplete.map((l) => l.id)).toEqual([]);
  });
});
