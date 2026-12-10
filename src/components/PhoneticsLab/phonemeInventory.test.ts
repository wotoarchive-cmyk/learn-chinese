import { describe, expect, it } from 'vitest';
import { phonemes } from '../../data/phonemes';
import { FINALS, INITIALS, INITIAL_IPA } from '../../utils/pinyin';
import { aspirationContrast, finalPhoneme, initialPhoneme, phonemeById } from './phonemeInventory';

/** Il laboratorio deve leggere gli stessi fonemi (e id) usati dalle schede SRS. */
describe('PhoneticsLab ↔ data/phonemes', () => {
  it.each(INITIALS)('iniziale "%s" ha un fonema nel modulo dati', (initial) => {
    expect(initialPhoneme(initial)).toBeDefined();
  });

  it.each(FINALS)('finale "%s" ha un fonema nel modulo dati', (final) => {
    expect(finalPhoneme(final)).toBeDefined();
  });

  it('risolve le vocali apicali dal contesto', () => {
    expect(finalPhoneme('i', 's')?.id).toBe('fin-apical-dental');
    expect(finalPhoneme('i', 'sh')?.id).toBe('fin-apical-retroflex');
    expect(finalPhoneme('i', 'x')?.id).toBe('fin-i');
  });

  it.each(['ini-b', 'ini-d', 'ini-g', 'ini-z', 'ini-zh', 'ini-j'])(
    '%s ha un contrasto di sola aspirazione',
    (id) => {
      const p = phonemeById(id);
      expect(p?.category).toBe('initial');
      if (p?.category !== 'initial') return;
      expect(aspirationContrast(p)).toBeDefined();
    },
  );

  it('ogni contrastWithId punta a un fonema esistente', () => {
    const ids = new Set(phonemes.map((p) => p.id));
    for (const p of phonemes) {
      for (const c of p.minimalPairContrast) expect(ids, `${p.id} → ${c.contrastWithId}`).toContain(c.contrastWithId);
    }
  });

  it("l'IPA delle iniziali di utils/pinyin coincide con i dati", () => {
    for (const initial of INITIALS) {
      if (initial === '') continue;
      expect(initialPhoneme(initial)?.ipaStrict).toBe(`/${INITIAL_IPA[initial]}/`);
    }
  });
});
