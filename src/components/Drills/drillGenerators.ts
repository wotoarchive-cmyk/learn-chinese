import type {
  CharacterBreakdown,
  Domain,
  LexicalItem,
  Phoneme,
  ToneNumber,
} from '../../types/curriculum';
import type { DailyQueueItem } from '../../hooks/useSRS';
import type {
  MinimalPairOption,
  MinimalPairQuestion,
  MinimalPairSubtype,
  PatternMatrixQuestion,
  RadicalBuilderQuestion,
  RadicalOption,
} from './drillTypes';
import { formatTonePatternLabel, shuffleArray } from './toneUtils';

/* ------------------------------------------------------------------ */
/* Catalogo di supporto per distrattori radicali e fonetici            */
/* ------------------------------------------------------------------ */

const CANONICAL_RADICALS: readonly RadicalOption[] = [
  { glyph: '钅', meaningIt: 'metallo' },
  { glyph: '饣', meaningIt: 'cibo / nutrimento' },
  { glyph: '贝', meaningIt: 'valore / denaro' },
  { glyph: '口', meaningIt: 'bocca / parlato' },
  { glyph: '扌', meaningIt: 'mano / azione' },
  { glyph: '氵', meaningIt: 'acqua / liquido' },
  { glyph: '火', meaningIt: 'fuoco / cottura' },
  { glyph: '木', meaningIt: 'legno / pianta' },
  { glyph: '讠', meaningIt: 'parola / discorso' },
  { glyph: '心', meaningIt: 'cuore / stato d’animo' },
  { glyph: '忄', meaningIt: 'cuore / emozione' },
  { glyph: '艹', meaningIt: 'erba / vegetale' },
  { glyph: '目', meaningIt: 'occhio / vista' },
  { glyph: '日', meaningIt: 'sole / tempo' },
  { glyph: '纟', meaningIt: 'filo / connessione' },
  { glyph: '人', meaningIt: 'persona' },
  { glyph: '亻', meaningIt: 'persona' },
  { glyph: '禾', meaningIt: 'cereale / grano' },
  { glyph: '石', meaningIt: 'pietra / minerale' },
  { glyph: '车', meaningIt: 'veicolo / trasporto' },
];

const CANONICAL_PHONETICS: readonly string[] = [
  '包',
  '反',
  '主',
  '半',
  '青',
  '交',
  '方',
  '丁',
  '工',
  '巴',
  '可',
  '票',
  '羊',
  '古',
  '付',
  '少',
  '分',
  '白',
  '皮',
  '令',
];

/* ------------------------------------------------------------------ */
/* Coppie minime tonali classiche (Shenzhen / alta frequenza)          */
/* ------------------------------------------------------------------ */

interface ClassicTonalPairSeed {
  id: string;
  itemId: string;
  domain: Domain;
  featureIt: string;
  explanationIt: string;
  sides: readonly [
    { hanzi: string; pinyin: string; ipa: string; glossIt: string; tone: ToneNumber },
    { hanzi: string; pinyin: string; ipa: string; glossIt: string; tone: ToneNumber },
  ];
}

