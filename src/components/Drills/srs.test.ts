import { describe, expect, it } from 'vitest';
import {
  SRS_BACKUP_FORMAT,
  buildDailyQueue,
  buildSrsBackupFilename,
  computeNextSrsCard,
  createInitialCard,
  parseSrsBackup,
  serializeSrsBackup,
  srsCardKey,
  type SrsCard,
  type SrsStoreState,
} from '../../hooks/useSRS';
import type { LexicalItem, Phoneme } from '../../types/curriculum';
import {
  buildMinimalPairQuestions,
  buildPatternMatrixQuestions,
  buildRadicalBuilderQuestions,
} from './drillGenerators';

const SAMPLE_PHONEMES: Phoneme[] = [
  {
    id: 'ini-zh',
    pinyin: 'zh',
    ipaStrict: '/ʈʂ/',
    category: 'initial',
    articulationPlace: 'retroflex',
    articulationManner: 'affricate',
    aspirated: false,
    tonguePositionIt: 'Punta della lingua arretrata verso il palato duro.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-j',
        distinctiveFeatureIt: 'retroflessa (/ʈʂ/) vs alveolo-palatale (/tɕ/)',
        pair: [
          { hanzi: '知', pinyin: 'zhī', ipa: '/ʈʂʅ˥/', glossIt: 'sapere' },
          { hanzi: '机', pinyin: 'jī', ipa: '/tɕi˥/', glossIt: 'macchina' },
        ],
        noteIt: 'Con zh la punta si solleva; con j la punta resta dietro i denti inferiori.',
      },
    ],
  },
  {
    id: 'ini-p',
    pinyin: 'p',
    ipaStrict: '/pʰ/',
    category: 'initial',
    articulationPlace: 'bilabial',
    articulationManner: 'plosive',
    aspirated: true,
    tonguePositionIt: 'Bilabiale sorda fortemente aspirata.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-b',
        distinctiveFeatureIt: 'aspirata vs non aspirata',
        pair: [
          { hanzi: '批', pinyin: 'pī', ipa: '/pʰi˥/', glossIt: 'lotto' },
          { hanzi: '逼', pinyin: 'bī', ipa: '/pi˥/', glossIt: 'forzare' },
        ],
      },
    ],
  },
];

