import type {
  DialogueScenario,
  DialogueSector,
  DifficultyLevel,
  LexicalItem,
  Register,
} from '../../types/curriculum';

export type DialogueSectorFilter = 'all' | DialogueSector;

export interface SectorMeta {
  readonly id: DialogueSector;
  readonly label: string;
  readonly shortLabel: string;
  readonly seal: string;
  readonly descriptionIt: string;
}

export const SECTOR_ORDER: readonly DialogueSector[] = ['food', 'business', 'tech'];

export const SECTOR_META: Readonly<Record<DialogueSector, SectorMeta>> = {
  food: {
    id: 'food',
    label: 'Ristorazione & Food',
    shortLabel: 'Food',
    seal: '食',
    descriptionIt: 'Allergie, cotture, mercati e forniture cucina',
  },
  business: {
    id: 'business',
    label: 'Affari & Sourcing',
    shortLabel: 'Affari',
    seal: '商',
    descriptionIt: 'Preventivi, MOQ, campioni, tempi e contratti',
  },
  tech: {
    id: 'tech',
    label: 'Tech & Huaqiangbei',
    shortLabel: 'Tech',
    seal: '科',
    descriptionIt: 'Componenti, BOM kitting, prototipi e controllo qualità',
  },
};

export const REGISTER_LABELS: Readonly<Record<Register, string>> = {
  standard: 'Standard',
  'shenzhen-colloquial': 'Parlato Shenzhen',
  'tech-hybrid': 'Tecnico / HQB',
};

export const DIFFICULTY_LABELS: Readonly<Record<DifficultyLevel, string>> = {
  1: 'Base',
  2: 'Operativo',
  3: 'Trattativa',
  4: 'Avanzato',
  5: 'Esperto',
};

export function filterDialoguesBySector(
  scenarios: readonly DialogueScenario[],
  sector: DialogueSectorFilter,
): readonly DialogueScenario[] {
  if (sector === 'all') return scenarios;
  return scenarios.filter((scenario) => scenario.domain === sector);
}

export function countDialoguesBySector(
  scenarios: readonly DialogueScenario[],
): Record<DialogueSectorFilter, number> {
  const counts: Record<DialogueSectorFilter, number> = {
    all: scenarios.length,
    food: 0,
    business: 0,
    tech: 0,
  };
  for (const scenario of scenarios) {
    counts[scenario.domain] += 1;
  }
  return counts;
}

export function buildLexiconMap(
  items: readonly LexicalItem[],
): ReadonlyMap<string, LexicalItem> {
  const map = new Map<string, LexicalItem>();
  for (const item of items) {
    map.set(item.id, item);
  }
  return map;
}

export function resolveLexicalItems(
  ids: readonly string[],
  lexiconMap: ReadonlyMap<string, LexicalItem>,
): LexicalItem[] {
  const seen = new Set<string>();
  const resolved: LexicalItem[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const match = lexiconMap.get(id);
    if (!match) continue;
    seen.add(id);
    resolved.push(match);
  }
  return resolved;
}

/** Normalizza la trascrizione IPA evitando doppie barre `//...//`. */
export function formatIpaDisplay(ipa: string): string {
  const trimmed = ipa.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && trimmed.endsWith('/')) {
    return trimmed;
  }
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`;
}

/** Compone il testo continuo in cinese semplificato per l'ascolto integrale dello scenario. */
export function buildScenarioSpeechText(scenario: DialogueScenario): string {
  return scenario.lines.map((line) => line.simplified.trim()).join(' ');
}