const CLASSIC_TONAL_PAIRS: readonly ClassicTonalPairSeed[] = [
  {
    id: 'tone-mai3-mai4',
    itemId: 'core-mai3',
    domain: 'business',
    featureIt: '3° tono basso (˨˩˦) vs 4° tono discendente (˥˩)',
    explanationIt:
      'In trattativa è la coppia più critica: 买 (mǎi, 3° tono basso) significa "comprare", mentre 卖 (mài, 4° tono secco in discesa) significa "vendere".',
    sides: [
      { hanzi: '买', pinyin: 'mǎi', ipa: '/mai̯˨˩˦/', glossIt: 'comprare', tone: 3 },
      { hanzi: '卖', pinyin: 'mài', ipa: '/mai̯˥˩/', glossIt: 'vendere', tone: 4 },
    ],
  },
  {
    id: 'tone-tang1-tang2',
    itemId: 'food-tang',
    domain: 'food',
    featureIt: '1° tono alto piano (˥) vs 2° tono ascendente (˧˥)',
    explanationIt:
      'In cucina: 汤 (tāng, 1° tono piatto e alto) è la "zuppa / brodo", mentre 糖 (táng, 2° tono ascendente) è lo "zucchero".',
    sides: [
      { hanzi: '汤', pinyin: 'tāng', ipa: '/tʰɑŋ˥/', glossIt: 'zuppa / brodo', tone: 1 },
      { hanzi: '糖', pinyin: 'táng', ipa: '/tʰɑŋ˧˥/', glossIt: 'zucchero', tone: 2 },
    ],
  },
  {
    id: 'tone-zhu1-zhu3',
    itemId: 'food-zhu3',
    domain: 'food',
    featureIt: '1° tono alto piano (˥) vs 3° tono basso (˨˩˦)',
    explanationIt:
      'In ristorazione: 猪 (zhū, 1° tono) indica il "maiale", mentre 煮 (zhǔ, 3° tono profondo) è il metodo di cottura "bollire".',
    sides: [
      { hanzi: '猪', pinyin: 'zhū', ipa: '/ʈʂu˥/', glossIt: 'maiale', tone: 1 },
      { hanzi: '煮', pinyin: 'zhǔ', ipa: '/ʈʂu˨˩˦/', glossIt: 'bollire', tone: 3 },
    ],
  },
  {
    id: 'tone-bao1-bao4',
    itemId: 'biz-baojia',
    domain: 'business',
    featureIt: '1° tono alto piano (˥) vs 4° tono discendente (˥˩)',
    explanationIt:
      '包 (bāo, 1° tono) significa "imballaggio / includere", mentre 报 (bào, 4° tono deciso verso il basso) compare in 报价 (preventivo).',
    sides: [
      { hanzi: '包', pinyin: 'bāo', ipa: '/pɑu̯˥/', glossIt: 'pacco / includere', tone: 1 },
      { hanzi: '报', pinyin: 'bào', ipa: '/pɑu̯˥˩/', glossIt: 'quotare / riferire', tone: 4 },
    ],
  },
  {
    id: 'tone-shi2-shi4',
    itemId: 'core-shi4',
    domain: 'core',
    featureIt: '2° tono ascendente (˧˥) vs 4° tono discendente (˥˩)',
    explanationIt:
      '十 (shí, 2° tono ascendente) è il numero "dieci", mentre 是 (shì, 4° tono discendente) è il verbo "essere". Nota la vocale apicale /ʅ/.',
    sides: [
      { hanzi: '十', pinyin: 'shí', ipa: '/ʂʅ˧˥/', glossIt: 'dieci (10)', tone: 2 },
      { hanzi: '是', pinyin: 'shì', ipa: '/ʂʅ˥˩/', glossIt: 'essere', tone: 4 },
    ],
  },
  {
    id: 'tone-wen3-wen4',
    itemId: 'tech-wen',
    domain: 'tech',
    featureIt: '3° tono basso (˨˩˦) vs 4° tono discendente (˥˩)',
    explanationIt:
      'Nel controllo qualità: 稳 (wěn, 3° tono) significa "stabile / affidabile", mentre 问 (wèn, 4° tono) significa "chiedere / problema".',
    sides: [
      { hanzi: '稳', pinyin: 'wěn', ipa: '/wən˨˩˦/', glossIt: 'stabile', tone: 3 },
      { hanzi: '问', pinyin: 'wèn', ipa: '/wən˥˩/', glossIt: 'chiedere', tone: 4 },
    ],
  },
  {
    id: 'tone-xin1-xin4',
    itemId: 'tech-xinpian',
    domain: 'tech',
    featureIt: '1° tono alto piano (˥) vs 4° tono discendente (˥˩)',
    explanationIt:
      '芯 (xīn, 1° tono) è il "chip / nucleo" (芯片 xīnpiàn), mentre 信 (xìn, 4° tono) è "segnale / messaggio" (信号 xìnhào).',
    sides: [
      { hanzi: '芯', pinyin: 'xīn', ipa: '/ɕin˥/', glossIt: 'chip / nucleo', tone: 1 },
      { hanzi: '信', pinyin: 'xìn', ipa: '/ɕin˥˩/', glossIt: 'segnale / fiducia', tone: 4 },
    ],
  },
  {
    id: 'tone-ma2-ma3',
    itemId: 'food-mala',
    domain: 'food',
    featureIt: '2° tono ascendente (˧˥) vs 3° tono basso (˨˩˦)',
    explanationIt:
      '麻 (má, 2° tono) è l’effetto "intorpidente" del pepe del Sichuan (麻辣), mentre 码 (mǎ, 3° tono) è "codice / QR code" (扫码).',
    sides: [
      { hanzi: '麻', pinyin: 'má', ipa: '/ma˧˥/', glossIt: 'intorpidente (Sichuan)', tone: 2 },
      { hanzi: '码', pinyin: 'mǎ', ipa: '/ma˨˩˦/', glossIt: 'codice / QR', tone: 3 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Matrici sintattiche operative (Ristorazione, Trattativa, Hardware)  */
/* ------------------------------------------------------------------ */

export const OPERATIONAL_PATTERN_MATRICES: readonly PatternMatrixQuestion[] = [
  // FOOD · Ristorazione
  {
    id: 'pm-food-peanuts',
    itemId: 'food-huasheng',
    domain: 'food',
    scenarioIt: 'Ristorazione · Allergeni',
    patternName: '请 + 不要 + Verbo + Oggetto',
    translationIt: 'Per favore, non metta arachidi in questo piatto.',
    syntaxRuleIt:
      'La richiesta cortese 请 (qǐng) apre la frase, seguita dalla negazione imperativa 不要 (búyào) prima del verbo 放 (mettere) e dell’oggetto 花生 (arachidi).',
    fullZh: '请不要放花生',
    fullPinyin: 'qǐng búyào fàng huāshēng',
    fullIpa: '/tɕʰiŋ˨˩˦ pu˧˥ jɑu̯˥˩ fɑŋ˥˩ xwa˥ ʂəŋ˥/',
    blocks: [
      { id: 'b1', zh: '请', pinyin: 'qǐng', ipa: '/tɕʰiŋ˨˩˦/', glossIt: 'per favore' },
      { id: 'b2', zh: '不要', pinyin: 'búyào', ipa: '/pu˧˥ jɑu̯˥˩/', glossIt: 'non (imperativo)' },
      { id: 'b3', zh: '放', pinyin: 'fàng', ipa: '/fɑŋ˥˩/', glossIt: 'mettere' },
      { id: 'b4', zh: '花生', pinyin: 'huāshēng', ipa: '/xwa˥ ʂəŋ˥/', glossIt: 'arachidi' },
    ],
  },
  {
    id: 'pm-food-less-spicy',
    itemId: 'food-la',
    domain: 'food',
    scenarioIt: 'Ristorazione · Gestione comanda',
    patternName: 'Oggetto + Verbo + 少一点',
    translationIt: 'Questo piatto fallo leggermente meno piccante.',
    syntaxRuleIt:
      'In cinese il tema (这个菜, questo piatto) viene spesso messo in apertura; il verbo 做 (fare/preparare) precede il complemento di grado 少辣一点.',
    fullZh: '这个菜做微辣一点',
    fullPinyin: 'zhège cài zuò wēilà yìdiǎn',
    fullIpa: '/ʈʂɤ˥˩ kə tsʰai̯˥˩ tswɔ˥˩ wei̯˥ la˥˩ i˥˩ tjɛn˨˩˦/',
    blocks: [
      { id: 'b1', zh: '这个菜', pinyin: 'zhège cài', ipa: '/ʈʂɤ˥˩ kə tsʰai̯˥˩/', glossIt: 'questo piatto' },
      { id: 'b2', zh: '做', pinyin: 'zuò', ipa: '/tswɔ˥˩/', glossIt: 'preparare' },
      { id: 'b3', zh: '微辣', pinyin: 'wēilà', ipa: '/wei̯˥ la˥˩/', glossIt: 'poco piccante' },
      { id: 'b4', zh: '一点', pinyin: 'yìdiǎn', ipa: '/i˥˩ tjɛn˨˩˦/', glossIt: 'un po’' },
    ],
  },
  {
    id: 'pm-food-steamed-fish',
    itemId: 'food-zheng',
    domain: 'food',
    scenarioIt: 'Ristorazione · Cucina cantonese Shenzhen',
    patternName: 'Soggetto + 要 + Quantità + Metodo + Nome',
    translationIt: 'Vogliamo una porzione di pesce al vapore.',
    syntaxRuleIt:
      'Numero + classificatore (一份, una porzione) precede sempre il sintagma nominale; il metodo di cottura 清蒸 (al vapore leggero) funziona da modificatore prima di 鱼 (pesce).',
    fullZh: '我们要一份清蒸鱼',
    fullPinyin: 'wǒmen yào yífèn qīngzhēng yú',
    fullIpa: '/wɔ˨˩˦ mən jɑu̯˥˩ i˧˥ fən˥˩ tɕʰiŋ˥ ʈʂəŋ˥ y˧˥/',
    blocks: [
      { id: 'b1', zh: '我们', pinyin: 'wǒmen', ipa: '/wɔ˨˩˦ mən/', glossIt: 'noi' },
      { id: 'b2', zh: '要', pinyin: 'yào', ipa: '/jɑu̯˥˩/', glossIt: 'vogliamo' },
      { id: 'b3', zh: '一份', pinyin: 'yífèn', ipa: '/i˧˥ fən˥˩/', glossIt: 'una porzione' },
      { id: 'b4', zh: '清蒸', pinyin: 'qīngzhēng', ipa: '/tɕʰiŋ˥ ʈʂəŋ˥/', glossIt: 'al vapore' },
      { id: 'b5', zh: '鱼', pinyin: 'yú', ipa: '/y˧˥/', glossIt: 'pesce' },
    ],
  },

  // BUSINESS · Trattativa
  {
    id: 'pm-biz-quote',
    itemId: 'biz-baojia',
    domain: 'business',
    scenarioIt: 'Trattativa · Richiesta preventivo',
    patternName: 'Soggetto + 能不能 + 给 + Indiretto + Oggetto',
    translationIt: 'Può darci un preventivo oggi?',
    syntaxRuleIt:
      'Il tempo (今天, oggi) precede sempre il verbo modale 能不能 (può/non può); il verbo 给 (dare) regge prima il destinatario (我们) e poi l’oggetto (报价).',
    fullZh: '您今天能不能给我们报价',
    fullPinyin: 'nín jīntiān néng bù néng gěi wǒmen bàojià',
    fullIpa: '/nin˧˥ tɕin˥ tʰjɛn˥ nəŋ˧˥ pu˥˩ nəŋ˧˥ kei̯˨˩˦ wɔ˨˩˦ mən pɑu̯˥˩ tɕja˥˩/',
    blocks: [
      { id: 'b1', zh: '您', pinyin: 'nín', ipa: '/nin˧˥/', glossIt: 'Lei (cortese)' },
      { id: 'b2', zh: '今天', pinyin: 'jīntiān', ipa: '/tɕin˥ tʰjɛn˥/', glossIt: 'oggi' },
      { id: 'b3', zh: '能不能', pinyin: 'néng bù néng', ipa: '/nəŋ˧˥ pu˥˩ nəŋ˧˥/', glossIt: 'può (o no)' },
      { id: 'b4', zh: '给我们', pinyin: 'gěi wǒmen', ipa: '/kei̯˨˩˦ wɔ˨˩˦ mən/', glossIt: 'darci' },
      { id: 'b5', zh: '报价', pinyin: 'bàojià', ipa: '/pɑu̯˥˩ tɕja˥˩/', glossIt: 'preventivo' },
    ],
  },
  {
    id: 'pm-biz-moq',
    itemId: 'biz-moq',
    domain: 'business',
    scenarioIt: 'Trattativa · Ordine minimo (MOQ)',
    patternName: 'Tema + 是 + 多少',
    translationIt: 'Qual è la quantità minima d’ordine di questo prodotto?',
    syntaxRuleIt:
      'In cinese il modificatore (这个产品的, di questo prodotto) precede SEMPRE il nome modificato (最低订货量, MOQ). La domanda 多少 resta in fondo senza inversione.',
    fullZh: '这个产品的最低订货量是多少',
    fullPinyin: 'zhège chǎnpǐn de zuìdī dìnghuòliàng shì duōshao',
    fullIpa: '/ʈʂɤ˥˩ kə tʂʰan˨˩˦ pʰin˨˩˦ tə tswei̯˥˩ ti˥ tiŋ˥˩ xwɔ˥˩ ljɑŋ˥˩ ʂʅ˥˩ twɔ˥ ʂɑu̯/',
    blocks: [
      { id: 'b1', zh: '这个产品的', pinyin: 'zhège chǎnpǐn de', ipa: '/ʈʂɤ˥˩ kə tʂʰan˨˩˦ pʰin˨˩˦ tə/', glossIt: 'di questo prodotto' },
      { id: 'b2', zh: '最低订货量', pinyin: 'zuìdī dìnghuòliàng', ipa: '/tswei̯˥˩ ti˥ tiŋ˥˩ xwɔ˥˩ ljɑŋ˥˩/', glossIt: 'MOQ (minimo ordine)' },
      { id: 'b3', zh: '是', pinyin: 'shì', ipa: '/ʂʅ˥˩/', glossIt: 'è' },
      { id: 'b4', zh: '多少', pinyin: 'duōshao', ipa: '/twɔ˥ ʂɑu̯/', glossIt: 'quanto?' },
    ],
  },
  {
    id: 'pm-biz-sample',
    itemId: 'biz-yangpin',
    domain: 'business',
    scenarioIt: 'Trattativa · Campioni e consegna',
    patternName: 'Soggetto + 先 + Verbo + Oggetto',
    translationIt: 'Vorremmo prima vedere i campioni.',
    syntaxRuleIt:
      'L’avverbio 先 (xiān, "prima / innanzitutto") si colloca subito prima del verbo principale 看 (vedere), dopo il modale 想 (volere).',
    fullZh: '我们想先看样品',
    fullPinyin: 'wǒmen xiǎng xiān kàn yàngpǐn',
    fullIpa: '/wɔ˨˩˦ mən ɕjɑŋ˨˩˦ ɕjɛn˥ kʰan˥˩ jɑŋ˥˩ pʰin˨˩˦/',
    blocks: [
      { id: 'b1', zh: '我们', pinyin: 'wǒmen', ipa: '/wɔ˨˩˦ mən/', glossIt: 'noi' },
      { id: 'b2', zh: '想', pinyin: 'xiǎng', ipa: '/ɕjɑŋ˨˩˦/', glossIt: 'vorremmo' },
      { id: 'b3', zh: '先', pinyin: 'xiān', ipa: '/ɕjɛn˥/', glossIt: 'prima' },
      { id: 'b4', zh: '看', pinyin: 'kàn', ipa: '/kʰan˥˩/', glossIt: 'vedere' },
      { id: 'b5', zh: '样品', pinyin: 'yàngpǐn', ipa: '/jɑŋ˥˩ pʰin˨˩˦/', glossIt: 'campioni' },
    ],
  },

  // TECH · Hardware & Huaqiangbei
  {
    id: 'pm-tech-qc',
    itemId: 'tech-zhijian',
    domain: 'tech',
    scenarioIt: 'Hardware · Controllo qualità in fabbrica',
    patternName: '把 + Oggetto + Verbo + 一下',
    translationIt: 'Controlla per favore questo lotto di schede madri.',
    syntaxRuleIt:
      'Nella costruzione con 把 (bǎ), l’oggetto specifico (这批主板, questo lotto di schede madri) viene anticipato prima del verbo 质检 (ispezionare), attenuato da 一下.',
    fullZh: '把这批主板质检一下',
    fullPinyin: 'bǎ zhèpī zhǔbǎn zhìjiǎn yíxià',
    fullIpa: '/pa˨˩˦ ʈʂɤ˥˩ pʰi˥ ʈʂu˧˥ pan˨˩˦ ʈʂʅ˥˩ tɕjɛn˨˩˦ i˧˥ ɕja˥˩/',
    blocks: [
      { id: 'b1', zh: '把', pinyin: 'bǎ', ipa: '/pa˨˩˦/', glossIt: 'marca oggetto' },
      { id: 'b2', zh: '这批', pinyin: 'zhèpī', ipa: '/ʈʂɤ˥˩ pʰi˥/', glossIt: 'questo lotto' },
      { id: 'b3', zh: '主板', pinyin: 'zhǔbǎn', ipa: '/ʈʂu˧˥ pan˨˩˦/', glossIt: 'schede madri' },
      { id: 'b4', zh: '质检', pinyin: 'zhìjiǎn', ipa: '/ʈʂʅ˥˩ tɕjɛn˨˩˦/', glossIt: 'controllare QC' },
      { id: 'b5', zh: '一下', pinyin: 'yíxià', ipa: '/i˧˥ ɕja˥˩/', glossIt: 'un attimo' },
    ],
  },
  {
    id: 'pm-tech-sensor',
    itemId: 'tech-chuanganqi',
    domain: 'tech',
    scenarioIt: 'Hardware · Mercato di Huaqiangbei',
    patternName: 'Soggetto + 有没有 + Oggetto',
    translationIt: 'Questo sensore è disponibile in magazzino?',
    syntaxRuleIt:
      'La domanda alternativa 有没有 (c’è / non c’è) non richiede 吗 in fondo. 现货 (xiànhuò, pronto a magazzino) è termine chiave nei banchi di Huaqiangbei.',
    fullZh: '这个传感器有没有现货',
    fullPinyin: 'zhège chuángǎnqì yǒu méiyǒu xiànhuò',
    fullIpa: '/ʈʂɤ˥˩ kə tʂʰwan˧˥ kan˨˩˦ tɕʰi˥˩ jou̯˨˩˦ mei̯˧˥ jou̯˨˩˦ ɕjɛn˥˩ xwɔ˥˩/',
    blocks: [
      { id: 'b1', zh: '这个', pinyin: 'zhège', ipa: '/ʈʂɤ˥˩ kə/', glossIt: 'questo' },
      { id: 'b2', zh: '传感器', pinyin: 'chuángǎnqì', ipa: '/tʂʰwan˧˥ kan˨˩˦ tɕʰi˥˩/', glossIt: 'sensore' },
      { id: 'b3', zh: '有没有', pinyin: 'yǒu méiyǒu', ipa: '/jou̯˨˩˦ mei̯˧˥ jou̯˨˩˦/', glossIt: 'c’è o no' },
      { id: 'b4', zh: '现货', pinyin: 'xiànhuò', ipa: '/ɕjɛn˥˩ xwɔ˥˩/', glossIt: 'stock pronto' },
    ],
  },
  {
    id: 'pm-tech-defects',
    itemId: 'tech-buliangpin',
    domain: 'tech',
    scenarioIt: 'Hardware · Gestione scarti',
    patternName: 'Tema + 太 + Aggettivo + 了',
    translationIt: 'Questa batteria ha troppi pezzi difettosi.',
    syntaxRuleIt:
      'La struttura 太…了 (tài…le, "troppo") racchiude l’aggettivo 高 (alto, riferito al tasso) o 多 (molti), posizionandosi in chiusura di predicato.',
    fullZh: '这批电池不良品太多了',
    fullPinyin: 'zhèpī diànchí bùliángpǐn tài duō le',
    fullIpa: '/ʈʂɤ˥˩ pʰi˥ tjɛn˥˩ tʂʰʅ˧˥ pu˥˩ ljɑŋ˧˥ pʰin˨˩˦ tʰai̯˥˩ twɔ˥ lə/',
    blocks: [
      { id: 'b1', zh: '这批', pinyin: 'zhèpī', ipa: '/ʈʂɤ˥˩ pʰi˥/', glossIt: 'questo lotto' },
      { id: 'b2', zh: '电池', pinyin: 'diànchí', ipa: '/tjɛn˥˩ tʂʰʅ˧˥/', glossIt: 'batterie' },
      { id: 'b3', zh: '不良品', pinyin: 'bùliángpǐn', ipa: '/pu˥˩ ljɑŋ˧˥ pʰin˨˩˦/', glossIt: 'pezzi difettosi' },
      { id: 'b4', zh: '太多了', pinyin: 'tài duō le', ipa: '/tʰai̯˥˩ twɔ˥ lə/', glossIt: 'sono troppi' },
    ],
  },

  // CORE · Operativo quotidiano
  {
    id: 'pm-core-howmuch',
    itemId: 'core-duoshao',
    domain: 'core',
    scenarioIt: 'Base · Domande operative',
    patternName: 'Dimostrativo + Quantificatore + Nome + 多少钱',
    translationIt: 'Quanto costano questi tre pezzi in totale?',
    syntaxRuleIt:
      'L’avverbio 一共 (yígòng, "in totale") precede 多少钱 (quanto costa). Il quantificatore 件 (jiàn) collega il numero 三 (tre) al sostantivo.',
    fullZh: '这三件一共多少钱',
    fullPinyin: 'zhè sān jiàn yígòng duōshao qián',
    fullIpa: '/ʈʂɤ˥˩ san˥ tɕjɛn˥˩ i˧˥ kʊŋ˥˩ twɔ˥ ʂɑu̯ tɕʰjɛn˧˥/',
    blocks: [
      { id: 'b1', zh: '这三件', pinyin: 'zhè sān jiàn', ipa: '/ʈʂɤ˥˩ san˥ tɕjɛn˥˩/', glossIt: 'questi tre pezzi' },
      { id: 'b2', zh: '一共', pinyin: 'yígòng', ipa: '/i˧˥ kʊŋ˥˩/', glossIt: 'in totale' },
      { id: 'b3', zh: '多少钱', pinyin: 'duōshao qián', ipa: '/twɔ˥ ʂɑu̯ tɕʰjɛn˧˥/', glossIt: 'quanto costa?' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Generatori dinamici guidati dal dataset + coda SRS                  */
/* ------------------------------------------------------------------ */

function buildDistractorTonePatterns(target: readonly ToneNumber[]): ToneNumber[][] {
  const key = (p: readonly ToneNumber[]) => p.join('-');
  const seen = new Set<string>([key(target)]);
  const distractors: ToneNumber[][] = [];
  const tones: ToneNumber[] = [1, 2, 3, 4];

  // Confusione prioritaria per italofoni: 2↔3 e 1↔4
  const confusableSwap: Record<ToneNumber, ToneNumber[]> = {
    1: [4, 2, 3],
    2: [3, 1, 4],
    3: [2, 4, 1],
    4: [1, 3, 2],
    5: [4, 1, 2],
  };

  for (let pos = 0; pos < target.length && distractors.length < 3; pos += 1) {
    const orig = target[pos];
    if (!orig) continue;
    for (const alt of confusableSwap[orig]) {
      const candidate = [...target];
      candidate[pos] = alt;
      const k = key(candidate);
      if (!seen.has(k)) {
        seen.add(k);
        distractors.push(candidate);
        break;
      }
    }
  }

  let guard = 0;
  while (distractors.length < 3 && guard < 20) {
    guard += 1;
    const candidate = target.map((t, idx) =>
      idx === guard % target.length
        ? tones[(tones.indexOf(t === 5 ? 1 : t) + guard) % tones.length] ?? 1
        : t,
    );
    const k = key(candidate);
    if (!seen.has(k)) {
      seen.add(k);
      distractors.push(candidate);
    }
  }

  return distractors;
}

export function buildMinimalPairQuestions(params: {
  phonemes: readonly Phoneme[];
  lexicalItems: readonly LexicalItem[];
  dailyQueue?: readonly DailyQueueItem[];
  subtype?: MinimalPairSubtype | 'all';
  domain?: Domain | 'all';
  limit?: number;
  onlyItemIds?: readonly string[];
}): MinimalPairQuestion[] {
  const {
    phonemes,
    lexicalItems,
    dailyQueue = [],
    subtype = 'all',
    domain = 'all',
    limit = 8,
    onlyItemIds,
  } = params;

  const onlySet = onlyItemIds ? new Set(onlyItemIds) : null;
  const priorityIds = new Set(dailyQueue.map((q) => q.itemId));

  const consonantQuestions: MinimalPairQuestion[] = [];
  const tonalQuestions: MinimalPairQuestion[] = [];

  // 1. Coppie minime consonantiche/fonemiche reali da src/data/phonemes.ts
  if (subtype === 'all' || subtype === 'consonant') {
    const sortedPhonemes = [...phonemes].sort((a, b) => {
      const pA = priorityIds.has(a.id) ? 1 : 0;
      const pB = priorityIds.has(b.id) ? 1 : 0;
      return pB - pA;
    });

    for (const phoneme of sortedPhonemes) {
      if (onlySet && !onlySet.has(phoneme.id)) continue;
      // I fonemi sono trasversali a tutti i domini: mostrali sempre in modalità 'consonant'
      if (subtype === 'all' && domain !== 'all' && domain !== 'core' && !onlySet) {
        continue;
      }
      const contrast = phoneme.minimalPairContrast[0];
      if (!contrast) continue;

      const [sideA, sideB] = contrast.pair;
      const targetIndex = Math.random() < 0.5 ? 0 : 1;
      const target = targetIndex === 0 ? sideA : sideB;
      const other = targetIndex === 0 ? sideB : sideA;

      const options: MinimalPairOption[] = shuffleArray([
        {
          id: `${phoneme.id}-target`,
          label: target.hanzi ?? target.pinyin,
          ...(target.glossIt ? { sublabel: target.glossIt } : {}),
          ...(target.hanzi ? { hanzi: target.hanzi } : {}),
          pinyin: target.pinyin,
          ipa: target.ipa,
          isCorrect: true,
        },
        {
          id: `${phoneme.id}-contrast`,
          label: other.hanzi ?? other.pinyin,
          ...(other.glossIt ? { sublabel: other.glossIt } : {}),
          ...(other.hanzi ? { hanzi: other.hanzi } : {}),
          pinyin: other.pinyin,
          ipa: other.ipa,
          isCorrect: false,
        },
      ]);

      consonantQuestions.push({
        id: `mp-cons-${phoneme.id}-${targetIndex}`,
        subtype: 'consonant',
        itemId: phoneme.id,
        itemKind: 'phoneme',
        domain: 'core',
        instructionsIt:
          'Ascolta la sillaba e seleziona la parola corrispondente al suono che senti.',
        ttsText: target.hanzi ?? target.pinyin,
        ...(target.hanzi ? { targetHanzi: target.hanzi } : {}),
        targetPinyin: target.pinyin,
        targetIpa: target.ipa,
        ...(target.glossIt ? { targetMeaningIt: target.glossIt } : {}),
        contrastFeatureIt: `${phoneme.pinyin} (${phoneme.ipaStrict}) · ${contrast.distinctiveFeatureIt}`,
        explanationIt: contrast.noteIt ?? phoneme.tonguePositionIt,
        options,
      });
    }
  }

  // 2. Coppie minime tonali (classiche + generate dal lessico)
  if (subtype === 'all' || subtype === 'tone') {
    for (const seed of CLASSIC_TONAL_PAIRS) {
      if (domain !== 'all' && seed.domain !== domain && !onlySet) continue;
      if (onlySet && !onlySet.has(seed.itemId)) continue;

      const pick = Math.random() < 0.5 ? 0 : 1;
      const target = seed.sides[pick];
      const other = seed.sides[pick === 0 ? 1 : 0];

      const options: MinimalPairOption[] = shuffleArray([
        {
          id: `${seed.id}-t`,
          label: target.hanzi,
          sublabel: `${target.glossIt} · ${formatTonePatternLabel([target.tone])}`,
          hanzi: target.hanzi,
          pinyin: target.pinyin,
          ipa: target.ipa,
          tonePattern: [target.tone],
          isCorrect: true,
        },
        {
          id: `${seed.id}-d`,
          label: other.hanzi,
          sublabel: `${other.glossIt} · ${formatTonePatternLabel([other.tone])}`,
          hanzi: other.hanzi,
          pinyin: other.pinyin,
          ipa: other.ipa,
          tonePattern: [other.tone],
          isCorrect: false,
        },
      ]);

      tonalQuestions.push({
        id: `mp-tone-${seed.id}-${pick}`,
        subtype: 'tone',
        itemId: seed.itemId,
        itemKind: 'lexical',
        domain: seed.domain,
        instructionsIt:
          'Ascolta attentamente il contorno tonale e scegli la parola pronunciata.',
        ttsText: target.hanzi,
        targetHanzi: target.hanzi,
        targetPinyin: target.pinyin,
        targetIpa: target.ipa,
        targetMeaningIt: target.glossIt,
        targetTonePattern: [target.tone],
        contrastFeatureIt: seed.featureIt,
        explanationIt: seed.explanationIt,
        options,
      });
    }

    // Aggiungi discriminazione del pattern tonale su parole reali del lessico
    const filteredLexicon = lexicalItems
      .filter((item) => {
        if (onlySet) return onlySet.has(item.id);
        return domain === 'all' || item.domain === domain;
      })
      .filter((item) => item.tonePattern.length >= 1 && item.tonePattern.length <= 3)
      .sort((a, b) => {
        const pA = priorityIds.has(a.id) ? 1 : 0;
        const pB = priorityIds.has(b.id) ? 1 : 0;
        return pB - pA;
      });

    for (const item of filteredLexicon) {
      const distractors = buildDistractorTonePatterns(item.tonePattern);
      const options: MinimalPairOption[] = shuffleArray([
        {
          id: `${item.id}-tone-ok`,
          label: formatTonePatternLabel(item.tonePattern),
          sublabel: formatTonePatternLabel(item.tonePattern),
          pinyin: item.pinyin,
          ipa: item.ipaStrict,
          tonePattern: item.tonePattern,
          isCorrect: true,
        },
        ...distractors.slice(0, 2).map((pattern, dIdx) => ({
          id: `${item.id}-tone-dist-${dIdx}`,
          label: formatTonePatternLabel(pattern),
          sublabel: formatTonePatternLabel(pattern),
          pinyin: item.pinyin,
          ipa: `Pattern ${formatTonePatternLabel(pattern)}`,
          tonePattern: pattern,
          isCorrect: false,
        })),
      ]);

      tonalQuestions.push({
        id: `mp-lex-tone-${item.id}`,
        subtype: 'tone',
        itemId: item.id,
        itemKind: 'lexical',
        domain: item.domain,
        instructionsIt:
          'Ascolta la parola e identifica la sequenza di toni corretta.',
        ttsText: item.simplified,
        targetHanzi: item.simplified,
        targetPinyin: item.pinyin,
        targetIpa: item.ipaStrict,
        targetMeaningIt: item.meaningIt,
        targetTonePattern: item.tonePattern,
        contrastFeatureIt: `Sequenza tonale ${formatTonePatternLabel(item.tonePattern)}`,
        explanationIt: item.usageNoteIt || `${item.simplified} (${item.pinyin}) significa "${item.meaningIt}".`,
        options,
      });
    }
  }

  // Bilancia tonali e consonantiche quando subtype === 'all'
  if (subtype === 'consonant') return consonantQuestions.slice(0, limit);
  if (subtype === 'tone') return tonalQuestions.slice(0, limit);

  const mixed: MinimalPairQuestion[] = [];
  const shuffledCons = shuffleArray(consonantQuestions);
  const shuffledTone = shuffleArray(tonalQuestions);
  let ci = 0;
  let ti = 0;
  while (mixed.length < limit && (ci < shuffledCons.length || ti < shuffledTone.length)) {
    if (mixed.length % 2 === 0 && ci < shuffledCons.length) {
      const q = shuffledCons[ci++];
      if (q) mixed.push(q);
    } else if (ti < shuffledTone.length) {
      const q = shuffledTone[ti++];
      if (q) mixed.push(q);
    } else if (ci < shuffledCons.length) {
      const q = shuffledCons[ci++];
      if (q) mixed.push(q);
    }
  }
  return mixed;
}

/* ------------------------------------------------------------------ */
/* RadicalBuilderDrill generator                                       */
/* ------------------------------------------------------------------ */

export function buildRadicalBuilderQuestions(params: {
  lexicalItems: readonly LexicalItem[];
  dailyQueue?: readonly DailyQueueItem[];
  domain?: Domain | 'all';
  limit?: number;
  onlyItemIds?: readonly string[];
}): RadicalBuilderQuestion[] {
  const {
    lexicalItems,
    dailyQueue = [],
    domain = 'all',
    limit = 6,
    onlyItemIds,
  } = params;

  const onlySet = onlyItemIds ? new Set(onlyItemIds) : null;
  const priorityIds = new Set(dailyQueue.map((q) => q.itemId));

  // Raccogli tutti i radicali e i fonetici disponibili dal lessico + canonici
  const radicalMap = new Map<string, string>();
  for (const r of CANONICAL_RADICALS) {
    radicalMap.set(r.glyph, r.meaningIt);
  }
  const phoneticPool = new Set<string>(CANONICAL_PHONETICS);

  for (const item of lexicalItems) {
    for (const part of item.breakdown) {
      if (part.radical && part.radicalMeaningIt) {
        radicalMap.set(part.radical, part.radicalMeaningIt);
      }
      if (part.phoneticComponent) {
        phoneticPool.add(part.phoneticComponent);
      }
    }
  }

  const allRadicals: RadicalOption[] = Array.from(radicalMap.entries()).map(
    ([glyph, meaningIt]) => ({ glyph, meaningIt }),
  );
  const allPhonetics = Array.from(phoneticPool);

  interface CandidateChar {
    item: LexicalItem;
    part: CharacterBreakdown;
    score: number;
  }

  const seenChars = new Set<string>();
  const candidates: CandidateChar[] = [];

  for (const item of lexicalItems) {
    if (onlySet && !onlySet.has(item.id)) continue;
    if (!onlySet && domain !== 'all' && item.domain !== domain) continue;

    for (const part of item.breakdown) {
      if (seenChars.has(part.char)) continue;
      seenChars.add(part.char);

      // Dai precedenza ai composti fono-semantici (radicale + componente fonetico) e agli item SRS
      const score =
        (priorityIds.has(item.id) ? 40 : 0) +
        (part.phoneticComponent ? 30 : 5) +
        Math.random() * 10;

      candidates.push({ item, part, score });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  return candidates.slice(0, limit).map(({ item, part }) => {
    const correctRadicalOpt: RadicalOption = {
      glyph: part.radical,
      meaningIt: part.radicalMeaningIt,
    };

    const distractorRadicals = shuffleArray(
      allRadicals.filter(
        (r) =>
          r.glyph !== part.radical &&
          r.meaningIt.toLowerCase() !== part.radicalMeaningIt.toLowerCase(),
      ),
    ).slice(0, 3);

    const radicalOptions = shuffleArray([correctRadicalOpt, ...distractorRadicals]);

    let phoneticOptions: string[] = [];
    if (part.phoneticComponent) {
      const distPhon = shuffleArray(
        allPhonetics.filter(
          (p) =>
            p !== part.phoneticComponent &&
            p !== part.radical &&
            p !== part.char,
        ),
      ).slice(0, 3);
      phoneticOptions = shuffleArray([part.phoneticComponent, ...distPhon]);
    }

    const isSingleCharWord = item.simplified.length === 1;

    return {
      id: `rad-${item.id}-${part.char}`,
      itemId: item.id,
      domain: item.domain,
      char: part.char,
      pinyin: part.pinyin,
      ipa: part.ipa,
      meaningIt: isSingleCharWord
        ? item.meaningIt
        : `${part.radicalMeaningIt} · componente in "${item.meaningIt}"`,
      ...(!isSingleCharWord
        ? {
            wordContextZh: item.simplified,
            wordContextMeaningIt: item.meaningIt,
          }
        : {}),
      strokeCount: part.strokeCount,
      semanticNoteIt: part.semanticNoteIt,
      correctRadical: part.radical,
      correctRadicalMeaningIt: part.radicalMeaningIt,
      correctPhoneticComponent: part.phoneticComponent,
      radicalOptions,
      phoneticOptions,
    };
  });
}

/* ------------------------------------------------------------------ */
/* PatternMatrixDrill generator                                        */
/* ------------------------------------------------------------------ */

export function buildPatternMatrixQuestions(params: {
  domain?: Domain | 'all';
  limit?: number;
  onlyItemIds?: readonly string[];
}): PatternMatrixQuestion[] {
  const { domain = 'all', limit = 6, onlyItemIds } = params;
  const onlySet = onlyItemIds ? new Set(onlyItemIds) : null;

  const filtered = OPERATIONAL_PATTERN_MATRICES.filter((q) => {
    if (onlySet) return onlySet.has(q.itemId) || onlySet.has(q.id);
    return domain === 'all' || q.domain === domain;
  });

  return shuffleArray(filtered).slice(0, limit);
}