const SAMPLE_LEXICON: LexicalItem[] = [
  {
    id: 'biz-baojia',
    simplified: '报价',
    pinyin: 'bàojià',
    pinyinNumeric: 'bao4jia4',
    ipaStrict: '/pɑu̯˥˩ tɕja˥˩/',
    tonePattern: [4, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'preventivo / quotazione',
    meaningEn: 'quotation',
    breakdown: [
      {
        char: '报',
        pinyin: 'bào',
        ipa: '/pɑu̯˥˩/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 7,
        semanticNoteIt: 'Comunica/consegna un resoconto.',
        phoneticComponent: null,
      },
      {
        char: '价',
        pinyin: 'jià',
        ipa: '/tɕja˥˩/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 6,
        semanticNoteIt: 'Valore attribuito da chi vende.',
        phoneticComponent: '介',
      },
    ],
    usageNoteIt: 'Termine chiave nelle trattative con fornitori a Shenzhen.',
    examples: [],
  },
  {
    id: 'food-fan',
    simplified: '饭',
    pinyin: 'fàn',
    pinyinNumeric: 'fan4',
    ipaStrict: '/fan˥˩/',
    tonePattern: [4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'riso cotto / pasto',
    meaningEn: 'cooked rice / meal',
    breakdown: [
      {
        char: '饭',
        pinyin: 'fàn',
        ipa: '/fan˥˩/',
        radical: '饣',
        radicalMeaningIt: 'cibo',
        strokeCount: 7,
        semanticNoteIt: 'Radicale del cibo 饣 + componente fonetico 反.',
        phoneticComponent: '反',
      },
    ],
    usageNoteIt: 'Usato per pasto o riso al vapore.',
    examples: [],
  },
];

describe('useSRS pure engine', () => {
  it('progredisce gli intervalli SM-2 e la padronanza sulle risposte corrette', () => {
    const t0 = 1_700_000_000_000;
    const c1 = computeNextSrsCard(
      null,
      { itemId: 'biz-baojia', itemKind: 'lexical', domain: 'business', isCorrect: true },
      t0,
    );
    expect(c1.intervalDays).toBe(1);
    expect(c1.repetitions).toBe(1);
    expect(c1.correctStreak).toBe(1);
    expect(c1.mastery).toBe(2);

    const c2 = computeNextSrsCard(
      c1,
      { itemId: 'biz-baojia', itemKind: 'lexical', domain: 'business', isCorrect: true },
      t0 + 86_400_000,
    );
    expect(c2.intervalDays).toBe(3);
    expect(c2.repetitions).toBe(2);

    const c3 = computeNextSrsCard(
      c2,
      { itemId: 'biz-baojia', itemKind: 'lexical', domain: 'business', isCorrect: true, quality: 5 },
      t0 + 4 * 86_400_000,
    );
    expect(c3.intervalDays).toBeGreaterThanOrEqual(7);
    expect(c3.mastery).toBeGreaterThanOrEqual(3);
  });

  it('traccia separatamente errori di tono, carattere, significato e fonema e azzera la sequenza', () => {
    const now = 1_700_000_000_000;
    const initial = createInitialCard('lexical', 'biz-baojia', 'business', now);
    const afterToneErr = computeNextSrsCard(
      initial,
      {
        itemId: 'biz-baojia',
        itemKind: 'lexical',
        domain: 'business',
        isCorrect: false,
        errorKind: 'tone',
      },
      now,
    );
    expect(afterToneErr.errors.tone).toBe(1);
    expect(afterToneErr.errors.character).toBe(0);
    expect(afterToneErr.errors.meaning).toBe(0);
    expect(afterToneErr.lapses).toBe(1);
    expect(afterToneErr.intervalDays).toBe(0);
    expect(afterToneErr.easeFactor).toBeLessThan(initial.easeFactor);

    const afterCharErr = computeNextSrsCard(
      afterToneErr,
      {
        itemId: 'biz-baojia',
        itemKind: 'lexical',
        domain: 'business',
        isCorrect: false,
        errorKind: 'character',
      },
      now + 1000,
    );
    expect(afterCharErr.errors.tone).toBe(1);
    expect(afterCharErr.errors.character).toBe(1);
  });

  it('ordina la coda giornaliera dando priorità a carte scadute e raccomanda il drill mirato agli errori', () => {
    const now = 1_700_000_000_000;
    const overdueLex = computeNextSrsCard(
      null,
      {
        itemId: 'biz-baojia',
        itemKind: 'lexical',
        domain: 'business',
        isCorrect: false,
        errorKind: 'character',
      },
      now - 2 * 86_400_000,
    );

    const cards: Record<string, SrsCard> = {
      [srsCardKey('lexical', 'biz-baojia')]: overdueLex,
    };

    const queue = buildDailyQueue({
      lexicalItems: SAMPLE_LEXICON,
      phonemes: SAMPLE_PHONEMES,
      cards,
      options: { now, maxItems: 10, newLimit: 6 },
    });

    expect(queue.length).toBeGreaterThanOrEqual(3);
    expect(queue[0]?.itemId).toBe('biz-baojia');
    expect(queue[0]?.status).toBe('overdue');
    expect(queue[0]?.recommendedDrill).toBe('radical-builder');
  });
});

describe('drillGenerators', () => {
  it('genera domande di coppie minime con esattamente una risposta corretta e IPA presente', () => {
    const questions = buildMinimalPairQuestions({
      phonemes: SAMPLE_PHONEMES,
      lexicalItems: SAMPLE_LEXICON,
      subtype: 'all',
      limit: 6,
    });
    expect(questions.length).toBeGreaterThan(0);
    for (const q of questions) {
      const correct = q.options.filter((o) => o.isCorrect);
      expect(correct).toHaveLength(1);
      expect(q.targetIpa.length).toBeGreaterThan(0);
    }
  });

  it('genera domande RadicalBuilder includendo radicale corretto e componente fonetico corretto', () => {
    const questions = buildRadicalBuilderQuestions({
      lexicalItems: SAMPLE_LEXICON,
      limit: 5,
    });
    expect(questions.length).toBeGreaterThan(0);
    const fanQ = questions.find((q) => q.char === '饭');
    expect(fanQ).toBeDefined();
    expect(fanQ?.radicalOptions.some((r) => r.glyph === '饣')).toBe(true);
    expect(fanQ?.phoneticOptions).toContain('反');
  });

  it('fornisce matrici sintattiche operative per ristorazione, trattativa e hardware', () => {
    for (const domain of ['food', 'business', 'tech', 'core'] as const) {
      const questions = buildPatternMatrixQuestions({ domain, limit: 5 });
      expect(questions.length).toBeGreaterThan(0);
      for (const q of questions) {
        expect(q.blocks.length).toBeGreaterThanOrEqual(3);
        expect(q.fullZh).toBe(q.blocks.map((b) => b.zh).join(''));
      }
    }
  });

  it('genera coppie minime consonantiche valide sul dataset reale src/data/phonemes.ts anche filtrando per dominio', async () => {
    const { phonemes } = await import('../../data/phonemes');
    expect(phonemes.length).toBeGreaterThan(20);

    const consonantDrills = buildMinimalPairQuestions({
      phonemes,
      lexicalItems: SAMPLE_LEXICON,
      subtype: 'consonant',
      domain: 'tech',
      limit: 10,
    });
    expect(consonantDrills.length).toBe(10);
    for (const q of consonantDrills) {
      expect(q.subtype).toBe('consonant');
      expect(q.options.filter((o) => o.isCorrect)).toHaveLength(1);
      expect(q.options.every((o) => o.pinyin.length > 0 && o.ipa.length > 0)).toBe(true);
    }
  });

  it('rispetta i limiti di easeFactor (1.3..2.8) e raggiunge la padronanza livello 5 dopo ripassi costanti', () => {
    let card: SrsCard | null = null;
    let now = 1_700_000_000_000;

    // 6 risposte esatte e rapide portano a padronanza livello 5
    for (let i = 0; i < 6; i += 1) {
      card = computeNextSrsCard(
        card,
        {
          itemId: 'ini-zh',
          itemKind: 'phoneme',
          domain: 'core',
          isCorrect: true,
          quality: 5,
          responseTimeMs: 1800,
        },
        now,
      );
      now += (card.intervalDays || 1) * 86_400_000;
    }
    expect(card?.mastery).toBe(5);
    expect(card?.easeFactor).toBeLessThanOrEqual(2.8);

    // 10 errori consecutivi non fanno scendere easeFactor sotto 1.3
    for (let i = 0; i < 10; i += 1) {
      card = computeNextSrsCard(
        card,
        {
          itemId: 'ini-zh',
          itemKind: 'phoneme',
          domain: 'core',
          isCorrect: false,
          errorKind: 'phoneme',
        },
        now + i * 1000,
      );
    }
    expect(card?.easeFactor).toBe(1.3);
    expect(card?.errors.phoneme).toBe(10);
    expect(card?.lapses).toBe(10);
  });
});

describe('SRS JSON backup export/import', () => {
  const fixedNow = new Date(2026, 11, 11, 10, 0, 0).getTime();

  function buildSampleStore(): SrsStoreState {
    const c1 = computeNextSrsCard(
      null,
      {
        itemId: 'biz-baojia',
        itemKind: 'lexical',
        domain: 'business',
        isCorrect: true,
        responseTimeMs: 2100,
      },
      fixedNow,
    );
    const c2 = computeNextSrsCard(
      null,
      {
        itemId: 'ini-zh',
        itemKind: 'phoneme',
        domain: 'core',
        isCorrect: false,
        errorKind: 'phoneme',
      },
      fixedNow,
    );
    return {
      version: 1,
      cards: {
        [srsCardKey('lexical', 'biz-baojia')]: c1,
        [srsCardKey('phoneme', 'ini-zh')]: c2,
      },
      dailyGoal: 20,
      reviewedTodayDate: '2026-12-11',
      reviewedTodayKeys: [
        srsCardKey('lexical', 'biz-baojia'),
        srsCardKey('phoneme', 'ini-zh'),
      ],
      streakDays: 4,
      lastActiveDate: '2026-12-11',
    };
  }

  it('esporta e reimporta fedelmente un backup JSON con busta valida', () => {
    const original = buildSampleStore();
    const json = serializeSrsBackup(original, fixedNow);
    expect(buildSrsBackupFilename(fixedNow)).toBe('hanyu-lab-srs-backup-2026-12-11.json');

    const parsed = parseSrsBackup(json, 15, fixedNow);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    expect(parsed.importedCardsCount).toBe(2);
    expect(parsed.exportedAt).toBe(new Date(fixedNow).toISOString());
    expect(parsed.store.dailyGoal).toBe(20);
    expect(parsed.store.streakDays).toBe(4);
    expect(parsed.store.reviewedTodayKeys).toHaveLength(2);
    expect(parsed.store.cards['lexical:biz-baojia']?.totalCorrect).toBe(1);
    expect(parsed.store.cards['phoneme:ini-zh']?.errors.phoneme).toBe(1);
  });

  it('accetta anche uno snapshot diretto SrsStoreState v1 e normalizza chiavi e mastery', () => {
    const rawStore = buildSampleStore();
    const miskeyed = {
      ...rawStore,
      cards: {
        'chiave-errata': rawStore.cards['lexical:biz-baojia'],
      },
    };
    const result = parseSrsBackup(JSON.stringify(miskeyed), 15, fixedNow);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.exportedAt).toBeNull();
    expect(result.store.cards['lexical:biz-baojia']).toBeDefined();
    expect(result.store.cards['chiave-errata']).toBeUndefined();
  });

  it('rifiuta JSON malformati, formati estranei o schede corrotte senza eccezioni', () => {
    expect(parseSrsBackup('', 15, fixedNow).ok).toBe(false);
    expect(parseSrsBackup('{non valido', 15, fixedNow).ok).toBe(false);
    expect(parseSrsBackup('[]', 15, fixedNow).ok).toBe(false);
    expect(
      parseSrsBackup(
        JSON.stringify({ format: 'altro-formato', version: 1, store: { version: 1, cards: {} } }),
        15,
        fixedNow,
      ).ok,
    ).toBe(false);
    expect(
      parseSrsBackup(
        JSON.stringify({ format: SRS_BACKUP_FORMAT, version: 2, store: { version: 1, cards: {} } }),
        15,
        fixedNow,
      ).ok,
    ).toBe(false);

    // Scheda corrotta: totalCorrect > totalReviews
    const base = buildSampleStore();
    const broken = {
      format: SRS_BACKUP_FORMAT,
      version: 1,
      exportedAt: new Date(fixedNow).toISOString(),
      store: {
        ...base,
        cards: {
          'lexical:biz-baojia': {
            ...base.cards['lexical:biz-baojia'],
            totalReviews: 1,
            totalCorrect: 5,
          },
        },
      },
    };
    const res = parseSrsBackup(JSON.stringify(broken), 15, fixedNow);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toContain('biz-baojia');
    }
  });
});


