/**
 * Contratto dati centrale del curriculum.
 *
 * Questo file è la single source of truth per tutti i moduli dell'app
 * (PhoneticsLab, Dictionary, Drills, data loaders). Contiene SOLO tipi:
 * nessun valore runtime, nessuna dipendenza da React o da altri moduli.
 *
 * Convenzioni:
 * - `pinyin`        → pinyin con diacritici tonali (es. `bàojià`).
 * - `pinyinNumeric` → pinyin con numero di tono per sillaba, minuscolo,
 *                     `v` per `ü`, `5` per il tono neutro (es. `bao4jia4`, `lv4`, `ma5`).
 * - `ipa*`          → trascrizione IPA tra slash, con lettere tonali di Chao
 *                     (es. `/pɑu̯˥˩ tɕja˥˩/`). Le vocali apicali usano la
 *                     notazione sinologica `ɿ` (dopo z/c/s) e `ʅ` (dopo zh/ch/sh/r).
 * - Campi con suffisso `It` / `En` → testo in italiano / inglese.
 */

/* ------------------------------------------------------------------ */
/* Primitive                                                           */
/* ------------------------------------------------------------------ */

/** Dominio tematico del lessico. `core` = alta frequenza trasversale. */
export type Domain = 'core' | 'food' | 'business' | 'tech';

/**
 * Tono lessicale (sottostante).
 * 1 = alto piano ˥ (55), 2 = ascendente ˧˥ (35), 3 = basso discendente-ascendente ˨˩˦ (214),
 * 4 = discendente ˥˩ (51), 5 = tono neutro (轻声 qīngshēng).
 */
export type ToneNumber = 1 | 2 | 3 | 4 | 5;

/**
 * Registro d'uso.
 * - `standard`             → 普通话 normativo.
 * - `shenzhen-colloquial`  → parlato colloquiale di Shenzhen / Sud della Cina (influenze cantonesi).
 * - `tech-hybrid`          → gergo tech ibrido cinese-inglese (es. `对齐一下`, `PPT`, `review`).
 */
export type Register = 'standard' | 'shenzhen-colloquial' | 'tech-hybrid';

/** Livello di difficoltà astratto (1 = principiante, 5 = avanzato). */
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

/* ------------------------------------------------------------------ */
/* Fonetica                                                            */
/* ------------------------------------------------------------------ */

/** Luogo di articolazione delle consonanti (iniziali). */
export type ConsonantPlace =
  | 'bilabial'
  | 'labiodental'
  | 'dental-alveolar' // z c s, d t n l: punta della lingua contro denti/alveoli
  | 'retroflex' // zh ch sh r: punta sollevata/arretrata verso il post-alveolo
  | 'alveolo-palatal' // j q x: dorso della lingua contro il palato, punta abbassata
  | 'velar'
  | 'none'; // iniziale zero (Ø)

/** Modo di articolazione delle consonanti (iniziali). */
export type ConsonantManner =
  | 'plosive'
  | 'affricate'
  | 'fricative'
  | 'nasal'
  | 'lateral-approximant'
  | 'approximant'
  | 'none';

/** Area dello spazio vocalico che caratterizza il nucleo della finale. */
export type VowelPlace =
  | 'front'
  | 'central'
  | 'back'
  | 'apical-dental' // ɿ
  | 'apical-retroflex' // ʅ
  | 'rhotic'; // er

/** Struttura della finale (rima). */
export type FinalStructure =
  | 'monophthong'
  | 'diphthong'
  | 'triphthong'
  | 'nasal-coda-n'
  | 'nasal-coda-ng'
  | 'rhotacized';

/** Una sillaba d'esempio usata in una coppia minima. */
export interface MinimalPairSide {
  /** Carattere/i d'esempio (facoltativo per sillabe senza carattere comune). */
  hanzi?: string;
  /** Pinyin con diacritici, es. `zhī`. */
  pinyin: string;
  /** IPA tra slash, es. `/ʈʂʅ˥/`. */
  ipa: string;
  /** Glossa italiana. */
  glossIt?: string;
}

/** Contrasto distintivo tra un fonema e un altro, con coppia minima. */
export interface MinimalPairContrast {
  /** `Phoneme.id` del fonema con cui si contrasta. */
  contrastWithId: string;
  /** Tratto che distingue i due fonemi (es. "aspirazione", "retroflessa vs alveolo-palatale"). */
  distinctiveFeatureIt: string;
  /** Coppia minima: [questo fonema, fonema di contrasto]. */
  pair: readonly [MinimalPairSide, MinimalPairSide];
  /** Nota didattica per italofoni (errori tipici, trucchi articolatori). */
  noteIt?: string;
}

