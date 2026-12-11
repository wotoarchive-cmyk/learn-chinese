import { describe, expect, it } from 'vitest';
import { dialogues } from '../../data/dialogues';
import { lexicon } from '../../data/lexicon';
import {
  SECTOR_ORDER,
  buildLexiconMap,
  buildScenarioSpeechText,
  countDialoguesBySector,
  filterDialoguesBySector,
  formatIpaDisplay,
  resolveLexicalItems,
} from './dialogueHelpers';

describe('dialogueHelpers', () => {
  it('filters scenarios accurately by sector and preserves total count', () => {
    const counts = countDialoguesBySector(dialogues);
    expect(counts.all).toBe(dialogues.length);
    expect(counts.food + counts.business + counts.tech).toBe(dialogues.length);

    expect(filterDialoguesBySector(dialogues, 'all')).toHaveLength(dialogues.length);

    for (const sector of SECTOR_ORDER) {
      const subset = filterDialoguesBySector(dialogues, sector);
      expect(subset.length).toBe(counts[sector]);
      expect(subset.length).toBeGreaterThan(0);
      expect(subset.every((scenario) => scenario.domain === sector)).toBe(true);
    }
  });

  it('resolves unique lexical entries in order and ignores unknown ids', () => {
    const map = buildLexiconMap(lexicon);
    const first = lexicon[0];
    const second = lexicon[1];
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    if (!first || !second) return;

    const resolved = resolveLexicalItems(
      [first.id, 'non-existent-id', second.id, first.id],
      map,
    );
    expect(resolved.map((item) => item.id)).toEqual([first.id, second.id]);
  });

  it('resolves every lexicalItemId referenced by the Shenzhen dialogues against lexicon', () => {
    const map = buildLexiconMap(lexicon);
    for (const scenario of dialogues) {
      const scenarioResolved = resolveLexicalItems(scenario.lexicalItemIds, map);
      expect(scenarioResolved.length).toBe(new Set(scenario.lexicalItemIds).size);

      for (const line of scenario.lines) {
        const lineResolved = resolveLexicalItems(line.lexicalItemIds, map);
        expect(lineResolved.length).toBe(new Set(line.lexicalItemIds).size);
      }
    }
  });

  it('normalizes IPA delimiters without double slashes', () => {
    expect(formatIpaDisplay('/ni˧˥ xɑu̯˨˩˦/')).toBe('/ni˧˥ xɑu̯˨˩˦/');
    expect(formatIpaDisplay('pɑu̯˥˩ tɕja˥˩')).toBe('/pɑu̯˥˩ tɕja˥˩/');
    expect(formatIpaDisplay('  /ma˥/  ')).toBe('/ma˥/');
    expect(formatIpaDisplay('   ')).toBe('');
  });

  it('builds continuous zh-CN speech text across all lines of a scenario', () => {
    const firstScenario = dialogues[0];
    expect(firstScenario).toBeDefined();
    if (!firstScenario) return;

    const fullText = buildScenarioSpeechText(firstScenario);
    for (const line of firstScenario.lines) {
      expect(fullText).toContain(line.simplified);
    }
  });
});
