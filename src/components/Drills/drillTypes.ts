import type { Domain, ToneNumber } from '../../types/curriculum';
import type { SrsErrorKind, SrsItemKind } from '../../hooks/useSRS';

export type DrillMode = 'minimal-pairs' | 'radical-builder' | 'pattern-matrix';

/** Esito di un singolo quesito all'interno di una sessione di allenamento. */
export interface SessionAttempt {
  id: string;
  itemId: string;
  itemKind: SrsItemKind;
  drillMode: DrillMode;
  domain: Domain;
  isCorrect: boolean;
  errorKind?: SrsErrorKind;
  promptLabel: string;
  expectedLabel: string;
  chosenLabel: string;
  pinyin: string;
  ipa: string;
  ttsText: string;
  noteIt?: string;
  contrastPairIt?: string;
  responseTimeMs: number;
}

/* ------------------------------------------------------------------ */
/* MinimalPairsDrill                                                   */
/* ------------------------------------------------------------------ */

export type MinimalPairSubtype = 'tone' | 'consonant';

export interface MinimalPairOption {
  id: string;
  /** Etichetta principale prima del feedback (es. carattere o fonema). */
  label: string;
  /** Sottotitolo facoltativo (es. glossa italiana o pattern tonale). */
  sublabel?: string;
  hanzi?: string;
  pinyin: string;
  ipa: string;
  tonePattern?: ToneNumber[];
  isCorrect: boolean;
}

export interface MinimalPairQuestion {
  id: string;
  subtype: MinimalPairSubtype;
  itemId: string;
  itemKind: SrsItemKind;
  domain: Domain;
  instructionsIt: string;
  ttsText: string;
  targetHanzi?: string;
  targetPinyin: string;
  targetIpa: string;
  targetMeaningIt?: string;
  targetTonePattern?: ToneNumber[];
  contrastFeatureIt: string;
  explanationIt: string;
  options: MinimalPairOption[];
}

/* ------------------------------------------------------------------ */
/* RadicalBuilderDrill                                                 */
/* ------------------------------------------------------------------ */

export interface RadicalOption {
  glyph: string;
  meaningIt: string;
}

export interface RadicalBuilderQuestion {
  id: string;
  itemId: string;
  domain: Domain;
  char: string;
  pinyin: string;
  ipa: string;
  meaningIt: string;
  wordContextZh?: string;
  wordContextMeaningIt?: string;
  strokeCount: number;
  semanticNoteIt: string;
  correctRadical: string;
  correctRadicalMeaningIt: string;
  correctPhoneticComponent: string | null;
  radicalOptions: RadicalOption[];
  phoneticOptions: string[];
}

/* ------------------------------------------------------------------ */
/* PatternMatrixDrill                                                  */
/* ------------------------------------------------------------------ */

export interface PatternMatrixBlock {
  id: string;
  zh: string;
  pinyin: string;
  ipa: string;
  glossIt: string;
  roleIt?: string;
}

export interface PatternMatrixQuestion {
  id: string;
  itemId: string;
  domain: Domain;
  scenarioIt: string;
  patternName: string;
  translationIt: string;
  syntaxRuleIt: string;
  fullZh: string;
  fullPinyin: string;
  fullIpa: string;
  /** Blocchi nell'ordine sintattico corretto. */
  blocks: PatternMatrixBlock[];
}