/** Campi comuni a iniziali e finali. */
interface PhonemeBase {
  /** Identificativo stabile, es. `ini-zh`, `fin-iong`. */
  id: string;
  /** Grafia pinyin del fonema (iniziale `zh`, finale `iong`, `ü`, `-i`). */
  pinyin: string;
  /** IPA stretta tra slash, es. `/ʈʂ/`, `/tɕʰ/`, `/ɿ/`, `/ʅ/`. */
  ipaStrict: string;
  /** Descrizione della posizione della lingua, pensata per italofoni. */
  tonguePositionIt: string;
  /** Contrasti critici con coppie minime. Può essere vuoto. */
  minimalPairContrast: readonly MinimalPairContrast[];
}

/** Iniziale (声母 shēngmǔ). */
export interface InitialPhoneme extends PhonemeBase {
  category: 'initial';
  articulationPlace: ConsonantPlace;
  articulationManner: ConsonantManner;
  /** `true` per le occlusive/affricate aspirate (p t k c ch q). */
  aspirated: boolean;
}

/** Finale (韵母 yùnmǔ). */
export interface FinalPhoneme extends PhonemeBase {
  category: 'final';
  articulationPlace: VowelPlace;
  articulationManner: FinalStructure;
  /** Mediale (介音) della finale, `null` se assente. */
  medial: 'i' | 'u' | 'ü' | null;
}

/**
 * Fonema del mandarino standard (iniziale o finale).
 * Unione discriminata su `category`: restringere con `p.category === 'initial'`.
 */
export type Phoneme = InitialPhoneme | FinalPhoneme;

/* ------------------------------------------------------------------ */
/* Caratteri e lessico                                                 */
/* ------------------------------------------------------------------ */

/** Scomposizione di un singolo carattere di una voce lessicale. */
export interface CharacterBreakdown {
  /** Carattere semplificato singolo, es. `报`. */
  char: string;
  /** Pinyin con diacritici del carattere in questo contesto, es. `bào`. */
  pinyin: string;
  /** IPA del carattere (tono lessicale, senza sandhi), es. `/pɑu̯˥˩/`. */
  ipa: string;
  /** Radicale Kangxi, es. `扌`. */
  radical: string;
  /** Significato del radicale in italiano, es. `mano`. */
  radicalMeaningIt: string;
  /** Numero di tratti del carattere. */
  strokeCount: number;
  /** Nota semantica/etimologica in italiano. */
  semanticNoteIt: string;
  /**
   * Componente fonetico (声旁) se il carattere è un composto fono-semantico,
   * altrimenti `null`.
   */
  phoneticComponent: string | null;
}

/** Frase d'esempio per una voce lessicale. */
export interface UsageExample {
  zh: string;
  pinyin: string;
  ipa: string;
  it: string;
}

/** Voce lessicale (parola o espressione). */
export interface LexicalItem {
  /** Identificativo stabile, es. `biz-baojia`. */
  id: string;
  /** Forma in caratteri semplificati, es. `报价`. */
  simplified: string;
  /** Pinyin con diacritici, es. `bàojià`. */
  pinyin: string;
  /** Pinyin numerico, es. `bao4jia4`. */
  pinyinNumeric: string;
  /** IPA stretta della forma di citazione (sandhi obbligatori applicati). */
  ipaStrict: string;
  /** Toni lessicali per sillaba, es. `[4, 4]`. La lunghezza = numero di sillabe. */
  tonePattern: ToneNumber[];
  domain: Domain;
  register: Register;
  meaningIt: string;
  meaningEn: string;
  /** Un elemento per carattere, nello stesso ordine di `simplified`. */
  breakdown: CharacterBreakdown[];
  /** Nota d'uso (collocazioni, registro, false friends). */
  usageNoteIt: string;
  examples: UsageExample[];
}

/* ------------------------------------------------------------------ */
/* Esercizi (drill)                                                    */
/* ------------------------------------------------------------------ */

/** Stimolo audio/testuale riproducibile con TTS. */
export interface DrillStimulus {
  /** Testo da far leggere al TTS (preferibilmente caratteri, così il motore applica i sandhi). */
  ttsText: string;
  pinyinNumeric: string;
  /** Riferimento opzionale a una `LexicalItem`. */
  lexicalItemId?: string;
}

/** Campi comuni a tutti gli esercizi. */
interface DrillBase {
  id: string;
  domain: Domain;
  difficulty: DifficultyLevel;
  /** Consegna in italiano. */
  instructionsIt: string;
  /** Spiegazione mostrata dopo la risposta. */
  explanationIt?: string;
  tags?: string[];
}

/**
 * Discriminazione tonale: ascolta e scegli il pattern tonale corretto.
 * `options` contiene pattern completi (es. `[[2,3],[3,3],[3,2]]`); `correctIndex` punta a `options`.
 */
export interface ToneDiscriminationDrill extends DrillBase {
  kind: 'tone-discrimination';
  stimulus: DrillStimulus;
  options: ToneNumber[][];
  correctIndex: number;
  /** Se `true`, la risposta attesa è il tono di superficie (dopo sandhi), non quello lessicale. */
  expectSurfaceTones: boolean;
}

/** Discriminazione fonemica: ascolta e identifica il fonema (es. `zh` vs `j` vs `z`). */
export interface PhonemeDiscriminationDrill extends DrillBase {
  kind: 'phoneme-discrimination';
  stimulus: DrillStimulus;
  /** `Phoneme.id` corretto. */
  targetPhonemeId: string;
  /** `Phoneme.id` distrattori (fonemi in contrasto critico). */
  distractorPhonemeIds: string[];
}

/** Scomposizione radicali: dato un carattere, individua radicale e/o componente fonetico. */
export interface RadicalDecompositionDrill extends DrillBase {
  kind: 'radical-decomposition';
  char: string;
  /** Cosa deve individuare lo studente. */
  target: 'radical' | 'phonetic-component' | 'both';
  correctRadical: string;
  correctPhoneticComponent: string | null;
  /** Componenti proposti come distrattori. */
  distractorComponents: string[];
  lexicalItemId?: string;
}

/** Un blocco di un pattern: testo fisso o slot da riempire. */
export type PatternBlock =
  | { type: 'fixed'; zh: string; pinyin: string }
  | {
      type: 'slot';
      /** Nome dello slot, es. `OBJ`, `VERB`. */
      slotId: string;
      /** Etichetta grammaticale in italiano, es. `oggetto`. */
      roleIt: string;
      /** `LexicalItem.id` ammessi nello slot. */
      acceptedLexicalItemIds: string[];
    };

/**
 * Pattern drill a blocchi: struttura sintattica con slot sostituibili
 * (es. `把 [OBJ] [VERB] 一下`).
 */
export interface PatternBlockDrill extends DrillBase {
  kind: 'pattern-block';
  /** Nome del pattern, es. `把 + 一下`. */
  patternName: string;
  blocks: PatternBlock[];
  /** Traduzione italiana con segnaposto `{slotId}`. */
  translationTemplateIt: string;
  /** Combinazioni di riferimento: slotId → LexicalItem.id. */
  referenceFillings: Record<string, string>[];
}

/** Esercizio: unione discriminata su `kind`. */
export type DrillExercise =
  | ToneDiscriminationDrill
  | PhonemeDiscriminationDrill
  | RadicalDecompositionDrill
  | PatternBlockDrill;

/** Discriminante degli esercizi. */
export type DrillKind = DrillExercise['kind'];

/* ------------------------------------------------------------------ */
/* Mini-dialoghi e scenari operativi di Shenzhen                       */
/* ------------------------------------------------------------------ */

/** Settori applicativi coperti dai dialoghi operativi di Shenzhen. */
export type DialogueSector = Exclude<Domain, 'core'>;

/** Singola battuta di un mini-dialogo contestualizzato a Shenzhen. */
export interface DialogueLine {
  /** Identificativo stabile della battuta, es. `dlg-food-01-l1`. */
  id: string;
  /** Nome o appellativo del parlante, es. `Cliente`, `服务员 (Fúwùyuán)`. */
  speaker: string;
  /** Ruolo operativo del parlante in italiano, es. `Cameriera di sala`. */
  roleIt: string;
  /** Frase in caratteri cinesi semplificati. */
  simplified: string;
  /** Trascrizione Pinyin con diacritici tonali. */
  pinyin: string;
  /** Trascrizione IPA stretta tra slash con lettere tonali di Chao e sandhi di superficie. */
  ipaStrict: string;
  /** Traduzione naturale in italiano. */
  translationIt: string;
  /** Nota contestuale sull'uso reale, pragmatica o registro a Shenzhen. */
  contextNoteIt: string;
  /** Riferimenti (`LexicalItem.id`) alle voci di `src/data/lexicon.ts` presenti nella battuta. */
  lexicalItemIds: readonly string[];
}

/** Scenario dialogico completo per principianti nei tre settori chiave di Shenzhen. */
export interface DialogueScenario {
  /** Identificativo stabile dello scenario, es. `dlg-food-allergens-cooking`. */
  id: string;
  /** Settore operativo (`food` | `business` | `tech`). */
  domain: DialogueSector;
  /** Livello progressivo (1 = base immediata da zero, 2 = elementare operativo, 3 = trattativa/linea). */
  difficulty: DifficultyLevel;
  /** Registro prevalente dello scambio. */
  register: Register;
  /** Titolo descrittivo in italiano. */
  titleIt: string;
  /** Ambientazione geografica e operativa reale a Shenzhen (distretto, mercato, fabbrica, locale). */
  locationIt: string;
  /** Breve introduzione alla situazione e all'obiettivo comunicativo. */
  summaryIt: string;
  /** Sintesi culturale o linguistica locale (es. substrato cantonese, prassi Huaqiangbei/Bao'an). */
  localPracticeNoteIt: string;
  /** Tutte le voci di `src/data/lexicon.ts` (`LexicalItem.id`) messe in pratica nello scenario. */
  lexicalItemIds: readonly string[];
  /** Sequenza ordinata delle battute del dialogo. */
  lines: readonly DialogueLine[];
}

