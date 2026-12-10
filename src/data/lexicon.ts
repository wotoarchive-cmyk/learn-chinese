import type { LexicalItem } from '../types/curriculum';

/**
 * Database lessicale di Shenzhen (63 voci rigorose):
 * - `core`     (18 voci): verbi operativi, negazioni, numeri, classificatori, domande chiave.
 * - `food`     (17 voci): materie prime, allergeni, 4 metodi di cottura, comande e prestiti cantonesi di Shenzhen.
 * - `business` (14 voci): sourcing, preventivo, MOQ, campioni, lead time, fapiao, caparra e trattativa.
 * - `tech`     (14 voci): elettronica, PCBA/SMT, batterie, QC, difetti e gergo ibrido di Huaqiangbei / fabbriche di Bao'an.
 *
 * Convenzioni fonetiche:
 * - `ipaStrict` sulla voce applica i sandhi tonali obbligatori nella forma di citazione
 *   (3°+3° -> /˧˥ ... ˨˩˦/, mezzo terzo /˨˩/ davanti a T1/T2/T4/T5, sandhi di 不 e 一).
 * - `breakdown[].ipa` riporta il tono lessicale sottostante del singolo carattere senza sandhi.
 */
export const lexicon: LexicalItem[] = [
  /* ================================================================== */
  /* CORE (16 voci)                                                     */
  /* ================================================================== */
  {
    id: 'core-yao',
    simplified: '要',
    pinyin: 'yào',
    pinyinNumeric: 'yao4',
    ipaStrict: '/jɑu̯˥˩/',
    tonePattern: [4],
    domain: 'core',
    register: 'standard',
    meaningIt: 'volere / ordinare / occorrere',
    meaningEn: 'to want / to order / to need',
    breakdown: [
      {
        char: '要',
        pinyin: 'yào',
        ipa: '/jɑu̯˥˩/',
        radical: '覀',
        radicalMeaningIt: 'coprire / ovest',
        strokeCount: 9,
        semanticNoteIt:
          'Antico pittogramma di due mani sui fianchi (vita, oggi 腰): dal senso di "punto essenziale" è passato a "volere, esigere".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Verbo più diretto e universale a Shenzhen sia per ordinare piatti al ristorante ("我要这个" wǒ yào zhège) sia per richiedere stock o componenti a Huaqiangbei. Nella forma negativa di volontà si usa "不要" (bú yào, "non voglio / non mettere").',
    examples: [
      {
        zh: '我要两份牛肉面，不要辣。',
        pinyin: 'Wǒ yào liǎng fèn niúròumiàn, bú yào là.',
        ipa: '/wo˨˩ jɑu̯˥˩ ljɑŋ˨˩ fən˥˩ njou̯˧˥ ɻou̯˥˩ mjɛn˥˩ | pu˧˥ jɑu̯˥˩ la˥˩/',
        it: 'Vorrei due porzioni di spaghetti con manzo, senza piccante.',
      },
      {
        zh: '这批货我们要五百件。',
        pinyin: 'Zhè pī huò wǒmen yào wǔbǎi jiàn.',
        ipa: '/ʈʂɤ˥˩ pʰi˥ xwo˥˩ wo˨˩ mən jɑu̯˥˩ u˧˥ pai̯˨˩ tɕjɛn˥˩/',
        it: 'Di questo lotto di merce ce ne occorrono cinquecento pezzi.',
      },
    ],
  },
  {
    id: 'core-you',
    simplified: '有',
    pinyin: 'yǒu',
    pinyinNumeric: 'you3',
    ipaStrict: '/jou̯˨˩˦/',
    tonePattern: [3],
    domain: 'core',
    register: 'standard',
    meaningIt: 'avere / esserci (disponibilità)',
    meaningEn: 'to have / there is',
    breakdown: [
      {
        char: '有',
        pinyin: 'yǒu',
        ipa: '/jou̯˨˩˦/',
        radical: '月',
        radicalMeaningIt: 'carne / luna',
        strokeCount: 6,
        semanticNoteIt:
          'Una mano (ナ) che tiene un pezzo di carne (月/肉): immagine concreta del possedere e dell’abbondanza.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'ATTENZIONE ASSOLUTA: "有" si nega ESCLUSIVAMENTE con "没" (没有 méiyǒu, "non avere / non c’è"), MAI con "不"! A Huaqiangbei "有现货吗？" (Yǒu xiànhuò ma?, "Avete stock pronto?") è la prima frase di ogni trattativa.',
    examples: [
      {
        zh: '请问，这款芯片有现货吗？',
        pinyin: 'Qǐngwèn, zhè kuǎn xīnpiàn yǒu xiànhuò ma?',
        ipa: '/tɕʰiŋ˨˩ wən˥˩ | ʈʂɤ˥˩ kʰwan˨˩ ɕin˥ pʰjɛn˥˩ jou̯˨˩ ɕjɛn˥˩ xwo˥˩ ma/',
        it: 'Scusi, questo modello di chip è disponibile a magazzino?',
      },
      {
        zh: '这道菜里面有花生吗？',
        pinyin: 'Zhè dào cài lǐmiàn yǒu huāshēng ma?',
        ipa: '/ʈʂɤ˥˩ tɑu̯˥˩ tsʰai̯˥˩ li˨˩ mjɛn˥˩ jou̯˨˩ xwa˥ ʂəŋ˥ ma/',
        it: 'Dentro questo piatto ci sono arachidi?',
      },
    ],
  },
  {
    id: 'core-shi',
    simplified: '是',
    pinyin: 'shì',
    pinyinNumeric: 'shi4',
    ipaStrict: '/ʂʅ˥˩/',
    tonePattern: [4],
    domain: 'core',
    register: 'standard',
    meaningIt: 'essere / esatto',
    meaningEn: 'to be / yes (correct)',
    breakdown: [
      {
        char: '是',
        pinyin: 'shì',
        ipa: '/ʂʅ˥˩/',
        radical: '日',
        radicalMeaningIt: 'sole / giorno',
        strokeCount: 9,
        semanticNoteIt:
          'Il sole allo zenit (日) sopra il piede dritto (正): ciò che è retto, vero, dunque la copula affermativa "essere".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Collega due sostantivi ("我是采购" Wǒ shì cǎigòu, "Sono il buyer"), ma NON si usa davanti agli aggettivi semplici (non si dice *我是好, bensì 我很好). Pronuncia la vocale apicale retroflessa /ʅ/ tenendo la lingua alta dopo /ʂ/.',
    examples: [
      {
        zh: '这个报价是含税的吗？',
        pinyin: 'Zhège bàojià shì hánshuì de ma?',
        ipa: '/ʈʂɤ˥˩ kɤ pɑu̯˥˩ tɕja˥˩ ʂʅ˥˩ xan˧˥ ʂwei̯˥˩ tə ma/',
        it: 'Questo preventivo è comprensivo di IVA?',
      },
      {
        zh: '是的，我们工厂在深圳宝安。',
        pinyin: 'Shì de, wǒmen gōngchǎng zài Shēnzhèn Bǎo’ān.',
        ipa: '/ʂʅ˥˩ tə | wo˨˩ mən kʊŋ˥ ʈʂʰɑŋ˨˩ tsai̯˥˩ ʂən˥ ʈʂən˥˩ pɑu̯˨˩ an˥/',
        it: 'Esatto, la nostra fabbrica si trova a Bao’an, Shenzhen.',
      },
    ],
  },
  {
    id: 'core-chi',
    simplified: '吃',
    pinyin: 'chī',
    pinyinNumeric: 'chi1',
    ipaStrict: '/ʈʂʰʅ˥/',
    tonePattern: [1],
    domain: 'core',
    register: 'standard',
    meaningIt: 'mangiare',
    meaningEn: 'to eat',
    breakdown: [
      {
        char: '吃',
        pinyin: 'chī',
        ipa: '/ʈʂʰʅ˥/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 6,
        semanticNoteIt:
          'Composto fono-semantico con il radicale della bocca (口) a sinistra e la componente fonetica 乞 (qǐ) a destra.',
        phoneticComponent: '乞',
      },
    ],
    usageNoteIt:
      'Usato anche per esprimere tolleranza o restrizioni alimentari: "我不吃麸质" (non mangio glutine), "我不能吃辣" (non posso mangiare piccante). Nel Guangdong sentirai anche il cantonese "食饭" (sik6 faan6) nelle insegne tradizionali.',
    examples: [
      {
        zh: '我不能吃花生，会过敏。',
        pinyin: 'Wǒ bù néng chī huāshēng, huì guòmǐn.',
        ipa: '/wo˨˩ pu˥˩ nəŋ˧˥ ʈʂʰʅ˥ xwa˥ ʂəŋ˥ | xwei̯˥˩ kwo˥˩ min˨˩˦/',
        it: 'Non posso mangiare arachidi, mi provocano allergia.',
      },
      {
        zh: '你在深圳吃过早茶吗？',
        pinyin: 'Nǐ zài Shēnzhèn chīguo zǎochá ma?',
        ipa: '/ni˨˩ tsai̯˥˩ ʂən˥ ʈʂən˥˩ ʈʂʰʅ˥ kwo tsɑu̯˨˩ ʈʂʰa˧˥ ma/',
        it: 'Hai mai fatto il dim sum mattutino (zǎochá) a Shenzhen?',
      },
    ],
  },
  {
    id: 'core-bu',
    simplified: '不',
    pinyin: 'bù',
    pinyinNumeric: 'bu4',
    ipaStrict: '/pu˥˩/',
    tonePattern: [4],
    domain: 'core',
    register: 'standard',
    meaningIt: 'non (negazione presente, abituale o intenzionale)',
    meaningEn: 'not / no',
    breakdown: [
      {
        char: '不',
        pinyin: 'bù',
        ipa: '/pu˥˩/',
        radical: '一',
        radicalMeaningIt: 'uno / tratto orizzontale',
        strokeCount: 4,
        semanticNoteIt:
          'Calice di un fiore o uccello che vola verso il cielo (一) senza scendere: prestato fin dalle ossa oracolari per la negazione.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'REGOLA DI SANDHI OBBLIGATORIA: "不" è 4° tono (bù /pu˥˩/) davanti a 1°, 2° e 3° tono, ma sale al 2° tono (bú /pu˧˥/) davanti a un altro 4° tono! Es. 不是 -> bú shì, 不要 -> bú yào, 不辣 -> bú là.',
    examples: [
      {
        zh: '这个价格不含税，也不含运费。',
        pinyin: 'Zhège jiàgé bù hánshuì, yě bù hán yùnfèi.',
        ipa: '/ʈʂɤ˥˩ kɤ tɕja˥˩ kɤ˧˥ pu˥˩ xan˧˥ ʂwei̯˥˩ | jɛ˨˩ pu˥˩ xan˧˥ yn˥˩ fei̯˥˩/',
        it: 'Questo prezzo non include le tasse e non include nemmeno il trasporto.',
      },
      {
        zh: '不好意思，我不吃辣。',
        pinyin: 'Bù hǎoyìsi, wǒ bù chī là.',
        ipa: '/pu˥˩ xɑu̯˨˩ i˥˩ sɿ | wo˨˩ pu˥˩ ʈʂʰʅ˥ la˥˩/',
        it: 'Mi scusi, io non mangio piccante.',
      },
    ],
  },
  {
    id: 'core-mei',
    simplified: '没',
    pinyin: 'méi',
    pinyinNumeric: 'mei2',
    ipaStrict: '/mei̯˧˥/',
    tonePattern: [2],
    domain: 'core',
    register: 'standard',
    meaningIt: 'non avere / non (per azioni passate o stock assente)',
    meaningEn: 'not have / did not',
    breakdown: [
      {
        char: '没',
        pinyin: 'méi',
        ipa: '/mei̯˧˥/',
        radical: '氵',
        radicalMeaningIt: 'acqua',
        strokeCount: 7,
        semanticNoteIt:
          'Acqua (氵) e vortice in cui una mano si immerge (殁/殳): originariamente "affondare, scomparire" (mò), poi specializzato come negazione d’esistenza (méi).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Usa "没" (o la forma piena "没有") in due casi precisi: 1) negare il possesso/disponibilità ("没货" méi huò = esaurito/out of stock); 2) negare che un’azione sia già avvenuta ("还没发货" hái méi fāhuò = non è ancora stato spedito).',
    examples: [
      {
        zh: '这款传感器今天没货了。',
        pinyin: 'Zhè kuǎn chuángǎnqì jīntiān méi huò le.',
        ipa: '/ʈʂɤ˥˩ kʰwan˨˩ ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ tɕin˥ tʰjɛn˥ mei̯˧˥ xwo˥˩ lə/',
        it: 'Questo modello di sensore oggi è esaurito.',
      },
      {
        zh: '样品我还没收到。',
        pinyin: 'Yàngpǐn wǒ hái méi shōudào.',
        ipa: '/jɑŋ˥˩ pʰin˨˩ wo˨˩ xai̯˧˥ mei̯˧˥ ʂou̯˥ tɑu̯˥˩/',
        it: 'Non ho ancora ricevuto il campione.',
      },
    ],
  },
  {
    id: 'core-yi',
    simplified: '一',
    pinyin: 'yī',
    pinyinNumeric: 'yi1',
    ipaStrict: '/i˥/',
    tonePattern: [1],
    domain: 'core',
    register: 'standard',
    meaningIt: 'uno / un po’ (in 一点 / 一下)',
    meaningEn: 'one / a bit (in compounds)',
    breakdown: [
      {
        char: '一',
        pinyin: 'yī',
        ipa: '/i˥/',
        radical: '一',
        radicalMeaningIt: 'uno / tratto orizzontale',
        strokeCount: 1,
        semanticNoteIt:
          'Ideogramma numerico puro: un singolo tratto orizzontale tracciato da sinistra a destra.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'SANDHI DI 一: resta 1° tono (yī /i˥/) quando conti o nei numeri di serie/telefono (spesso letto yāo /jɑu̯˥/ al telefono per non confonderlo con 七 qī!). Diventa 2° tono (yí /i˧˥/) davanti a 4° tono (一件 yí jiàn, 一下 yíxià) e 4° tono (yì /i˥˩/) davanti a 1°, 2°, 3° tono (一批 yì pī, 一百 yìbǎi).',
    examples: [
      {
        zh: '请先给我发一个样品看一下。',
        pinyin: 'Qǐng xiān gěi wǒ fā yí gè yàngpǐn kàn yíxià.',
        ipa: '/tɕʰiŋ˨˩ ɕjɛn˥ kei̯˧˥ wo˨˩ fa˥ i˧˥ kɤ˥˩ jɑŋ˥˩ pʰin˨˩ kʰan˥˩ i˧˥ ɕja˥˩/',
        it: 'Per favore inviami prima un campione per darci un’occhiata.',
      },
      {
        zh: '第一批货下周一发。',
        pinyin: 'Dì-yī pī huò xià zhōuyī fā.',
        ipa: '/ti˥˩ i˥ pʰi˥ xwo˥˩ ɕja˥˩ ʈʂou̯˥ i˥ fa˥/',
        it: 'Il primo lotto di merce parte lunedì prossimo.',
      },
    ],
  },
  {
    id: 'core-liang',
    simplified: '两',
    pinyin: 'liǎng',
    pinyinNumeric: 'liang3',
    ipaStrict: '/ljɑŋ˨˩˦/',
    tonePattern: [3],
    domain: 'core',
    register: 'standard',
    meaningIt: 'due (con classificatori e quantità)',
    meaningEn: 'two (before classifiers)',
    breakdown: [
      {
        char: '两',
        pinyin: 'liǎng',
        ipa: '/ljɑŋ˨˩˦/',
        radical: '一',
        radicalMeaningIt: 'uno / tratto orizzontale',
        strokeCount: 7,
        semanticNoteIt:
          'Rappresentava una bilancia a due piatti simmetrici o una coppia di redini: indica una coppia concreta di unità.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Davanti a qualsiasi classificatore (两个 liǎng gè, 两块 liǎng kuài, 两件 liǎng jiàn, 两百 liǎngbǎi) devi usare SEMPRE "两" e mai "二" (èr)! "二" si usa per contare in astratto (1, 2, 3), nei decimali (0.2), nelle date e nei numeri civici/di stanza.',
    examples: [
      {
        zh: '打样大概需要两天时间。',
        pinyin: 'Dǎyàng dàgài xūyào liǎng tiān shíjiān.',
        ipa: '/ta˨˩ jɑŋ˥˩ ta˥˩ kai̯˥˩ ɕy˥ jɑu̯˥˩ ljɑŋ˨˩ tʰjɛn˥ ʂʅ˧˥ tɕjɛn˥/',
        it: 'La realizzazione dei prototipi richiede circa due giorni.',
      },
      {
        zh: '麻烦给我两碗米饭。',
        pinyin: 'Máfan gěi wǒ liǎng wǎn mǐfàn.',
        ipa: '/ma˧˥ fan kei̯˧˥ wo˨˩ ljɑŋ˧˥ wan˨˩ mi˨˩ fan˥˩/',
        it: 'Per cortesia mi porti due ciotole di riso.',
      },
    ],
  },
  {
    id: 'core-shi-num',
    simplified: '十',
    pinyin: 'shí',
    pinyinNumeric: 'shi2',
    ipaStrict: '/ʂʅ˧˥/',
    tonePattern: [2],
    domain: 'core',
    register: 'standard',
    meaningIt: 'dieci',
    meaningEn: 'ten',
    breakdown: [
      {
        char: '十',
        pinyin: 'shí',
        ipa: '/ʂʅ˧˥/',
        radical: '十',
        radicalMeaningIt: 'dieci',
        strokeCount: 2,
        semanticNoteIt:
          'Incrocio tra l’asse est-ovest (一) e nord-sud (丨): la totalità delle direzioni, simbolo del numero dieci.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Attenzione massima a Shenzhen nei mercati di Huaqiangbei: molti commercianti del Sud pronunciano "十" (shí /ʂʅ˧˥/) senza retroflessione, quasi [sɿ˧˥], avvicinandolo pericolosamente a "四" (sì /sɿ˥˩/, quattro)! Fissa l’attenzione sul TONO (2° ascendente per 10, 4° discendente secco per 4) e usa sempre i gesti cinesi delle dita o la calcolatrice.',
    examples: [
      {
        zh: '单价十四块，四十件起订。',
        pinyin: 'Dānjià shísì kuài, sìshí jiàn qǐdìng.',
        ipa: '/tan˥ tɕja˥˩ ʂʅ˧˥ sɿ˥˩ kʰwai̯˥˩ | sɿ˥˩ ʂʅ˧˥ tɕjɛn˥˩ tɕʰi˨˩ tiŋ˥˩/',
        it: 'Prezzo unitario 14 yuan, ordine minimo da 40 pezzi.',
      },
      {
        zh: '交货期是十到十五天。',
        pinyin: 'Jiāohuòqī shì shí dào shíwǔ tiān.',
        ipa: '/tɕjɑu̯˥ xwo˥˩ tɕʰi˥ ʂʅ˥˩ ʂʅ˧˥ tɑu̯˥˩ ʂʅ˧˥ u˨˩ tʰjɛn˥/',
        it: 'Il tempo di consegna è tra dieci e quindici giorni.',
      },
    ],
  },
  {
    id: 'core-bai',
    simplified: '百',
    pinyin: 'bǎi',
    pinyinNumeric: 'bai3',
    ipaStrict: '/pai̯˨˩˦/',
    tonePattern: [3],
    domain: 'core',
    register: 'standard',
    meaningIt: 'cento',
    meaningEn: 'hundred',
    breakdown: [
      {
        char: '百',
        pinyin: 'bǎi',
        ipa: '/pai̯˨˩˦/',
        radical: '白',
        radicalMeaningIt: 'bianco',
        strokeCount: 6,
        semanticNoteIt:
          'Tratto numerico superiore (一) unito alla componente fonetica 白 (bái): indica il centinaio.',
        phoneticComponent: '白',
      },
    ],
    usageNoteIt:
      'A differenza dell’italiano "cento", in cinese vuole SEMPRE il numero davanti: "一百" (yìbǎi = 100), "两百" o "二百" (liǎngbǎi / èrbǎi = 200). Nel parlato rapido d’affari "一百五" (yìbǎi wǔ) sottintende le decine = 150 (NON 105, che si dice obbligatoriamente "一百零五" yìbǎi líng wǔ)!',
    examples: [
      {
        zh: '最低订货量是五百个。',
        pinyin: 'Zuìdī dìnghuòliàng shì wǔbǎi gè.',
        ipa: '/tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩ ʂʅ˥˩ u˧˥ pai̯˨˩ kɤ˥˩/',
        it: 'Il quantitativo minimo d’ordine (MOQ) è di cinquecento unità.',
      },
      {
        zh: '这顿早茶一共两百三十块。',
        pinyin: 'Zhè dùn zǎochá yígòng liǎngbǎi sānshí kuài.',
        ipa: '/ʈʂɤ˥˩ twən˥˩ tsɑu̯˨˩ ʈʂʰa˧˥ i˧˥ kʊŋ˥˩ ljɑŋ˧˥ pai̯˨˩ san˥ ʂʅ˧˥ kʰwai̯˥˩/',
        it: 'Questo pranzo dim sum viene in totale duecentotrenta yuan.',
      },
    ],
  },
  {
    id: 'core-ge',
    simplified: '个',
    pinyin: 'gè',
    pinyinNumeric: 'ge4',
    ipaStrict: '/kɤ˥˩/',
    tonePattern: [4],
    domain: 'core',
    register: 'standard',
    meaningIt: 'classificatore generale (unità, persone, elementi)',
    meaningEn: 'general classifier (unit, piece)',
    breakdown: [
      {
        char: '个',
        pinyin: 'gè',
        ipa: '/kɤ˥˩/',
        radical: '人',
        radicalMeaningIt: 'persona',
        strokeCount: 3,
        semanticNoteIt:
          'Forma semplificata di 個/箇 (una singola canna di bambù): contrassegna una singola unità discreta.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'In cinese un numero o un dimostrativo (这 zhè, 那 nà) NON può toccare direttamente il sostantivo: serve sempre un classificatore in mezzo! Nel parlato naturale "个" perde quasi sempre il tono pieno diventando neutro (/kə/, es. 三个 sān ge, 这个 zhège).',
    examples: [
      {
        zh: '这个接口是Type-C的。',
        pinyin: 'Zhège jiēkǒu shì Type-C de.',
        ipa: '/ʈʂɤ˥˩ kə tɕjɛ˥ kʰou̯˨˩ ʂʅ˥˩ tʰai̯pʰ sɿ tə/',
        it: 'Questa porta è di tipo USB Type-C.',
      },
      {
        zh: '我们三个人，坐那边可以吗？',
        pinyin: 'Wǒmen sān ge rén, zuò nàbiān kěyǐ ma?',
        ipa: '/wo˨˩ mən san˥ kə ɻən˧˥ | tswo˥˩ na˥˩ pjɛn˥ kʰɤ˧˥ i˨˩ ma/',
        it: 'Siamo in tre, possiamo sederci da quella parte?',
      },
    ],
  },
  {
    id: 'core-kuai',
    simplified: '块',
    pinyin: 'kuài',
    pinyinNumeric: 'kuai4',
    ipaStrict: '/kʰwai̯˥˩/',
    tonePattern: [4],
    domain: 'core',
    register: 'shenzhen-colloquial',
    meaningIt: 'yuan (RMB parlato) / pezzo o blocco',
    meaningEn: 'yuan (spoken RMB) / piece, chunk',
    breakdown: [
      {
        char: '块',
        pinyin: 'kuài',
        ipa: '/kʰwai̯˥˩/',
        radical: '土',
        radicalMeaningIt: 'terra',
        strokeCount: 7,
        semanticNoteIt:
          'Zolla di terra (土) + componente fonetica 夬 (guài): pezzo solido, modulo (es. una scheda PCB) e unità monetaria parlata.',
        phoneticComponent: '夬',
      },
    ],
    usageNoteIt:
      'Doppio ruolo indispensabile a Shenzhen: 1) nel parlato quotidiano sostituisce sempre "元" (yuán, riservato a menu scritti e contratti): "五十块" = 50 RMB; 2) come classificatore tecnico si usa per schede elettroniche, schermi e batterie ("一块主板" yí kuài zhǔbǎn, "一块电池" yí kuài diànchí)!',
    examples: [
      {
        zh: '这块主板单价八十五块。',
        pinyin: 'Zhè kuài zhǔbǎn dānjià bāshíwǔ kuài.',
        ipa: '/ʈʂɤ˥˩ kʰwai̯˥˩ ʈʂu˧˥ pan˨˩ tan˥ tɕja˥˩ pa˥ ʂʅ˧˥ u˨˩ kʰwai̯˥˩/',
        it: 'Questa scheda madre ha un prezzo unitario di ottantacinque yuan.',
      },
      {
        zh: '凉茶十块钱一杯。',
        pinyin: 'Liángchá shí kuài qián yì bēi.',
        ipa: '/ljɑŋ˧˥ ʈʂʰa˧˥ ʂʅ˧˥ kʰwai̯˥˩ tɕʰjɛn˧˥ i˥˩ pei̯˥/',
        it: 'La tisana cantonese costa dieci yuan al bicchiere.',
      },
    ],
  },
  {
    id: 'core-jian',
    simplified: '件',
    pinyin: 'jiàn',
    pinyinNumeric: 'jian4',
    ipaStrict: '/tɕjɛn˥˩/',
    tonePattern: [4],
    domain: 'core',
    register: 'standard',
    meaningIt: 'classificatore per articoli, colli, componenti o pratiche',
    meaningEn: 'classifier for items, packages, garments, matters',
    breakdown: [
      {
        char: '件',
        pinyin: 'jiàn',
        ipa: '/tɕjɛn˥˩/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 6,
        semanticNoteIt:
          'Una persona (亻) accanto a un bovino (牛): dividere e contare i singoli capi o pezzi di una fornitura.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Classificatore standard nella logistica, nell’e-commerce e nelle fabbriche di Shenzhen per contare pezzi prodotti ("一千件" = 1.000 pcs) o colli spediti con SF Express (顺丰). Compare anche in "硬件" (yìngjiàn, hardware) e "配件" (pèijiàn, accessori/ricambi).',
    examples: [
      {
        zh: '一千件以上可以打九折。',
        pinyin: 'Yìqiān jiàn yǐshàng kěyǐ dǎ jiǔzhé.',
        ipa: '/i˥˩ tɕʰjɛn˥ tɕjɛn˥˩ i˨˩ ʂɑŋ˥˩ kʰɤ˧˥ i˨˩ ta˧˥ tɕjou̯˨˩ ʈʂɤ˧˥/',
        it: 'Sopra i mille pezzi possiamo applicare il dieci per cento di sconto.',
      },
      {
        zh: '顺丰今天发了三件样品。',
        pinyin: 'Shùnfēng jīntiān fāle sān jiàn yàngpǐn.',
        ipa: '/ʂwən˥˩ fəŋ˥ tɕin˥ tʰjɛn˥ fa˥ lə san˥ tɕjɛn˥˩ jɑŋ˥˩ pʰin˨˩˦/',
        it: 'Oggi con SF Express abbiamo spedito tre colli di campioni.',
      },
    ],
  },
  {
    id: 'core-pi',
    simplified: '批',
    pinyin: 'pī',
    pinyinNumeric: 'pi1',
    ipaStrict: '/pʰi˥/',
    tonePattern: [1],
    domain: 'core',
    register: 'standard',
    meaningIt: 'lotto / partita di merce (classificatore collettivo)',
    meaningEn: 'batch / lot / shipment',
    breakdown: [
      {
        char: '批',
        pinyin: 'pī',
        ipa: '/pʰi˥/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 7,
        semanticNoteIt:
          'Mano (扌) + componente fonetica 比 (bǐ): originariamente vagliare/annotare un documento ufficiale, da cui "approvare" e "partita/lotto approvato".',
        phoneticComponent: '比',
      },
    ],
    usageNoteIt:
      'Parola chiave nel controllo qualità e negli ordini B2B a Shenzhen: "这批货" (zhè pī huò = questo lotto di produzione), "分批交货" (fēnpī jiāohuò = consegna scaglionata in più lotti), "批发" (pīfā = vendita all’ingrosso). Ricorda la forte aspirazione iniziale /pʰ/!',
    examples: [
      {
        zh: '这批电池的质检报告出来了吗？',
        pinyin: 'Zhè pī diànchí de zhìjiǎn bàogào chūlái le ma?',
        ipa: '/ʈʂɤ˥˩ pʰi˥ tjɛn˥˩ ʈʂʰʅ˧˥ tə ʈʂʅ˥˩ tɕjɛn˨˩ pɑu̯˥˩ kɑu̯˥˩ ʈʂʰu˥ lai̯˧˥ lə ma/',
        it: 'È già uscito il report di controllo qualità di questo lotto di batterie?',
      },
      {
        zh: '我们可以分两批发货。',
        pinyin: 'Wǒmen kěyǐ fēn liǎng pī fāhuò.',
        ipa: '/wo˨˩ mən kʰɤ˧˥ i˨˩ fən˥ ljɑŋ˨˩ pʰi˥ fa˥ xwo˥˩/',
        it: 'Possiamo dividere la spedizione in due lotti.',
      },
    ],
  },
  {
    id: 'core-duoshao',
    simplified: '多少',
    pinyin: 'duōshao',
    pinyinNumeric: 'duo1shao5',
    ipaStrict: '/two˥ ʂɑu̯/',
    tonePattern: [1, 5],
    domain: 'core',
    register: 'standard',
    meaningIt: 'quanto / quanti',
    meaningEn: 'how much / how many',
    breakdown: [
      {
        char: '多',
        pinyin: 'duō',
        ipa: '/two˥/',
        radical: '夕',
        radicalMeaningIt: 'sera',
        strokeCount: 6,
        semanticNoteIt:
          'Raddoppiamento dell’antico segno della carne (夕/肉): pezzi accumulati in grande quantità ("molto").',
        phoneticComponent: null,
      },
      {
        char: '少',
        pinyin: 'shǎo',
        ipa: '/ʂɑu̯˨˩˦/',
        radical: '小',
        radicalMeaningIt: 'piccolo',
        strokeCount: 4,
        semanticNoteIt:
          'Derivato da 小 ("piccolo") con un tratto obliquo aggiuntivo che sottrae: "poco". L’unione degli opposti "molto-poco" significa "quanto?".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'In mandarino il pronome interrogativo resta esattamente nella posizione in cui andrà la risposta, SENZA invertire la frase: "多少钱？" (Duōshao qián? = Quanti soldi?), "最低订货量是多少？" (L’MOQ è quanto?). Il classificatore dopo 多少 è facoltativo.',
    examples: [
      {
        zh: '这个芯片一千片多少钱？',
        pinyin: 'Zhège xīnpiàn yìqiān piàn duōshao qián?',
        ipa: '/ʈʂɤ˥˩ kə ɕin˥ pʰjɛn˥˩ i˥˩ tɕʰjɛn˥ pʰjɛn˥˩ two˥ ʂɑu̯ tɕʰjɛn˧˥/',
        it: 'Quanto costano mille pezzi di questo chip?',
      },
      {
        zh: '你们的不良品率大概是多少？',
        pinyin: 'Nǐmen de bùliángpǐn lǜ dàgài shì duōshao?',
        ipa: '/ni˨˩ mən tə pu˥˩ ljɑŋ˧˥ pʰin˨˩ ly˥˩ ta˥˩ kai̯˥˩ ʂʅ˥˩ two˥ ʂɑu̯/',
        it: 'Quant’è all’incirca il vostro tasso di difettosità?',
      },
    ],
  },
  {
    id: 'core-keyi',
    simplified: '可以',
    pinyin: 'kěyǐ',
    pinyinNumeric: 'ke3yi3',
    ipaStrict: '/kʰɤ˧˥ i˨˩˦/',
    tonePattern: [3, 3],
    domain: 'core',
    register: 'standard',
    meaningIt: 'potere / essere possibile / va bene',
    meaningEn: 'can / may / okay',
    breakdown: [
      {
        char: '可',
        pinyin: 'kě',
        ipa: '/kʰɤ˨˩˦/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 5,
        semanticNoteIt:
          'Bocca (口) che emette un consenso o canto libero sotto un gancio (丂): "approvabile, fattibile".',
        phoneticComponent: null,
      },
      {
        char: '以',
        pinyin: 'yǐ',
        ipa: '/i˨˩˦/',
        radical: '人',
        radicalMeaningIt: 'persona',
        strokeCount: 4,
        semanticNoteIt:
          'Persona che impugna uno strumento: "mediante, per mezzo di"; unito a 可 forma il verbo modale di possibilità operativa.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Esempio da manuale di Tone Sandhi 3°+3°: i due terzi toni lessicali [3, 3] si pronunciano obbligatoriamente [2, 3] -> "kěyǐ" suona /kʰɤ˧˥ i˨˩˦/! Da solo ("可以！") significa "Affare fatto / Va benissimo"; a fine frase "…可以吗？" trasforma qualunque richiesta in una domanda cortese ed efficace.',
    examples: [
      {
        zh: '微信付款可以吗？',
        pinyin: 'Wēixìn fùkuǎn kěyǐ ma?',
        ipa: '/wei̯˥ ɕin˥˩ fu˥˩ kʰwan˨˩ kʰɤ˧˥ i˨˩ ma/',
        it: 'Si può pagare con WeChat Pay?',
      },
      {
        zh: '交货期缩短到七天可以吗？',
        pinyin: 'Jiāohuòqī suōduǎn dào qī tiān kěyǐ ma?',
        ipa: '/tɕjɑu̯˥ xwo˥˩ tɕʰi˥ swo˥ twan˨˩ tɑu̯˥˩ tɕʰi˥ tʰjɛn˥ kʰɤ˧˥ i˨˩ ma/',
        it: 'È possibile accorciare i tempi di consegna a sette giorni?',
      },
    ],
  },
  {
    id: 'core-ma',
    simplified: '吗',
    pinyin: 'ma',
    pinyinNumeric: 'ma5',
    ipaStrict: '/ma/',
    tonePattern: [5],
    domain: 'core',
    register: 'standard',
    meaningIt: 'particella finale interrogativa (sì/no)',
    meaningEn: 'yes/no question particle',
    breakdown: [
      {
        char: '吗',
        pinyin: 'ma',
        ipa: '/ma/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 6,
        semanticNoteIt:
          'Composto fono-semantico limpidissimo: bocca/funzione grammaticale parlata (口) + componente fonetica 马 (mǎ, cavallo).',
        phoneticComponent: '马',
      },
    ],
    usageNoteIt:
      'Aggiunto in fondo a qualsiasi frase affermativa, la trasforma istantaneamente in una domanda sì/no senza cambiare l’ordine delle parole. Va pronunciato leggerissimo, breve e senza accento tonale proprio (tono neutro 5). Non usarlo quando nella frase c’è già una parola interrogativa come 多少 o 什么!',
    examples: [
      {
        zh: '这道菜是蒸的吗？',
        pinyin: 'Zhè dào cài shì zhēng de ma?',
        ipa: '/ʈʂɤ˥˩ tɑu̯˥˩ tsʰai̯˥˩ ʂʅ˥˩ ʈʂəŋ˥ tə ma/',
        it: 'Questo piatto è cotto al vapore?',
      },
      {
        zh: '你们支持小批量打样吗？',
        pinyin: 'Nǐmen zhīchí xiǎo pīliàng dǎyàng ma?',
        ipa: '/ni˨˩ mən ʈʂʅ˥ ʈʂʰʅ˧˥ ɕjɑu̯˨˩ pʰi˥ ljɑŋ˥˩ ta˨˩ jɑŋ˥˩ ma/',
        it: 'Supportate la prototipazione in piccoli lotti?',
      },
    ],
  },

  /* ================================================================== */
  /* FOOD & RISTORAZIONE SHENZHEN (15 voci)                             */
  /* ================================================================== */
  {
    id: 'food-chao',
    simplified: '炒',
    pinyin: 'chǎo',
    pinyinNumeric: 'chao3',
    ipaStrict: '/ʈʂʰɑu̯˨˩˦/',
    tonePattern: [3],
    domain: 'food',
    register: 'standard',
    meaningIt: 'saltare nel wok a fiamma viva',
    meaningEn: 'to stir-fry',
    breakdown: [
      {
        char: '炒',
        pinyin: 'chǎo',
        ipa: '/ʈʂʰɑu̯˨˩˦/',
        radical: '火',
        radicalMeaningIt: 'fuoco',
        strokeCount: 8,
        semanticNoteIt:
          'Fuoco (火) a sinistra + componente fonetica 少 (shǎo, "poco", anche nel senso di "poco olio e cottura rapida"): saltare a fuoco altissimo.',
        phoneticComponent: '少',
      },
    ],
    usageNoteIt:
      'Tecnica regina dei dàpàidàng (大排档, ristoranti notturni all’aperto di Shenzhen): richiede il famoso "锅气" (guōqì, cantonese "wok hei", il profumo affumicato del wok rovente). Attenzione agli allergici: per il "炒" i cuochi usano spesso olio di arachidi (花生油) e salsa di soia (glutine)!',
    examples: [
      {
        zh: '来一盘干炒牛河，少油。',
        pinyin: 'Lái yì pán gānchǎo niúhé, shǎo yóu.',
        ipa: '/lai̯˧˥ i˥˩ pʰan˧˥ kan˥ ʈʂʰɑu̯˨˩ njou̯˧˥ xɤ˧˥ | ʂɑu̯˨˩ jou̯˧˥/',
        it: 'Mi porti un piatto di tagliatelle di riso saltate a secco col manzo, con poco olio.',
      },
      {
        zh: '炒青菜不要放蚝油。',
        pinyin: 'Chǎo qīngcài bú yào fàng háoyóu.',
        ipa: '/ʈʂʰɑu̯˨˩ tɕʰiŋ˥ tsʰai̯˥˩ pu˧˥ jɑu̯˥˩ fɑŋ˥˩ xɑu̯˧˥ jou̯˧˥/',
        it: 'Nelle verdure verdi saltate non mettete salsa d’ostriche.',
      },
    ],
  },
  {
    id: 'food-zheng',
    simplified: '蒸',
    pinyin: 'zhēng',
    pinyinNumeric: 'zheng1',
    ipaStrict: '/ʈʂəŋ˥/',
    tonePattern: [1],
    domain: 'food',
    register: 'standard',
    meaningIt: 'cuocere al vapore',
    meaningEn: 'to steam',
    breakdown: [
      {
        char: '蒸',
        pinyin: 'zhēng',
        ipa: '/ʈʂəŋ˥/',
        radical: '艹',
        radicalMeaningIt: 'erba / pianta',
        strokeCount: 13,
        semanticNoteIt:
          'Steli vegetali secchi (艹) usati come legna sopra il fuoco (灬) con la componente fonetica centrale 丞 (chéng): il vapore che sale.',
        phoneticComponent: '丞',
      },
    ],
    usageNoteIt:
      'Metodo cardine della gastronomia del Guangdong/Shenzhen per esaltare la freschezza del pesce vivo ("清蒸石斑鱼" qīngzhēng shíbānyú, cernia al vapore) e dei cestini di dim sum (点心). È anche l’opzione più sicura per chi evita fritture o spezie piccanti.',
    examples: [
      {
        zh: '这条鱼清蒸需要十二分钟。',
        pinyin: 'Zhè tiáo yú qīngzhēng xūyào shí’èr fēnzhōng.',
        ipa: '/ʈʂɤ˥˩ tʰjɑu̯˧˥ y˧˥ tɕʰiŋ˥ ʈʂəŋ˥ ɕy˥ jɑu̯˥˩ ʂʅ˧˥ ɚ˥˩ fən˥ ʈʂʊŋ˥/',
        it: 'Questo pesce cotto al vapore al naturale richiede dodici minuti.',
      },
      {
        zh: '蒸排骨里面有生粉吗？',
        pinyin: 'Zhēng páigǔ lǐmiàn yǒu shēngfěn ma?',
        ipa: '/ʈʂəŋ˥ pʰai̯˧˥ ku˨˩ li˨˩ mjɛn˥˩ jou̯˨˩ ʂəŋ˥ fən˨˩ ma/',
        it: 'Nelle costine al vapore c’è amido?',
      },
    ],
  },
  {
    id: 'food-zhu',
    simplified: '煮',
    pinyin: 'zhǔ',
    pinyinNumeric: 'zhu3',
    ipaStrict: '/ʈʂu˨˩˦/',
    tonePattern: [3],
    domain: 'food',
    register: 'standard',
    meaningIt: 'bollire / cuocere in acqua o brodo',
    meaningEn: 'to boil / to simmer',
    breakdown: [
      {
        char: '煮',
        pinyin: 'zhǔ',
        ipa: '/ʈʂu˨˩˦/',
        radical: '灬',
        radicalMeaningIt: 'fuoco',
        strokeCount: 12,
        semanticNoteIt:
          'Componente fonetica 者 (zhě) in alto sopra i quattro punti del fuoco ardente (灬 = 火) sotto la pentola.',
        phoneticComponent: '者',
      },
    ],
    usageNoteIt:
      'Indica la cottura per immersione in liquido bollente (spaghetti, ravioli 水饺, ingredienti dell’hotpot 火锅). Nei locali di Chaoshan beef hotpot a Shenzhen trovi scritto sui cartellini i secondi esatti: "煮八秒" (zhǔ bā miǎo = bollire per 8 secondi)!',
    examples: [
      {
        zh: '吊龙牛肉在汤里煮八秒就可以吃。',
        pinyin: 'Diàolóng niúròu zài tāng lǐ zhǔ bā miǎo jiù kěyǐ chī.',
        ipa: '/tjɑu̯˥˩ lʊŋ˧˥ njou̯˧˥ ɻou̯˥˩ tsai̯˥˩ tʰɑŋ˥ li˨˩ ʈʂu˨˩ pa˥ mjɑu̯˨˩ tɕjou̯˥˩ kʰɤ˧˥ i˨˩ ʈʂʰʅ˥/',
        it: 'Il taglio di manzo diaolong basta bollirlo nel brodo per otto secondi ed è pronto da mangiare.',
      },
      {
        zh: '面条请煮软一点。',
        pinyin: 'Miàntiáo qǐng zhǔ ruǎn yìdiǎn.',
        ipa: '/mjɛn˥˩ tʰjɑu̯˧˥ tɕʰiŋ˧˥ ʈʂu˧˥ ɻwan˨˩ i˥˩ tjɛn˨˩˦/',
        it: 'Per favore cuocia le tagliatelle un po’ più morbide.',
      },
    ],
  },
  {
    id: 'food-zha',
    simplified: '炸',
    pinyin: 'zhà',
    pinyinNumeric: 'zha4',
    ipaStrict: '/ʈʂa˥˩/',
    tonePattern: [4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'friggere in olio abbondante',
    meaningEn: 'to deep-fry',
    breakdown: [
      {
        char: '炸',
        pinyin: 'zhà',
        ipa: '/ʈʂa˥˩/',
        radical: '火',
        radicalMeaningIt: 'fuoco',
        strokeCount: 9,
        semanticNoteIt:
          'Fuoco (火) + componente fonetica 乍 (zhà, "improvviso"): lo scoppiettio istantaneo del cibo immerso nell’olio bollente.',
        phoneticComponent: '乍',
      },
    ],
    usageNoteIt:
      'Attenzione al tono: nel mandarino standard della Cina continentale "炸" = "friggere" è tradizionalmente 2° tono (zhá, es. 炸鸡 zhá jī), ma a Shenzhen e in tutto il Sud il 4° tono (zhà /ʈʂa˥˩/, omofono di "esplodere") è diffusissimo nel parlato quotidiano. Attenzione alla contaminazione da glutine (impanature) nell’olio di frittura condiviso!',
    examples: [
      {
        zh: '炸春卷的油炸过面粉制品吗？',
        pinyin: 'Zhà chūnjuǎn de yóu zháguo miànfěn zhìpǐn ma?',
        ipa: '/ʈʂa˥˩ ʈʂʰwən˥ tɕɥɛn˨˩ tə jou̯˧˥ ʈʂa˧˥ kwo mjɛn˥˩ fən˨˩ ʈʂʅ˥˩ pʰin˨˩ ma/',
        it: 'L’olio usato per friggere gli involtini primavera ha fritto prodotti con farina di grano?',
      },
      {
        zh: '小朋友喜欢吃炸鸡翅。',
        pinyin: 'Xiǎopéngyou xǐhuan chī zhà jīchì.',
        ipa: '/ɕjɑu̯˨˩ pʰəŋ˧˥ jou̯ ɕi˨˩ xwan ʈʂʰʅ˥ ʈʂa˥˩ tɕi˥ ʈʂʰʅ˥˩/',
        it: 'Ai bambini piace mangiare le alette di pollo fritte.',
      },
    ],
  },
  {
    id: 'food-la',
    simplified: '辣',
    pinyin: 'là',
    pinyinNumeric: 'la4',
    ipaStrict: '/la˥˩/',
    tonePattern: [4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'piccante',
    meaningEn: 'spicy / hot',
    breakdown: [
      {
        char: '辣',
        pinyin: 'là',
        ipa: '/la˥˩/',
        radical: '辛',
        radicalMeaningIt: 'piccante / amaro',
        strokeCount: 14,
        semanticNoteIt:
          'Radicale 辛 (sapore pungente/affilato) affiancato a 束 (abbreviazione di 剌 là, "tagliente"): il bruciore pungente del peperoncino.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Shenzhen è una metropoli di immigrati con milioni di abitanti provenienti da Hunan (湘菜 Xiāngcài) e Sichuan (川菜 Chuāncài): per loro "微辣" (wēilà, leggermente piccante) è già molto forte per un palato italiano! Se non vuoi peperoncino, specifica sempre "完全不要辣，一点辣椒都不要" (assolutamente zero piccante, nemmeno un pezzetto di peperoncino).',
    examples: [
      {
        zh: '湖南菜太辣了，请做免辣。',
        pinyin: 'Húnáncài tài là le, qǐng zuò miǎnlà.',
        ipa: '/xu˧˥ nan˧˥ tsʰai̯˥˩ tʰai̯˥˩ la˥˩ lə | tɕʰiŋ˨˩ tswo˥˩ mjɛn˨˩ la˥˩/',
        it: 'La cucina dello Hunan è troppo piccante, per favore fatelo completamente senza piccante.',
      },
      {
        zh: '你要微辣、中辣还是特辣？',
        pinyin: 'Nǐ yào wēilà, zhōnglà háishi tèlà?',
        ipa: '/ni˨˩ jɑu̯˥˩ wei̯˥ la˥˩ | ʈʂʊŋ˥ la˥˩ xai̯˧˥ ʂʅ tʰɤ˥˩ la˥˩/',
        it: 'Lo vuoi poco piccante, mediamente piccante o extra piccante?',
      },
    ],
  },
  {
    id: 'food-huasheng',
    simplified: '花生',
    pinyin: 'huāshēng',
    pinyinNumeric: 'hua1sheng1',
    ipaStrict: '/xwa˥ ʂəŋ˥/',
    tonePattern: [1, 1],
    domain: 'food',
    register: 'standard',
    meaningIt: 'arachidi (allergene)',
    meaningEn: 'peanut',
    breakdown: [
      {
        char: '花',
        pinyin: 'huā',
        ipa: '/xwa˥/',
        radical: '艹',
        radicalMeaningIt: 'erba / pianta',
        strokeCount: 7,
        semanticNoteIt:
          'Pianta erbacea (艹) + componente fonetica 化 (huà, "trasformarsi"): il fiore che sboccia.',
        phoneticComponent: '化',
      },
      {
        char: '生',
        pinyin: 'shēng',
        ipa: '/ʂəŋ˥/',
        radical: '生',
        radicalMeaningIt: 'nascere / vita',
        strokeCount: 5,
        semanticNoteIt:
          'Germoglio che spunta dalla terra (土): "落花生" è il frutto che nasce dopo che il fiore cade e penetra nel terreno.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'ALLERTA ALLERGENI A SHENZHEN: nella cucina cantonese del Guangdong l’olio di arachidi spremuto a caldo ("花生油" huāshēngyóu) è l’olio tradizionale più pregiato e usato per saltare verdure e carni, e la pasta di arachidi ("花生酱") viene aggiunta spesso nelle salse per hotpot! Chiedi sempre anche dell’olio di cottura.',
    examples: [
      {
        zh: '我对花生严重过敏，不能用花生油炒。',
        pinyin: 'Wǒ duì huāshēng yánzhòng guòmǐn, bù néng yòng huāshēngyóu chǎo.',
        ipa: '/wo˨˩ twei̯˥˩ xwa˥ ʂəŋ˥ jɛn˧˥ ʈʂʊŋ˥˩ kwo˥˩ min˨˩ | pu˥˩ nəŋ˧˥ jʊŋ˥˩ xwa˥ ʂəŋ˥ jou̯˧˥ ʈʂʰɑu̯˨˩˦/',
        it: 'Sono gravemente allergico alle arachidi: non si può saltare con olio di arachidi.',
      },
      {
        zh: '蘸料里面有花生碎吗？',
        pinyin: 'Zhànliào lǐmiàn yǒu huāshēngsuì ma?',
        ipa: '/ʈʂan˥˩ ljɑu̯˥˩ li˨˩ mjɛn˥˩ jou̯˨˩ xwa˥ ʂəŋ˥ swei̯˥˩ ma/',
        it: 'Dentro la salsa d’accompagnamento c’è granella di arachidi?',
      },
    ],
  },
  {
    id: 'food-fuzhi',
    simplified: '麸质',
    pinyin: 'fūzhì',
    pinyinNumeric: 'fu1zhi4',
    ipaStrict: '/fu˥ ʈʂʅ˥˩/',
    tonePattern: [1, 4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'glutine (allergene)',
    meaningEn: 'gluten',
    breakdown: [
      {
        char: '麸',
        pinyin: 'fū',
        ipa: '/fu˥/',
        radical: '麦',
        radicalMeaningIt: 'grano',
        strokeCount: 11,
        semanticNoteIt:
          'Radicale del grano/frumento (麦) a sinistra + componente fonetica 夫 (fū) a destra: crusca e frazione proteica del frumento.',
        phoneticComponent: '夫',
      },
      {
        char: '质',
        pinyin: 'zhì',
        ipa: '/ʈʂʅ˥˩/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 8,
        semanticNoteIt:
          'Sostanza, materia costitutiva o qualità intrinseca (compare anche in 质量 qualità e 蛋白质 proteine).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'CONSIGLIO PRATICO DA CONSULENTE A SHENZHEN: nei ristoranti internazionali di Futian/Shekou capiscono "无麸质" (wú fūzhì, gluten-free), ma nelle cucine locali molti cuochi non conoscono il termine medico "麸质"! Spiega sempre concretamente: "不能吃小麦、面粉，也不能放普通酱油" (niente frumento, farina di grano, né salsa di soia normale, che è fermentata col grano!).',
    examples: [
      {
        zh: '我对麸质过敏，不能吃面粉和普通酱油。',
        pinyin: 'Wǒ duì fūzhì guòmǐn, bù néng chī miànfěn hé pǔtōng jiàngyóu.',
        ipa: '/wo˨˩ twei̯˥˩ fu˥ ʈʂʅ˥˩ kwo˥˩ min˨˩ | pu˥˩ nəŋ˧˥ ʈʂʰʅ˥ mjɛn˥˩ fən˨˩ xɤ˧˥ pʰu˨˩ tʰʊŋ˥ tɕjɑŋ˥˩ jou̯˧˥/',
        it: 'Sono allergico al glutine: non posso assumere farina di grano né salsa di soia comune.',
      },
      {
        zh: '请问你们有无麸质的米粉吗？',
        pinyin: 'Qǐngwèn nǐmen yǒu wú fūzhì de mǐfěn ma?',
        ipa: '/tɕʰiŋ˨˩ wən˥˩ ni˨˩ mən jou̯˨˩ u˧˥ fu˥ ʈʂʅ˥˩ tə mi˧˥ fən˨˩ ma/',
        it: 'Scusi, avete vermicelli di puro riso senza glutine?',
      },
    ],
  },
  {
    id: 'food-guomin',
    simplified: '过敏',
    pinyin: 'guòmǐn',
    pinyinNumeric: 'guo4min3',
    ipaStrict: '/kwo˥˩ min˨˩˦/',
    tonePattern: [4, 3],
    domain: 'food',
    register: 'standard',
    meaningIt: 'allergia / essere allergico',
    meaningEn: 'allergy / allergic',
    breakdown: [
      {
        char: '过',
        pinyin: 'guò',
        ipa: '/kwo˥˩/',
        radical: '辶',
        radicalMeaningIt: 'cammino / movimento',
        strokeCount: 6,
        semanticNoteIt:
          'Movimento lungo una via (辶) + misura (寸): "oltrepassare il limite, eccesso".',
        phoneticComponent: null,
      },
      {
        char: '敏',
        pinyin: 'mǐn',
        ipa: '/min˨˩˦/',
        radical: '攵',
        radicalMeaningIt: 'colpire / azione',
        strokeCount: 11,
        semanticNoteIt:
          'Componente fonetica 每 (měi) + azione rapida (攵): "reattivo, sensibile". Letteralmente 过敏 = "ipersensibilità eccessiva".',
        phoneticComponent: '每',
      },
    ],
    usageNoteIt:
      'La struttura sintattica obbligatoria è: "我对 [ALLERGENE] 过敏" (Wǒ duì [X] guòmǐn = Io verso [X] sono allergico). Utile sia in cucina (arachidi, crostacei, glutine) sia nell’hardware indossabile (nichel/silicone nei cinturini smartwatch: 皮肤过敏 pífū guòmǐn).',
    examples: [
      {
        zh: '我朋友对海鲜过敏，虾和蟹都不能放。',
        pinyin: 'Wǒ péngyou duì hǎixiān guòmǐn, xiā hé xiè dōu bù néng fàng.',
        ipa: '/wo˨˩ pʰəŋ˧˥ jou̯ twei̯˥˩ xai̯˨˩ ɕjɛn˥ kwo˥˩ min˨˩ | ɕja˥ xɤ˧˥ ɕjɛ˥˩ tou̯˥ pu˥˩ nəŋ˧˥ fɑŋ˥˩/',
        it: 'Il mio amico è allergico ai frutti di mare: non vanno messi né gamberi né granchio.',
      },
      {
        zh: '点菜前请先告诉服务员过敏食材。',
        pinyin: 'Diǎncài qián qǐng xiān gàosu fúwùyuán guòmǐn shícái.',
        ipa: '/tjɛn˨˩ tsʰai̯˥˩ tɕʰjɛn˧˥ tɕʰiŋ˨˩ ɕjɛn˥ kɑu̯˥˩ su fu˧˥ u˥˩ ɥɛn˧˥ kwo˥˩ min˨˩ ʂʅ˧˥ tsʰai̯˧˥/',
        it: 'Prima di ordinare informa il cameriere sugli ingredienti che causano allergia.',
      },
    ],
  },
  {
    id: 'food-niurou',
    simplified: '牛肉',
    pinyin: 'niúròu',
    pinyinNumeric: 'niu2rou4',
    ipaStrict: '/njou̯˧˥ ɻou̯˥˩/',
    tonePattern: [2, 4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'carne di manzo',
    meaningEn: 'beef',
    breakdown: [
      {
        char: '牛',
        pinyin: 'niú',
        ipa: '/njou̯˧˥/',
        radical: '牛',
        radicalMeaningIt: 'bovino',
        strokeCount: 4,
        semanticNoteIt:
          'Pittogramma frontale della testa di un bue con le corna ricurve verso l’alto.',
        phoneticComponent: null,
      },
      {
        char: '肉',
        pinyin: 'ròu',
        ipa: '/ɻou̯˥˩/',
        radical: '肉',
        radicalMeaningIt: 'carne',
        strokeCount: 6,
        semanticNoteIt:
          'Fetta di carne con le venature muscolari interne (nei caratteri composti si comprime a sinistra nella forma 月).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'A Shenzhen il piatto conviviale d’affari più celebre in assoluto è il "潮汕牛肉火锅" (Cháoshàn niúròu huǒguō, hotpot di manzo fresco tagliato a mano della regione Chaoshan nel Guangdong orientale, in brodo chiaro non piccante). Ricorda la pronuncia di 牛: /njou̯˧˥/ con la [o] interna e 肉 con /ɻ/ retroflessa non vibrante!',
    examples: [
      {
        zh: '晚上我们去吃潮汕牛肉火锅吧。',
        pinyin: 'Wǎnshang wǒmen qù chī Cháoshàn niúròu huǒguō ba.',
        ipa: '/wan˨˩ ʂɑŋ wo˨˩ mən tɕʰy˥˩ ʈʂʰʅ˥ ʈʂʰɑu̯˧˥ ʂan˥˩ njou̯˧˥ ɻou̯˥˩ xwo˨˩ kwo˥ pa/',
        it: 'Stasera andiamo a mangiare l’hotpot di manzo stile Chaoshan!',
      },
      {
        zh: '这份牛肉是今天新鲜到的吗？',
        pinyin: 'Zhè fèn niúròu shì jīntiān xīnxiān dào de ma?',
        ipa: '/ʈʂɤ˥˩ fən˥˩ njou̯˧˥ ɻou̯˥˩ ʂʅ˥˩ tɕin˥ tʰjɛn˥ ɕin˥ ɕjɛn˥ tɑu̯˥˩ tə ma/',
        it: 'Questa porzione di manzo è arrivata fresca oggi?',
      },
    ],
  },
  {
    id: 'food-haixian',
    simplified: '海鲜',
    pinyin: 'hǎixiān',
    pinyinNumeric: 'hai3xian1',
    ipaStrict: '/xai̯˨˩ ɕjɛn˥/',
    tonePattern: [3, 1],
    domain: 'food',
    register: 'standard',
    meaningIt: 'frutti di mare / pesce fresco di mare',
    meaningEn: 'seafood',
    breakdown: [
      {
        char: '海',
        pinyin: 'hǎi',
        ipa: '/xai̯˨˩˦/',
        radical: '氵',
        radicalMeaningIt: 'acqua',
        strokeCount: 10,
        semanticNoteIt:
          'Acqua (氵) + componente fonetica 每 (měi, "ogni", l’immensità che accoglie tutti i fiumi): il mare.',
        phoneticComponent: '每',
      },
      {
        char: '鲜',
        pinyin: 'xiān',
        ipa: '/ɕjɛn˥/',
        radical: '鱼',
        radicalMeaningIt: 'pesce',
        strokeCount: 14,
        semanticNoteIt:
          'Unione di pesce (鱼) e agnello/ovino (羊): per gli antichi cinesi la combinazione suprema del gusto fresco e dell’umami!',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Nei ristoranti di pesce di Shekou, Nanshan e Yantian a Shenzhen si scelgono pesci, gamberi e molluschi vivi direttamente dalle vasche prima di indicare alla cucina il metodo di cottura (清蒸 al vapore, 白灼 sbollentati, 蒜蓉粉丝蒸 al vapore con aglio e vermicelli). Verifica sempre il prezzo al "斤" (jīn = 500 grammi)!',
    examples: [
      {
        zh: '海鲜按斤算还是一份算？',
        pinyin: 'Hǎixiān àn jīn suàn háishi yí fèn suàn?',
        ipa: '/xai̯˨˩ ɕjɛn˥ an˥˩ tɕin˥ swan˥˩ xai̯˧˥ ʂʅ i˧˥ fən˥˩ swan˥˩/',
        it: 'Il pesce si calcola al mezzo chilo (jīn) o a porzione?',
      },
      {
        zh: '深圳盐田的海鲜非常新鲜。',
        pinyin: 'Shēnzhèn Yántián de hǎixiān fēicháng xīnxiān.',
        ipa: '/ʂən˥ ʈʂən˥˩ jɛn˧˥ tʰjɛn˧˥ tə xai̯˨˩ ɕjɛn˥ fei̯˥ ʈʂʰɑŋ˧˥ ɕin˥ ɕjɛn˥/',
        it: 'Il pesce di mare a Yantian, Shenzhen, è freschissimo.',
      },
    ],
  },
  {
    id: 'food-mifan',
    simplified: '米饭',
    pinyin: 'mǐfàn',
    pinyinNumeric: 'mi3fan4',
    ipaStrict: '/mi˨˩ fan˥˩/',
    tonePattern: [3, 4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'riso bianco cotto',
    meaningEn: 'cooked rice',
    breakdown: [
      {
        char: '米',
        pinyin: 'mǐ',
        ipa: '/mi˨˩˦/',
        radical: '米',
        radicalMeaningIt: 'riso',
        strokeCount: 6,
        semanticNoteIt:
          'Spiga con i chicchi di riso sgranati attorno allo stelo centrale.',
        phoneticComponent: null,
      },
      {
        char: '饭',
        pinyin: 'fàn',
        ipa: '/fan˥˩/',
        radical: '饣',
        radicalMeaningIt: 'cibo',
        strokeCount: 7,
        semanticNoteIt:
          'Radicale del cibo (饣) + componente fonetica 反 (fǎn): cereale cotto pronto da mangiare, e per estensione "pasto".',
        phoneticComponent: '反',
      },
    ],
    usageNoteIt:
      'Base naturalmente priva di glutine della dieta del Sud della Cina (a differenza del Nord dove prevalgono pane al vapore 馒头 e noodles di grano). Nei ristoranti cantonesi di Shenzhen il riso bianco viene portato spesso a metà/fine pasto a meno che tu non dica subito "先上米饭" (xiān shàng mǐfàn = portate subito il riso)!',
    examples: [
      {
        zh: '麻烦先上两碗米饭。',
        pinyin: 'Máfan xiān shàng liǎng wǎn mǐfàn.',
        ipa: '/ma˧˥ fan ɕjɛn˥ ʂɑŋ˥˩ ljɑŋ˧˥ wan˨˩ mi˨˩ fan˥˩/',
        it: 'Per favore portateci subito due ciotole di riso bianco.',
      },
      {
        zh: '炒饭里有酱油，我要白米饭。',
        pinyin: 'Chǎofàn lǐ yǒu jiàngyóu, wǒ yào bái mǐfàn.',
        ipa: '/ʈʂʰɑu̯˨˩ fan˥˩ li˨˩ jou̯˨˩ tɕjɑŋ˥˩ jou̯˧˥ | wo˨˩ jɑu̯˥˩ pai̯˧˥ mi˨˩ fan˥˩/',
        it: 'Nel riso saltato c’è la salsa di soia; io prendo del semplice riso bianco.',
      },
    ],
  },
  {
    id: 'food-yincha',
    simplified: '饮茶',
    pinyin: 'yǐnchá',
    pinyinNumeric: 'yin3cha2',
    ipaStrict: '/in˨˩ ʈʂʰa˧˥/',
    tonePattern: [3, 2],
    domain: 'food',
    register: 'shenzhen-colloquial',
    meaningIt: 'andare a mangiare dim sum bevendo tè (yam cha)',
    meaningEn: 'to have Cantonese dim sum and tea (yam cha)',
    breakdown: [
      {
        char: '饮',
        pinyin: 'yǐn',
        ipa: '/in˨˩˦/',
        radical: '饣',
        radicalMeaningIt: 'cibo',
        strokeCount: 7,
        semanticNoteIt:
          'Radicale alimentare (饣) + bocca spalancata che sorseggia (欠): nel mandarino del Nord si usa 喝 (hē), ma nel Guangdong/Shenzhen 饮 (cantonese jam2) resta vivissimo!',
        phoneticComponent: null,
      },
      {
        char: '茶',
        pinyin: 'chá',
        ipa: '/ʈʂʰa˧˥/',
        radical: '艹',
        radicalMeaningIt: 'erba / pianta',
        strokeCount: 9,
        semanticNoteIt:
          'Foglie di pianta (艹) raccolte dall’uomo (人) sull’arbusto legnoso (木): la pianta del tè.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Istituzione sociale e d’affari di Shenzhen e del Guangdong (detta anche "喝早茶" hē zǎochá): fornitori e clienti si incontrano spesso la mattina nei grandi saloni cantonesi davanti a tè Pu’er o Tieguanyin e cestini al vapore. Nota culturale: quando ti versano il tè, bussa due volte sul tavolo con indice e medio piegati per ringraziare in silenzio!',
    examples: [
      {
        zh: '周日早上我们去福田饮茶谈合作。',
        pinyin: 'Zhōurì zǎoshang wǒmen qù Fútián yǐnchá tán hézuò.',
        ipa: '/ʈʂou̯˥ ɻʅ˥˩ tsɑu̯˨˩ ʂɑŋ wo˨˩ mən tɕʰy˥˩ fu˧˥ tʰjɛn˧˥ in˨˩ ʈʂʰa˧˥ tʰan˧˥ xɤ˧˥ tswo˥˩/',
        it: 'Domenica mattina andiamo a Futian a fare yam cha (dim sum) per parlare della collaborazione.',
      },
      {
        zh: '饮茶你想喝普洱还是铁观音？',
        pinyin: 'Yǐnchá nǐ xiǎng hē Pǔ’ěr háishi Tiěguānyīn?',
        ipa: '/in˨˩ ʈʂʰa˧˥ ni˨˩ ɕjɑŋ˨˩ xɤ˥ pʰu˧˥ ɚ˨˩ xai̯˧˥ ʂʅ tʰjɛ˨˩ kwan˥ in˥/',
        it: 'Per il dim sum preferisci bere tè Pu’er o Tieguanyin?',
      },
    ],
  },
  {
    id: 'food-diancai',
    simplified: '点菜',
    pinyin: 'diǎncài',
    pinyinNumeric: 'dian3cai4',
    ipaStrict: '/tjɛn˨˩ tsʰai̯˥˩/',
    tonePattern: [3, 4],
    domain: 'food',
    register: 'standard',
    meaningIt: 'ordinare i piatti al ristorante',
    meaningEn: 'to order dishes',
    breakdown: [
      {
        char: '点',
        pinyin: 'diǎn',
        ipa: '/tjɛn˨˩˦/',
        radical: '灬',
        radicalMeaningIt: 'fuoco',
        strokeCount: 9,
        semanticNoteIt:
          'Componente fonetica 占 (zhān) sopra quattro punti/fiammelle (灬): segnare con un punto su una lista, dunque selezionare/ordinare.',
        phoneticComponent: '占',
      },
      {
        char: '菜',
        pinyin: 'cài',
        ipa: '/tsʰai̯˥˩/',
        radical: '艹',
        radicalMeaningIt: 'erba / pianta',
        strokeCount: 11,
        semanticNoteIt:
          'Pianta commestibile (艹) + raccogliere con la mano (采 cǎi, fonetico): sia "verdura" sia qualsiasi "portata/piatto cucinato".',
        phoneticComponent: '采',
      },
    ],
    usageNoteIt:
      'A Shenzhen nel 95% dei ristoranti si ordina scansionando il QR code incollato all’angolo del tavolo ("扫码点菜" sǎomǎ diǎncài o "扫码点单") dentro la mini-app WeChat: se hai allergie, dopo aver inviato l’ordine sul telefono chiama SEMPRE a voce il cameriere ("服务员，备注一下过敏！" — "Cameriere, aggiunga una nota sull’allergia!")!',
    examples: [
      {
        zh: '桌上扫码就可以点菜。',
        pinyin: 'Zhuō shàng sǎomǎ jiù kěyǐ diǎncài.',
        ipa: '/ʈʂwo˥ ʂɑŋ˥˩ sɑu̯˨˩ ma˨˩ tɕjou̯˥˩ kʰɤ˧˥ i˨˩ tjɛn˨˩ tsʰai̯˥˩/',
        it: 'Basta scansionare il codice QR sul tavolo per ordinare i piatti.',
      },
      {
        zh: '我们已经点菜了，加一道蒸鱼可以吗？',
        pinyin: 'Wǒmen yǐjīng diǎncài le, jiā yí dào zhēngyú kěyǐ ma?',
        ipa: '/wo˨˩ mən i˨˩ tɕiŋ˥ tjɛn˨˩ tsʰai̯˥˩ lə | tɕja˥ i˧˥ tɑu̯˥˩ ʈʂəŋ˥ y˧˥ kʰɤ˧˥ i˨˩ ma/',
        it: 'Abbiamo già ordinato, possiamo aggiungere un piatto di pesce al vapore?',
      },
    ],
  },
  {
    id: 'food-maidan',
    simplified: '买单',
    pinyin: 'mǎidān',
    pinyinNumeric: 'mai3dan1',
    ipaStrict: '/mai̯˨˩ tan˥/',
    tonePattern: [3, 1],
    domain: 'food',
    register: 'shenzhen-colloquial',
    meaningIt: 'chiedere / pagare il conto',
    meaningEn: 'to pay the bill / check please',
    breakdown: [
      {
        char: '买',
        pinyin: 'mǎi',
        ipa: '/mai̯˨˩˦/',
        radical: '乙',
        radicalMeaningIt: 'secondo tronco / uncino',
        strokeCount: 6,
        semanticNoteIt:
          'Semplificazione di 買 (rete + conchiglia-moneta 貝): comprare; qui rende foneticamente il cantonese 埋 (maai4, "chiudere").',
        phoneticComponent: null,
      },
      {
        char: '单',
        pinyin: 'dān',
        ipa: '/tan˥/',
        radical: '十',
        radicalMeaningIt: 'dieci',
        strokeCount: 8,
        semanticNoteIt:
          'Foglio singolo, distinta, comanda o ricevuta (compare in 菜单 menu, 订单 ordine commerciale e 配单 BOM kitting).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Nato proprio tra Hong Kong, Guangzhou e Shenzhen dal cantonese "埋单" (maai4 daan1, "chiudere la comanda"), ha ormai soppiantato il formale "结账" (jiézhàng) in tutta la Cina. Nelle cene d’affari a Shenzhen chi invita paga sempre l’intero conto (spesso alzandosi con la scusa di andare alla cassa prima della fine della cena!).',
    examples: [
      {
        zh: '服务员，买单！可以开发票吗？',
        pinyin: 'Fúwùyuán, mǎidān! Kěyǐ kāi fāpiào ma?',
        ipa: '/fu˧˥ u˥˩ ɥɛn˧˥ | mai̯˨˩ tan˥ | kʰɤ˧˥ i˨˩ kʰai̯˥ fa˥ pʰjɑu̯˥˩ ma/',
        it: 'Cameriere, il conto! Potete emettere la fattura fiscale?',
      },
      {
        zh: '今天这顿我来买单。',
        pinyin: 'Jīntiān zhè dùn wǒ lái mǎidān.',
        ipa: '/tɕin˥ tʰjɛn˥ ʈʂɤ˥˩ twən˥˩ wo˨˩ lai̯˧˥ mai̯˨˩ tan˥/',
        it: 'Oggi questo pasto lo offro io.',
      },
    ],
  },
  {
    id: 'food-dabao',
    simplified: '打包',
    pinyin: 'dǎbāo',
    pinyinNumeric: 'da3bao1',
    ipaStrict: '/ta˨˩ pɑu̯˥/',
    tonePattern: [3, 1],
    domain: 'food',
    register: 'shenzhen-colloquial',
    meaningIt: 'fare il take-away / incartare gli avanzi da portare via',
    meaningEn: 'to pack food to go / takeaway',
    breakdown: [
      {
        char: '打',
        pinyin: 'dǎ',
        ipa: '/ta˨˩˦/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 5,
        semanticNoteIt:
          'Mano (扌) + chiodo fonetico 丁 (dīng): verbo jolly d’azione manuale (fare, confezionare, comporre).',
        phoneticComponent: '丁',
      },
      {
        char: '包',
        pinyin: 'bāo',
        ipa: '/pɑu̯˥/',
        radical: '勹',
        radicalMeaningIt: 'avvolgere',
        strokeCount: 5,
        semanticNoteIt:
          'Un grembo che avvolge (勹) un embrione (巳): "impacchettare, involucro, borsa".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Altro prestito cantonese (daa2 baau1) universale a Shenzhen: nei banchetti cinesi si ordina sempre più cibo di quanto si riesca a finire per generosità, e chiedere di "打包" i piatti rimasti a fine cena è normale, apprezzato e anti-spreco (invece di "堂食" tángshí = mangiare sul posto).',
    examples: [
      {
        zh: '请问是在这里吃还是打包？',
        pinyin: 'Qǐngwèn shì zài zhèlǐ chī háishi dǎbāo?',
        ipa: '/tɕʰiŋ˨˩ wən˥˩ ʂʅ˥˩ tsai̯˥˩ ʈʂɤ˥˩ li˨˩ ʈʂʰʅ˥ xai̯˧˥ ʂʅ ta˨˩ pɑu̯˥/',
        it: 'Scusi, mangia qui o porta via?',
      },
      {
        zh: '剩下的半只烧鹅麻烦帮我打包。',
        pinyin: 'Shèngxià de bàn zhī shāo’é máfan bāng wǒ dǎbāo.',
        ipa: '/ʂəŋ˥˩ ɕja˥˩ tə pan˥˩ ʈʂʅ˥ ʂɑu̯˥ ɤ˧˥ ma˧˥ fan pɑŋ˥ wo˨˩ ta˨˩ pɑu̯˥/',
        it: 'La mezza oca arrosto avanzata me la può cortesemente impacchettare da portare via?',
      },
    ],
  },
  {
    id: 'food-zoubing',
    simplified: '走冰',
    pinyin: 'zǒubīng',
    pinyinNumeric: 'zou3bing1',
    ipaStrict: '/tsou̯˨˩ piŋ˥/',
    tonePattern: [3, 1],
    domain: 'food',
    register: 'shenzhen-colloquial',
    meaningIt: 'senza ghiaccio (gergo ristorazione Shenzhen/Canton)',
    meaningEn: 'no ice / hold the ice (Cantonese restaurant jargon)',
    breakdown: [
      {
        char: '走',
        pinyin: 'zǒu',
        ipa: '/tsou̯˨˩˦/',
        radical: '走',
        radicalMeaningIt: 'camminare',
        strokeCount: 7,
        semanticNoteIt:
          'In mandarino significa "camminare/andarsene"; nelle comande del Guangdong ricalca il cantonese 走 (zau2) = "togliere, escludere un ingrediente"!',
        phoneticComponent: null,
      },
      {
        char: '冰',
        pinyin: 'bīng',
        ipa: '/piŋ˥/',
        radical: '冫',
        radicalMeaningIt: 'ghiaccio',
        strokeCount: 6,
        semanticNoteIt:
          'I due cristalli del ghiaccio (冫) accanto all’acqua (水): ghiaccio.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'CHICCA OPERATIVA DI SHENZHEN: nei chácāntīng (茶餐厅), nelle caffetterie e nelle cucine di Shenzhen il prefisso "走-" (letteralmente "far andar via") compare continuamente sugli scontrini delle comande al posto dello standard "不要 / 去": "走冰" = senza ghiaccio (= 去冰), "走葱" (zǒucōng) = senza cipollotto, "走香菜" = senza coriandolo, "走甜" = senza zucchero!',
    examples: [
      {
        zh: '冻柠茶一杯，少甜走冰。',
        pinyin: 'Dòng níngchá yì bēi, shǎo tián zǒubīng.',
        ipa: '/tʊŋ˥˩ niŋ˧˥ ʈʂʰa˧˥ i˥˩ pei̯˥ | ʂɑu̯˨˩ tʰjɛn˧˥ tsou̯˨˩ piŋ˥/',
        it: 'Un tè freddo al limone stile Hong Kong, poco dolce e senza ghiaccio.',
      },
      {
        zh: '牛肉汤面一碗，走葱走香菜。',
        pinyin: 'Niúròu tāngmiàn yì wǎn, zǒucōng zǒu xiāngcài.',
        ipa: '/njou̯˧˥ ɻou̯˥˩ tʰɑŋ˥ mjɛn˥˩ i˥˩ wan˨˩ | tsou̯˨˩ tsʰʊŋ˥ tsou̯˨˩ ɕjɑŋ˥ tsʰai̯˥˩/',
        it: 'Una ciotola di tagliatelle in brodo di manzo, senza cipollotto e senza coriandolo.',
      },
    ],
  },
  {
    id: 'food-liangcha',
    simplified: '凉茶',
    pinyin: 'liángchá',
    pinyinNumeric: 'liang2cha2',
    ipaStrict: '/ljɑŋ˧˥ ʈʂʰa˧˥/',
    tonePattern: [2, 2],
    domain: 'food',
    register: 'shenzhen-colloquial',
    meaningIt: 'tisana d’erbe cantonese rinfrescante',
    meaningEn: 'Cantonese cooling herbal tea',
    breakdown: [
      {
        char: '凉',
        pinyin: 'liáng',
        ipa: '/ljɑŋ˧˥/',
        radical: '冫',
        radicalMeaningIt: 'ghiaccio',
        strokeCount: 10,
        semanticNoteIt:
          'Radicale del freddo/ghiaccio (冫) + componente fonetica 京 (jīng, antica velare *krang): fresco, rinfrescante per l’organismo.',
        phoneticComponent: '京',
      },
      {
        char: '茶',
        pinyin: 'chá',
        ipa: '/ʈʂʰa˧˥/',
        radical: '艹',
        radicalMeaningIt: 'erba / pianta',
        strokeCount: 9,
        semanticNoteIt:
          'Infuso o decotto vegetale (anche quando non contiene foglie di Camellia sinensis).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Attenzione al falso amico: a Shenzhen "凉茶" NON significa semplicemente "tè freddo", ma un decotto medicinale tradizionale di erbe cantonesi (spesso servito tiepido o amaro nelle botteghe con grandi bricchi d’ottone, o dolce in lattina rossa 王老吉 Wánglǎojí) bevuto dopo cibi fritti (炸) o piccanti (辣) per spegnere il "calore interno" (上火 shànghuǒ)!',
    examples: [
      {
        zh: '吃了太多炸的东西容易上火，喝杯凉茶吧。',
        pinyin: 'Chīle tài duō zhá de dōngxi róngyì shànghuǒ, hē bēi liángchá ba.',
        ipa: '/ʈʂʰʅ˥ lə tʰai̯˥˩ two˥ ʈʂa˧˥ tə tʊŋ˥ ɕi ɻʊŋ˧˥ i˥˩ ʂɑŋ˥˩ xwo˨˩ | xɤ˥ pei̯˥ ljɑŋ˧˥ ʈʂʰa˧˥ pa/',
        it: 'Mangiando troppa frittura ci si infiamma facilmente ("shànghuǒ"): bevi un bicchiere di tisana cantonese.',
      },
      {
        zh: '吃火锅配一罐王老吉凉茶最地道。',
        pinyin: 'Chī huǒguō pèi yí guàn Wánglǎojí liángchá zuì dìdao.',
        ipa: '/ʈʂʰʅ˥ xwo˨˩ kwo˥ pʰei̯˥˩ i˧˥ kwan˥˩ wɑŋ˧˥ lɑu̯˨˩ tɕi˧˥ ljɑŋ˧˥ ʈʂʰa˧˥ tswei̯˥˩ ti˥˩ tɑu̯/',
        it: 'Accompagnare l’hotpot con una lattina di tisana Wanglaoji è l’abbinamento locale più autentico.',
      },
    ],
  },
  {
    id: 'core-qian',
    simplified: '钱',
    pinyin: 'qián',
    pinyinNumeric: 'qian2',
    ipaStrict: '/tɕʰjɛn˧˥/',
    tonePattern: [2],
    domain: 'core',
    register: 'standard',
    meaningIt: 'denaro / soldi',
    meaningEn: 'money',
    breakdown: [
      {
        char: '钱',
        pinyin: 'qián',
        ipa: '/tɕʰjɛn˧˥/',
        radical: '钅',
        radicalMeaningIt: 'metallo',
        strokeCount: 10,
        semanticNoteIt:
          'Radicale del metallo (钅) + componente fonetica 戋 (jiān, doppia alabarda sottile): antica moneta metallica coniata in bronzo.',
        phoneticComponent: '戋',
      },
    ],
    usageNoteIt:
      'Indispensabile in combinazione con 多少 ("多少钱？" = quanto costa?) e con 块 ("十块钱" = 10 yuan). Pronuncia la iniziale palatale aspirata /tɕʰ/ e la finale "-ian" innalzata a /jɛn/ ("tɕʰièn", non "ciàn"!).',
    examples: [
      {
        zh: '打样的钱以后大货可以退吗？',
        pinyin: 'Dǎyàng de qián yǐhòu dàhuò kěyǐ tuì ma?',
        ipa: '/ta˨˩ jɑŋ˥˩ tə tɕʰjɛn˧˥ i˨˩ xou̯˥˩ ta˥˩ xwo˥˩ kʰɤ˧˥ i˨˩ tʰwei̯˥˩ ma/',
        it: 'Il costo della campionatura può essere rimborsato in seguito sull’ordine di produzione?',
      },
      {
        zh: '在深圳出门不用带现金，手机付钱就行。',
        pinyin: 'Zài Shēnzhèn chūmén bú yòng dài xiànjīn, shǒujī fùqián jiù xíng.',
        ipa: '/tsai̯˥˩ ʂən˥ ʈʂən˥˩ ʈʂʰu˥ mən˧˥ pu˧˥ jʊŋ˥˩ tai̯˥˩ ɕjɛn˥˩ tɕin˥ | ʂou̯˨˩ tɕi˥ fu˥˩ tɕʰjɛn˧˥ tɕjou̯˥˩ ɕiŋ˧˥/',
        it: 'A Shenzhen uscendo non serve portare contanti: basta pagare con lo smartphone.',
      },
    ],
  },
  /* ================================================================== */
  /* BUSINESS & SOURCING SHENZHEN (14 voci)                             */
  /* ================================================================== */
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
    meaningEn: 'quotation / price quote',
    breakdown: [
      {
        char: '报',
        pinyin: 'bào',
        ipa: '/pɑu̯˥˩/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 7,
        semanticNoteIt:
          'Mano (扌) che trattiene e rende conto (𠬝): "riferire, comunicare ufficialmente un dato".',
        phoneticComponent: null,
      },
      {
        char: '价',
        pinyin: 'jià',
        ipa: '/tɕja˥˩/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 6,
        semanticNoteIt:
          'Persona/intermediario (亻) + componente fonetica 介 (jiè, "fare da tramite"): il valore di scambio concordato, cioè il prezzo.',
        phoneticComponent: '介',
      },
    ],
    usageNoteIt:
      'Funziona sia come sostantivo ("发一份报价单" fā yí fèn bàojiàdān = inviare un foglio di preventivo) sia come verbo separabile ("给你报个实在价" = ti faccio una quotazione onesta). A Shenzhen chiedi sempre subito se il 报价 è EXW fabbrica (出厂价), FOB Yantian/Shekou, e se è 含税 (IVA inclusa) o 不含税!',
    examples: [
      {
        zh: '请按五千件的数量给我报个出厂价。',
        pinyin: 'Qǐng àn wǔqiān jiàn de shùliàng gěi wǒ bào ge chūchǎngjià.',
        ipa: '/tɕʰiŋ˨˩ an˥˩ u˨˩ tɕʰjɛn˥ tɕjɛn˥˩ tə ʂu˥˩ ljɑŋ˥˩ kei̯˧˥ wo˨˩ pɑu̯˥˩ kə ʈʂʰu˥ ʈʂʰɑŋ˨˩ tɕja˥˩/',
        it: 'Per favore fammi una quotazione franco fabbrica (EXW) calcolata su una quantità di cinquemila pezzi.',
      },
      {
        zh: '这份报价单的有效期是七天。',
        pinyin: 'Zhè fèn bàojiàdān de yǒuxiàoqī shì qī tiān.',
        ipa: '/ʈʂɤ˥˩ fən˥˩ pɑu̯˥˩ tɕja˥˩ tan˥ tə jou̯˨˩ ɕjɑu̯˥˩ tɕʰi˥ ʂʅ˥˩ tɕʰi˥ tʰjɛn˥/',
        it: 'La validità di questo preventivo è di sette giorni (critico per fluttuazioni prezzi chip/materie prime).',
      },
    ],
  },
  {
    id: 'biz-moq',
    simplified: '最低订货量',
    pinyin: 'zuìdī dìnghuòliàng',
    pinyinNumeric: 'zui4di1 ding4huo4liang4',
    ipaStrict: '/tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩/',
    tonePattern: [4, 1, 4, 4, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'MOQ (quantitativo minimo d’ordine)',
    meaningEn: 'minimum order quantity (MOQ)',
    breakdown: [
      {
        char: '最',
        pinyin: 'zuì',
        ipa: '/tswei̯˥˩/',
        radical: '日',
        radicalMeaningIt: 'sole / giorno',
        strokeCount: 12,
        semanticNoteIt:
          'Cappuccio/sommità sopra 取 (prendere): "il più in assoluto", marca del superlativo relativo.',
        phoneticComponent: null,
      },
      {
        char: '低',
        pinyin: 'dī',
        ipa: '/ti˥/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 7,
        semanticNoteIt:
          'Persona (亻) + componente fonetica 氐 (dī, "radice, fondo"): basso, minimo.',
        phoneticComponent: '氐',
      },
      {
        char: '订',
        pinyin: 'dìng',
        ipa: '/tiŋ˥˩/',
        radical: '讠',
        radicalMeaningIt: 'parola / discorso',
        strokeCount: 4,
        semanticNoteIt:
          'Parola/accordo verbale (讠) + fonetico 丁 (dīng): pattuire, piazzare un ordine commerciale.',
        phoneticComponent: '丁',
      },
      {
        char: '货',
        pinyin: 'huò',
        ipa: '/xwo˥˩/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 8,
        semanticNoteIt:
          'Trasformazione/scambio (化 huà, fonetico) + conchiglia-moneta (贝): merce commerciale.',
        phoneticComponent: '化',
      },
      {
        char: '量',
        pinyin: 'liàng',
        ipa: '/ljɑŋ˥˩/',
        radical: '里',
        radicalMeaningIt: 'villaggio / misura',
        strokeCount: 12,
        semanticNoteIt:
          'Pesare al sole sopra una misura: al 4° tono (liàng) indica "quantità, volume".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Termine formale completo nei contratti e nei listini; nelle chat WeChat con i commerciali delle fabbriche di Bao’an e Longgang sentirai usare altrettanto spesso la forma contratta a tre sillabe "起订量" (qǐdìngliàng = quantità di partenza ordine) o direttamente la sigla inglese "MOQ是多少？".',
    examples: [
      {
        zh: '定制包装的话，最低订货量是一千件。',
        pinyin: 'Dìngzhì bāozhuāng de huà, zuìdī dìnghuòliàng shì yìqiān jiàn.',
        ipa: '/tiŋ˥˩ ʈʂʅ˥˩ pɑu̯˥ ʈʂwɑŋ˥ tə xwa˥˩ | tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩ ʂʅ˥˩ i˥˩ tɕʰjɛn˥ tɕjɛn˥˩/',
        it: 'In caso di packaging personalizzato, il quantitativo minimo d’ordine è di mille pezzi.',
      },
      {
        zh: '第一单试单，最低订货量可以少一点吗？',
        pinyin: 'Dì-yī dān shìdān, zuìdī dìnghuòliàng kěyǐ shǎo yìdiǎn ma?',
        ipa: '/ti˥˩ i˥ tan˥ ʂʅ˥˩ tan˥ | tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩ kʰɤ˧˥ i˨˩ ʂɑu̯˨˩ i˥˩ tjɛn˨˩ ma/',
        it: 'Per il primo ordine di prova, l’MOQ può essere un po’ più basso?',
      },
    ],
  },
  {
    id: 'biz-yangpin',
    simplified: '样品',
    pinyin: 'yàngpǐn',
    pinyinNumeric: 'yang4pin3',
    ipaStrict: '/jɑŋ˥˩ pʰin˨˩˦/',
    tonePattern: [4, 3],
    domain: 'business',
    register: 'standard',
    meaningIt: 'campione / esemplare di prova',
    meaningEn: 'sample / specimen',
    breakdown: [
      {
        char: '样',
        pinyin: 'yàng',
        ipa: '/jɑŋ˥˩/',
        radical: '木',
        radicalMeaningIt: 'legno / albero',
        strokeCount: 10,
        semanticNoteIt:
          'Legno/stampo ligneo (木) + componente fonetica 羊 (yáng): "modello, foggia, forma di riferimento".',
        phoneticComponent: '羊',
      },
      {
        char: '品',
        pinyin: 'pǐn',
        ipa: '/pʰin˨˩˦/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 9,
        semanticNoteIt:
          'Tre bocche/oggetti raggruppati (口×3): "assortimento di articoli, prodotto, grado qualitativo".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Regola aurea del sourcing a Shenzhen: non firmare mai la produzione di massa senza aver testato e sigillato un "封样" (fēngyàng = golden sample, campione controfirmato che fa fede per la qualità della partita intera)! A Huaqiangbei comprare 2-3 pezzi al banco si dice "拿样" (náyàng).',
    examples: [
      {
        zh: '大货品质必须跟确认的样品完全一样。',
        pinyin: 'Dàhuò pǐnzhì bìxū gēn quèrèn de yàngpǐn wánquán yíyàng.',
        ipa: '/ta˥˩ xwo˥˩ pʰin˨˩ ʈʂʅ˥˩ pi˥˩ ɕy˥ kən˥ tɕʰɥɛ˥˩ ɻən˥˩ tə jɑŋ˥˩ pʰin˨˩ wan˧˥ tɕʰɥɛn˧˥ i˧˥ jɑŋ˥˩/',
        it: 'La qualità della produzione di massa deve essere identica al campione approvato.',
      },
      {
        zh: '样品费两百块，下单后可以退还。',
        pinyin: 'Yàngpǐn fèi liǎngbǎi kuài, xiàdān hòu kěyǐ tuìhuán.',
        ipa: '/jɑŋ˥˩ pʰin˨˩ fei̯˥˩ ljɑŋ˧˥ pai̯˨˩ kʰwai̯˥˩ | ɕja˥˩ tan˥ xou̯˥˩ kʰɤ˧˥ i˨˩ tʰwei̯˥˩ xwan˧˥/',
        it: 'Il costo del campione è di duecento yuan, rimborsabili dopo l’ordine.',
      },
    ],
  },
  {
    id: 'biz-jiaohuoqi',
    simplified: '交货期',
    pinyin: 'jiāohuòqī',
    pinyinNumeric: 'jiao1huo4qi1',
    ipaStrict: '/tɕjɑu̯˥ xwo˥˩ tɕʰi˥/',
    tonePattern: [1, 4, 1],
    domain: 'business',
    register: 'standard',
    meaningIt: 'tempi di consegna / lead time',
    meaningEn: 'delivery time / lead time',
    breakdown: [
      {
        char: '交',
        pinyin: 'jiāo',
        ipa: '/tɕjɑu̯˥/',
        radical: '亠',
        radicalMeaningIt: 'coperchio / testa',
        strokeCount: 6,
        semanticNoteIt:
          'Figura umana a gambe incrociate: "incrociare, passare di mano, consegnare".',
        phoneticComponent: null,
      },
      {
        char: '货',
        pinyin: 'huò',
        ipa: '/xwo˥˩/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 8,
        semanticNoteIt:
          'Componente fonetica 化 (huà) sopra il radicale del valore commerciale (贝): merce.',
        phoneticComponent: '化',
      },
      {
        char: '期',
        pinyin: 'qī',
        ipa: '/tɕʰi˥/',
        radical: '月',
        radicalMeaningIt: 'carne / luna',
        strokeCount: 12,
        semanticNoteIt:
          'Componente fonetica 其 (qí) + ciclo lunare (月): "scadenza fissata, arco temporale".',
        phoneticComponent: '其',
      },
    ],
    usageNoteIt:
      'Spesso abbreviato in "交期" (jiāoqī). Nota che a Shenzhen nella Cina continentale "期" è sempre 1° tono (qī /tɕʰi˥/, non 2° tono come a Taiwan). Controlla sempre che il lead time sia calcolato in giorni di calendario (自然日) o giorni lavorativi (工作日) dalla ricezione della caparra (收到定金后)!',
    examples: [
      {
        zh: '收到定金后，交货期是二十个工作日。',
        pinyin: 'Shōudào dìngjīn hòu, jiāohuòqī shì èrshí ge gōngzuòrì.',
        ipa: '/ʂou̯˥ tɑu̯˥˩ tiŋ˥˩ tɕin˥ xou̯˥˩ | tɕjɑu̯˥ xwo˥˩ tɕʰi˥ ʂʅ˥˩ ɚ˥˩ ʂʅ˧˥ kə kʊŋ˥ tswo˥˩ ɻʅ˥˩/',
        it: 'Dal ricevimento della caparra, il lead time di consegna è di venti giorni lavorativi.',
      },
      {
        zh: '春节快到了，交货期会延长吗？',
        pinyin: 'Chūnjié kuài dào le, jiāohuòqī huì yáncháng ma?',
        ipa: '/ʈʂʰwən˥ tɕjɛ˧˥ kʰwai̯˥˩ tɑu̯˥˩ lə | tɕjɑu̯˥ xwo˥˩ tɕʰi˥ xwei̯˥˩ jɛn˧˥ ʈʂʰɑŋ˧˥ ma/',
        it: 'Il Capodanno cinese si avvicina: i tempi di consegna si allungheranno?',
      },
    ],
  },
  {
    id: 'biz-zhekou',
    simplified: '折扣',
    pinyin: 'zhékòu',
    pinyinNumeric: 'zhe2kou4',
    ipaStrict: '/ʈʂɤ˧˥ kʰou̯˥˩/',
    tonePattern: [2, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'sconto / scontistica',
    meaningEn: 'discount',
    breakdown: [
      {
        char: '折',
        pinyin: 'zhé',
        ipa: '/ʈʂɤ˧˥/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 7,
        semanticNoteIt:
          'Mano (扌) che spezza con un’ascia (斤): "piegare, ridurre una frazione del prezzo".',
        phoneticComponent: null,
      },
      {
        char: '扣',
        pinyin: 'kòu',
        ipa: '/kʰou̯˥˩/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 6,
        semanticNoteIt:
          'Mano (扌) + componente fonetica 口 (kǒu): "trattenere, detrarre dal totale".',
        phoneticComponent: '口',
      },
    ],
    usageNoteIt:
      'ATTENZIONE MATEMATICA VITALE PER ITALIANI: in cinese lo sconto esprime LA PERCENTUALE CHE PAGHI, NON quella tolta! Quindi "打九折" (dǎ jiǔzhé = 9 decimi) significa 10% DI SCONTO (paghi il 90%); "八五折" (bāwǔzhé) = 15% di sconto (paghi l’85%); "七折" = 30% di sconto! Invertirlo in trattativa a Shenzhen costa carissimo!',
    examples: [
      {
        zh: '量大有折扣吗？能不能打九五折？',
        pinyin: 'Liàng dà yǒu zhékòu ma? Néng bu néng dǎ jiǔwǔzhé?',
        ipa: '/ljɑŋ˥˩ ta˥˩ jou̯˨˩ ʈʂɤ˧˥ kʰou̯˥˩ ma | nəŋ˧˥ pu nəŋ˧˥ ta˧˥ tɕjou̯˧˥ u˨˩ ʈʂɤ˧˥/',
        it: 'Per grandi volumi c’è uno sconto? Potete farci il cinque per cento di sconto (9,5 zhé)?',
      },
      {
        zh: '这已经是最低出厂价了，没有折扣空间。',
        pinyin: 'Zhè yǐjīng shì zuìdī chūchǎngjià le, méiyǒu zhékòu kōngjiān.',
        ipa: '/ʈʂɤ˥˩ i˨˩ tɕiŋ˥ ʂʅ˥˩ tswei̯˥˩ ti˥ ʈʂʰu˥ ʈʂʰɑŋ˨˩ tɕja˥˩ lə | mei̯˧˥ jou̯˨˩ ʈʂɤ˧˥ kʰou̯˥˩ kʰʊŋ˥ tɕjɛn˥/',
        it: 'Questo è già il prezzo franco fabbrica più basso: non c’è margine di sconto.',
      },
    ],
  },
  {
    id: 'biz-danjia',
    simplified: '单价',
    pinyin: 'dānjià',
    pinyinNumeric: 'dan1jia4',
    ipaStrict: '/tan˥ tɕja˥˩/',
    tonePattern: [1, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'prezzo unitario',
    meaningEn: 'unit price',
    breakdown: [
      {
        char: '单',
        pinyin: 'dān',
        ipa: '/tan˥/',
        radical: '十',
        radicalMeaningIt: 'dieci',
        strokeCount: 8,
        semanticNoteIt:
          'Singolo, individuale (opposto a 总 zǒng, totale).',
        phoneticComponent: null,
      },
      {
        char: '价',
        pinyin: 'jià',
        ipa: '/tɕja˥˩/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 6,
        semanticNoteIt:
          'Radicale della persona (亻) + fonetico 介 (jiè): prezzo.',
        phoneticComponent: '介',
      },
    ],
    usageNoteIt:
      'Nelle distinte BOM elettroniche di Huaqiangbei il 单价 dei componenti passivi o dei chip può essere espresso fino al terzo o quarto decimale di RMB (es. 0.085元/片) e scende a scaglioni ("阶梯价" jiētījià = tiered pricing) tra 1k, 10k e 100k pezzi.',
    examples: [
      {
        zh: '订单到一万件，单价可以降两块。',
        pinyin: 'Dìngdān dào yíwàn jiàn, dānjià kěyǐ jiàng liǎng kuài.',
        ipa: '/tiŋ˥˩ tan˥ tɑu̯˥˩ i˧˥ wan˥˩ tɕjɛn˥˩ | tan˥ tɕja˥˩ kʰɤ˧˥ i˨˩ tɕjɑŋ˥˩ ljɑŋ˨˩ kʰwai̯˥˩/',
        it: 'Se l’ordine arriva a diecimila pezzi, il prezzo unitario può scendere di due yuan.',
      },
      {
        zh: '请把每个配件的单价列清楚。',
        pinyin: 'Qǐng bǎ měi ge pèijiàn de dānjià liè qīngchu.',
        ipa: '/tɕʰiŋ˧˥ pa˨˩ mei̯˨˩ kə pʰei̯˥˩ tɕjɛn˥˩ tə tan˥ tɕja˥˩ ljɛ˥˩ tɕʰiŋ˥ ʈʂʰu/',
        it: 'Per favore elencate chiaramente il prezzo unitario di ciascun componente.',
      },
    ],
  },
  {
    id: 'biz-dingjin',
    simplified: '定金',
    pinyin: 'dìngjīn',
    pinyinNumeric: 'ding4jin1',
    ipaStrict: '/tiŋ˥˩ tɕin˥/',
    tonePattern: [4, 1],
    domain: 'business',
    register: 'standard',
    meaningIt: 'caparra confirmatoria (non rimborsabile)',
    meaningEn: 'earnest money / non-refundable deposit',
    breakdown: [
      {
        char: '定',
        pinyin: 'dìng',
        ipa: '/tiŋ˥˩/',
        radical: '宀',
        radicalMeaningIt: 'tetto',
        strokeCount: 8,
        semanticNoteIt:
          'Piede fermo (正/疋) sotto un tetto stabile (宀): "fissare definitivamente, vincolare".',
        phoneticComponent: null,
      },
      {
        char: '金',
        pinyin: 'jīn',
        ipa: '/tɕin˥/',
        radical: '金',
        radicalMeaningIt: 'metallo',
        strokeCount: 8,
        semanticNoteIt:
          'Pepite di metallo prezioso sepolte nella terra sotto una copertura: "oro, somma di denaro".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'DISTINZIONE LEGALE CRITICA IN CINA: "定金" (con 定 = fissare) e "订金" (con 订 = prenotare) si pronunciano IDENTICI (dìngjīn)! Ma per il Codice Civile cinese "定金" è una CAPARRA CONFIRMATORIA (se annulli perdi la somma; se la fabbrica è inadempiente deve restituire il doppio), mentre "订金" è un semplice acconto rimborsabile! Controlla sempre il carattere scritto nel contratto!',
    examples: [
      {
        zh: '签合同后先付百分之三十定金，出货前付清尾款。',
        pinyin: 'Qiān hétong hòu xiān fù bǎifēnzhī sānshí dìngjīn, chūhuò qián fùqīng wěikuǎn.',
        ipa: '/tɕʰjɛn˥ xɤ˧˥ tʰʊŋ xou̯˥˩ ɕjɛn˥ fu˥˩ pai̯˨˩ fən˥ ʈʂʅ˥ san˥ ʂʅ˧˥ tiŋ˥˩ tɕin˥ | ʈʂʰu˥ xwo˥˩ tɕʰjɛn˧˥ fu˥˩ tɕʰiŋ˥ wei̯˧˥ kʰwan˨˩˦/',
        it: 'Dopo la firma del contratto si versa il 30% di caparra, e il saldo del 70% prima della spedizione.',
      },
      {
        zh: '开模需要先收一半定金。',
        pinyin: 'Kāimó xūyào xiān shōu yíbàn dìngjīn.',
        ipa: '/kʰai̯˥ mo˧˥ ɕy˥ jɑu̯˥˩ ɕjɛn˥ ʂou̯˥ i˧˥ pan˥˩ tiŋ˥˩ tɕin˥/',
        it: 'Per avviare lo stampo occorre incassare prima metà caparra.',
      },
    ],
  },
  {
    id: 'biz-fukuan',
    simplified: '付款',
    pinyin: 'fùkuǎn',
    pinyinNumeric: 'fu4kuan3',
    ipaStrict: '/fu˥˩ kʰwan˨˩˦/',
    tonePattern: [4, 3],
    domain: 'business',
    register: 'standard',
    meaningIt: 'pagamento / pagare',
    meaningEn: 'payment / to pay',
    breakdown: [
      {
        char: '付',
        pinyin: 'fù',
        ipa: '/fu˥˩/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 5,
        semanticNoteIt:
          'Una mano (寸) che porge qualcosa a una persona (亻): "consegnare, corrispondere denaro".',
        phoneticComponent: null,
      },
      {
        char: '款',
        pinyin: 'kuǎn',
        ipa: '/kʰwan˨˩˦/',
        radical: '欠',
        radicalMeaningIt: 'sbadiglio / mancare',
        strokeCount: 12,
        semanticNoteIt:
          'Clausola, articolo o somma stanziata di denaro (anche "modello/variante" di prodotto: 这款芯片).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Copre sia i pagamenti retail a Shenzhen (微信付款 WeChat Pay, 支付宝付款 Alipay — mostra il tuo QR dicendo "你扫我还是我扫你？" "Scansioni tu me o io te?") sia le condizioni B2B internazionali ("付款方式" fùkuǎn fāngshì = termini di pagamento, es. T/T 电汇).',
    examples: [
      {
        zh: '请问你们接受什么付款方式？',
        pinyin: 'Qǐngwèn nǐmen jiēshòu shénme fùkuǎn fāngshì?',
        ipa: '/tɕʰiŋ˨˩ wən˥˩ ni˨˩ mən tɕjɛ˥ ʂou̯˥˩ ʂən˧˥ mə fu˥˩ kʰwan˨˩ fɑŋ˥ ʂʅ˥˩/',
        it: 'Scusi, quali modalità di pagamento accettate?',
      },
      {
        zh: '质检合格后我们马上安排付款。',
        pinyin: 'Zhìjiǎn hégé hòu wǒmen mǎshàng ānpái fùkuǎn.',
        ipa: '/ʈʂʅ˥˩ tɕjɛn˨˩ xɤ˧˥ kɤ˧˥ xou̯˥˩ wo˨˩ mən ma˨˩ ʂɑŋ˥˩ an˥ pʰai̯˧˥ fu˥˩ kʰwan˨˩˦/',
        it: 'Non appena il controllo qualità avrà dato esito positivo disporremo subito il pagamento.',
      },
    ],
  },
  {
    id: 'biz-hanshui',
    simplified: '含税',
    pinyin: 'hánshuì',
    pinyinNumeric: 'han2shui4',
    ipaStrict: '/xan˧˥ ʂwei̯˥˩/',
    tonePattern: [2, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'IVA inclusa / tasse incluse',
    meaningEn: 'tax included / VAT inclusive',
    breakdown: [
      {
        char: '含',
        pinyin: 'hán',
        ipa: '/xan˧˥/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 7,
        semanticNoteIt:
          'Componente fonetica 今 (jīn, antico *kəm) sopra la bocca (口): "tenere in bocca, contenere, includere".',
        phoneticComponent: '今',
      },
      {
        char: '税',
        pinyin: 'shuì',
        ipa: '/ʂwei̯˥˩/',
        radical: '禾',
        radicalMeaningIt: 'cereale',
        strokeCount: 12,
        semanticNoteIt:
          'Grano del raccolto (禾) + staccare/cedere (兑 duì, fonetico): il tributo agricolo versato allo Stato, oggi "imposta / tassa".',
        phoneticComponent: '兑',
      },
    ],
    usageNoteIt:
      'A Shenzhen quasi tutti i fornitori hardware quotano di default "不含税" (esclusa IVA)! Se esporti regolarmente con recupero IVA cinese (出口退税 chūkǒu tuìshuì), ti serve invece il prezzo "含13%增值税专票" (inclusivo di fattura IVA speciale al 13%), che di solito costa l’8%–11% in più rispetto al prezzo cash di mercato.',
    examples: [
      {
        zh: '含税价和不含税价差多少个点？',
        pinyin: 'Hánshuìjià hé bù hánshuìjià chà duōshao ge diǎn?',
        ipa: '/xan˧˥ ʂwei̯˥˩ tɕja˥˩ xɤ˧˥ pu˥˩ xan˧˥ ʂwei̯˥˩ tɕja˥˩ ʈʂʰa˥˩ two˥ ʂɑu̯ kə tjɛn˨˩˦/',
        it: 'Quanti punti percentuali di differenza ci sono tra il prezzo IVA inclusa e IVA esclusa?',
      },
      {
        zh: '我们需要出口退税，必须报含税价。',
        pinyin: 'Wǒmen xūyào chūkǒu tuìshuì, bìxū bào hánshuìjià.',
        ipa: '/wo˨˩ mən ɕy˥ jɑu̯˥˩ ʈʂʰu˥ kʰou̯˨˩ tʰwei̯˥˩ ʂwei̯˥˩ | pi˥˩ ɕy˥ pɑu̯˥˩ xan˧˥ ʂwei̯˥˩ tɕja˥˩/',
        it: 'Abbiamo bisogno del rimborso IVA all’esportazione: dovete quotarci il prezzo IVA inclusa.',
      },
    ],
  },
  {
    id: 'biz-xianhuo',
    simplified: '现货',
    pinyin: 'xiànhuò',
    pinyinNumeric: 'xian4huo4',
    ipaStrict: '/ɕjɛn˥˩ xwo˥˩/',
    tonePattern: [4, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'merce pronta a magazzino / stock immediato',
    meaningEn: 'in-stock goods / spot stock',
    breakdown: [
      {
        char: '现',
        pinyin: 'xiàn',
        ipa: '/ɕjɛn˥˩/',
        radical: '王',
        radicalMeaningIt: 'giada',
        strokeCount: 8,
        semanticNoteIt:
          'Lucentezza della giada (王/玉) + apparire alla vista (见 jiàn, fonetico): "presente, disponibile ora".',
        phoneticComponent: '见',
      },
      {
        char: '货',
        pinyin: 'huò',
        ipa: '/xwo˥˩/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 8,
        semanticNoteIt:
          'Fonetico 化 (huà) + radicale della ricchezza/valore (贝): merce.',
        phoneticComponent: '化',
      },
    ],
    usageNoteIt:
      'La parola regina nei grattacieli SEG Plaza e HQB di Huaqiangbei: attenzione però ai broker che dicono "有现货" quando in realtà devono farsi spedire i chip da un altro magazzino ("调货" diàohuò)! A Huaqiangbei distingui sempre "自己仓库真现货" (vero stock nel vostro magazzino, spedibile in 2 ore) da "订货 / 期货" (ordine con lead time).',
    examples: [
      {
        zh: '这五千颗芯片是深圳本地现货，下午就能发。',
        pinyin: 'Zhè wǔqiān kē xīnpiàn shì Shēnzhèn běndì xiànhuò, xiàwǔ jiù néng fā.',
        ipa: '/ʈʂɤ˥˩ u˨˩ tɕʰjɛn˥ kʰɤ˥ ɕin˥ pʰjɛn˥˩ ʂʅ˥˩ ʂən˥ ʈʂən˥˩ pən˧˥ ti˥˩ ɕjɛn˥˩ xwo˥˩ | ɕja˥˩ u˨˩ tɕjou̯˥˩ nəŋ˧˥ fa˥/',
        it: 'Questi cinquemila chip sono stock reale qui a Shenzhen: possono partire già oggi pomeriggio.',
      },
      {
        zh: '没有现货的话，排产要多久？',
        pinyin: 'Méiyǒu xiànhuò de huà, páichǎn yào duōjiǔ?',
        ipa: '/mei̯˧˥ jou̯˨˩ ɕjɛn˥˩ xwo˥˩ tə xwa˥˩ | pʰai̯˧˥ ʈʂʰan˨˩ jɑu̯˥˩ two˥ tɕjou̯˨˩˦/',
        it: 'Se non c’è stock pronto, quanto tempo richiede metterli in produzione?',
      },
    ],
  },
  {
    id: 'biz-fahuo',
    simplified: '发货',
    pinyin: 'fāhuò',
    pinyinNumeric: 'fa1huo4',
    ipaStrict: '/fa˥ xwo˥˩/',
    tonePattern: [1, 4],
    domain: 'business',
    register: 'standard',
    meaningIt: 'spedire la merce',
    meaningEn: 'to ship goods / dispatch',
    breakdown: [
      {
        char: '发',
        pinyin: 'fā',
        ipa: '/fa˥/',
        radical: '又',
        radicalMeaningIt: 'mano destra',
        strokeCount: 5,
        semanticNoteIt:
          'Semplificazione di 發 (scoccare una freccia dall’arco): "lanciare, inviare, spedire".',
        phoneticComponent: null,
      },
      {
        char: '货',
        pinyin: 'huò',
        ipa: '/xwo˥˩/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 8,
        semanticNoteIt:
          'Fonetico 化 (huà) + valore commerciale (贝): merce.',
        phoneticComponent: '化',
      },
    ],
    usageNoteIt:
      'Verbo separabile (V-O): puoi inserire complementi in mezzo, ad esempio "发了三次货" (abbiamo spedito merce tre volte) o "发什么货". Per piccoli pacchi rapidi dentro Shenzhen si usa spesso un rider Huolala/Shansong ("叫个闪送发货", consegna in 45 minuti da Huaqiangbei alla fabbrica di Bao’an!).',
    examples: [
      {
        zh: '尾款到账后当天安排发货。',
        pinyin: 'Wěikuǎn dàozhàng hòu dāngtiān ānpái fāhuò.',
        ipa: '/wei̯˨˩ kʰwan˨˩ tɑu̯˥˩ ʈʂɑŋ˥˩ xou̯˥˩ tɑŋ˥ tʰjɛn˥ an˥ pʰai̯˧˥ fa˥ xwo˥˩/',
        it: 'Il giorno stesso dell’accredito del saldo organizziamo la spedizione della merce.',
      },
      {
        zh: '发货以后请把快递单号发给我。',
        pinyin: 'Fāhuò yǐhòu qǐng bǎ kuàidì dānhào fā gěi wǒ.',
        ipa: '/fa˥ xwo˥˩ i˨˩ xou̯˥˩ tɕʰiŋ˧˥ pa˨˩ kʰwai̯˥˩ ti˥˩ tan˥ xɑu̯˥˩ fa˥ kei̯˧˥ wo˨˩˦/',
        it: 'Dopo la spedizione inviami per favore il numero di tracking del corriere.',
      },
    ],
  },
  {
    id: 'biz-hetong',
    simplified: '合同',
    pinyin: 'hétong',
    pinyinNumeric: 'he2tong5',
    ipaStrict: '/xɤ˧˥ tʰʊŋ/',
    tonePattern: [2, 5],
    domain: 'business',
    register: 'standard',
    meaningIt: 'contratto',
    meaningEn: 'contract',
    breakdown: [
      {
        char: '合',
        pinyin: 'hé',
        ipa: '/xɤ˧˥/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 6,
        semanticNoteIt:
          'Un coperchio che combacia perfettamente con il recipiente sottostante (口): "unire, concordare".',
        phoneticComponent: null,
      },
      {
        char: '同',
        pinyin: 'tóng',
        ipa: '/tʰʊŋ˧˥/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 6,
        semanticNoteIt:
          'Più persone che parlano all’unisono (口) sotto la stessa volta: "uguale, comune".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'In Cina un contratto aziendale ("采购合同" contratto d’acquisto) acquista piena forza probatoria solo quando reca il timbro rosso circolare ufficiale registrato dell’azienda ("公章" gōngzhāng o "合同专用章"), molto più vincolante della semplice firma autografa occidentale!',
    examples: [
      {
        zh: '请盖好公章，把合同扫描件发给我。',
        pinyin: 'Qǐng gàihǎo gōngzhāng, bǎ hétong sǎomiáojiàn fā gěi wǒ.',
        ipa: '/tɕʰiŋ˨˩ kai̯˥˩ xɑu̯˨˩ kʊŋ˥ ʈʂɑŋ˥ | pa˨˩ xɤ˧˥ tʰʊŋ sɑu̯˨˩ mjɑu̯˧˥ tɕjɛn˥˩ fa˥ kei̯˧˥ wo˨˩˦/',
        it: 'Apponete il timbro ufficiale aziendale e inviatemi la scansione del contratto.',
      },
      {
        zh: '质量标准和违约责任要写进合同里。',
        pinyin: 'Zhìliàng biāozhǔn hé wéiyuē zérèn yào xiějìn hétong lǐ.',
        ipa: '/ʈʂʅ˥˩ ljɑŋ˥˩ pjɑu̯˥ ʈʂwən˨˩ xɤ˧˥ wei̯˧˥ ɥɛ˥ tsɤ˧˥ ɻən˥˩ jɑu̯˥˩ ɕjɛ˨˩ tɕin˥˩ xɤ˧˥ tʰʊŋ li˨˩˦/',
        it: 'Gli standard qualitativi e le penali per inadempimento devono essere scritti nel contratto.',
      },
    ],
  },
  {
    id: 'biz-kaipiao',
    simplified: '开票',
    pinyin: 'kāipiào',
    pinyinNumeric: 'kai1piao4',
    ipaStrict: '/kʰai̯˥ pʰjɑu̯˥˩/',
    tonePattern: [1, 4],
    domain: 'business',
    register: 'shenzhen-colloquial',
    meaningIt: 'emettere fattura fiscale ufficiale (fāpiào)',
    meaningEn: 'to issue an official tax invoice (fapiao)',
    breakdown: [
      {
        char: '开',
        pinyin: 'kāi',
        ipa: '/kʰai̯˥/',
        radical: '廾',
        radicalMeaningIt: 'mani giunte',
        strokeCount: 4,
        semanticNoteIt:
          'Due mani (廾) che rimuovono la sbarra di un portone: "aprire, avviare, compilare ed emettere un documento".',
        phoneticComponent: null,
      },
      {
        char: '票',
        pinyin: 'piào',
        ipa: '/pʰjɑu̯˥˩/',
        radical: '示',
        radicalMeaningIt: 'altare / segno',
        strokeCount: 11,
        semanticNoteIt:
          'Abbreviazione di 发票 (fāpiào): documento fiscale registrato nel sistema tributario digitale cinese (Golden Tax).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Espressione rapida quotidiana a Shenzhen sia al ristorante/hotel per il rimborso spese aziendale ("开发票" / "开数电票" fattura elettronica digitale inviata direttamente su WeChat o email fornendo il codice fiscale aziendale 税号 shuìhào), sia negli acquisti industriali B2B.',
    examples: [
      {
        zh: '这笔订单需要开百分之十三的增值税专票。',
        pinyin: 'Zhè bǐ dìngdān xūyào kāi bǎifēnzhī shísān de zēngzhíshuì zhuānpiào.',
        ipa: '/ʈʂɤ˥˩ pi˨˩ tiŋ˥˩ tan˥ ɕy˥ jɑu̯˥˩ kʰai̯˥ pai̯˨˩ fən˥ ʈʂʅ˥ ʂʅ˧˥ san˥ tə tsəŋ˥ ʈʂʅ˧˥ ʂwei̯˥˩ ʈʂwan˥ pʰjɑu̯˥˩/',
        it: 'Per questo ordine occorre emettere fattura IVA speciale al tredici per cento.',
      },
      {
        zh: '不开票的话，单价能便宜多少？',
        pinyin: 'Bù kāipiào de huà, dānjià néng piányi duōshao?',
        ipa: '/pu˥˩ kʰai̯˥ pʰjɑu̯˥˩ tə xwa˥˩ | tan˥ tɕja˥˩ nəŋ˧˥ pʰjɛn˧˥ i two˥ ʂɑu̯/',
        it: 'Senza emissione di fapiao (per vendita locale), di quanto può scendere il prezzo unitario?',
      },
    ],
  },
  {
    id: 'biz-pianyi',
    simplified: '便宜',
    pinyin: 'piányi',
    pinyinNumeric: 'pian2yi5',
    ipaStrict: '/pʰjɛn˧˥ i/',
    tonePattern: [2, 5],
    domain: 'business',
    register: 'standard',
    meaningIt: 'economico / ridurre il prezzo',
    meaningEn: 'inexpensive / cheaper',
    breakdown: [
      {
        char: '便',
        pinyin: 'pián',
        ipa: '/pʰjɛn˧˥/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 9,
        semanticNoteIt:
          'CARATTERE POLIFONO (多音字): in 方便 (fāngbiàn, comodo) si legge biàn /pjɛn˥˩/, ma in 便宜 (economico) si legge obbligatoriamente pián /pʰjɛn˧˥/ aspirato!',
        phoneticComponent: null,
      },
      {
        char: '宜',
        pinyin: 'yi',
        ipa: '/i˧˥/',
        radical: '宀',
        radicalMeaningIt: 'tetto',
        strokeCount: 8,
        semanticNoteIt:
          'Vivande disposte sull’altare domestico (且) sotto un tetto (宀): "appropriato, vantaggioso" (qui in tono neutro).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Attenzione alla pronuncia di 便: qui è "pián" con forte aspirazione /pʰ/ e 2° tono! In trattativa con fabbriche serie di Shenzhen evita di dire solo "太贵了，便宜一点" (troppo caro, fammi meno): lega sempre la richiesta di riduzione a un vantaggio concreto per il fornitore (ordini ricorrenti 长期合作, pagamento rapido, quantità maggiore).',
    examples: [
      {
        zh: '我们是长期合作，单价再便宜一点吧。',
        pinyin: 'Wǒmen shì chángqī hézuò, dānjià zài piányi yìdiǎn ba.',
        ipa: '/wo˨˩ mən ʂʅ˥˩ ʈʂʰɑŋ˧˥ tɕʰi˥ xɤ˧˥ tswo˥˩ | tan˥ tɕja˥˩ tsai̯˥˩ pʰjɛn˧˥ i i˥˩ tjɛn˨˩ pa/',
        it: 'La nostra è una collaborazione a lungo termine: limate ancora un po’ il prezzo unitario.',
      },
      {
        zh: '在华强北买芯片，太便宜的要小心翻新货。',
        pinyin: 'Zài Huáqiángběi mǎi xīnpiàn, tài piányi de yào xiǎoxīn fānxīnhuò.',
        ipa: '/tsai̯˥˩ xwa˧˥ tɕʰjɑŋ˧˥ pei̯˨˩ mai̯˨˩ ɕin˥ pʰjɛn˥˩ | tʰai̯˥˩ pʰjɛn˧˥ i tə jɑu̯˥˩ ɕjɑu̯˨˩ ɕin˥ fan˥ ɕin˥ xwo˥˩/',
        it: 'Comprando chip a Huaqiangbei, se il prezzo è troppo basso bisogna fare attenzione ai pezzi ricondizionati (refurbished).',
      },
    ],
  },

  /* ================================================================== */
  /* TECH, HARDWARE & HUAQIANGBEI SHENZHEN (14 voci)                    */
  /* ================================================================== */
  {
    id: 'tech-zhuban',
    simplified: '主板',
    pinyin: 'zhǔbǎn',
    pinyinNumeric: 'zhu3ban3',
    ipaStrict: '/ʈʂu˧˥ pan˨˩˦/',
    tonePattern: [3, 3],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'scheda madre / mainboard (PCBA principale)',
    meaningEn: 'motherboard / mainboard',
    breakdown: [
      {
        char: '主',
        pinyin: 'zhǔ',
        ipa: '/ʈʂu˨˩˦/',
        radical: '丶',
        radicalMeaningIt: 'punto',
        strokeCount: 5,
        semanticNoteIt:
          'Fiamma immobile (丶) in cima a un candelabro (王): ciò che sta al centro e governa ("principale, master").',
        phoneticComponent: null,
      },
      {
        char: '板',
        pinyin: 'bǎn',
        ipa: '/pan˨˩˦/',
        radical: '木',
        radicalMeaningIt: 'legno / albero',
        strokeCount: 8,
        semanticNoteIt:
          'Tavola di legno (木) + componente fonetica 反 (fǎn, antica bilabiale): lastra piana, scheda elettronica (PCB = 电路板).',
        phoneticComponent: '反',
      },
    ],
    usageNoteIt:
      'Nota il sandhi 3°+3°: zhǔbǎn si pronuncia /ʈʂu˧˥ pan˨˩˦/ ("zhúbǎn")! Nei laboratori hardware di Nanshan e Bao’an distingui bene tra "裸板 / 光板" (luǒbǎn / guāngbǎn = bare PCB nudo non popolato) e "PCBA主板" (scheda madre già assemblata con componenti SMT/DIP).',
    examples: [
      {
        zh: '这块四层主板已经完成SMT贴片测试。',
        pinyin: 'Zhè kuài sì céng zhǔbǎn yǐjīng wánchéng SMT tiēpiàn cèshì.',
        ipa: '/ʈʂɤ˥˩ kʰwai̯˥˩ sɿ˥˩ tsʰəŋ˧˥ ʈʂu˧˥ pan˨˩ i˨˩ tɕiŋ˥ wan˧˥ ʈʂʰəŋ˧˥ ɛs ɛm tʰi tʰjɛ˥ pʰjɛn˥˩ tsʰɤ˥˩ ʂʅ˥˩/',
        it: 'Questa scheda madre a quattro layer ha già completato il collaudo dopo il montaggio SMT.',
      },
      {
        zh: '主板上的电源管理芯片发热有点高。',
        pinyin: 'Zhǔbǎn shàng de diànyuán guǎnlǐ xīnpiàn fārè yǒudiǎn gāo.',
        ipa: '/ʈʂu˧˥ pan˨˩ ʂɑŋ˥˩ tə tjɛn˥˩ ɥɛn˧˥ kwan˧˥ li˨˩ ɕin˥ pʰjɛn˥˩ fa˥ ɻɤ˥˩ jou̯˧˥ tjɛn˨˩ kɑu̯˥/',
        it: 'Il chip di gestione alimentazione (PMIC) sulla scheda madre scalda un po’ troppo.',
      },
    ],
  },
  {
    id: 'tech-xinpian',
    simplified: '芯片',
    pinyin: 'xīnpiàn',
    pinyinNumeric: 'xin1pian4',
    ipaStrict: '/ɕin˥ pʰjɛn˥˩/',
    tonePattern: [1, 4],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'chip / circuito integrato (IC)',
    meaningEn: 'microchip / integrated circuit (IC)',
    breakdown: [
      {
        char: '芯',
        pinyin: 'xīn',
        ipa: '/ɕin˥/',
        radical: '艹',
        radicalMeaningIt: 'erba / pianta',
        strokeCount: 7,
        semanticNoteIt:
          'Midollo di giunco per stoppini (艹) + componente fonetica e semantica 心 (xīn, "cuore"): il nucleo interno o die di silicio.',
        phoneticComponent: '心',
      },
      {
        char: '片',
        pinyin: 'piàn',
        ipa: '/pʰjɛn˥˩/',
        radical: '片',
        radicalMeaningIt: 'tavoletta / lastra',
        strokeCount: 4,
        semanticNoteIt:
          'Metà destra di un tronco spaccato (木): fetta sottilissima, wafer o lamina.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'A Huaqiangbei i chip si contano con il classificatore "颗" (kē = chicco/granello, es. "五千颗芯片") oppure "片" (piàn), o a bobine intere per macchine pick-and-place ("一整盘" yì zhěng pán = full reel). Chiedi sempre "原装正品" (yuánzhuāng zhèngpǐn = originale nuovo di fabbrica in confezione sigillata) e il Date Code ("批号/年份")!',
    examples: [
      {
        zh: '这颗蓝牙芯片必须保证全新原装正品。',
        pinyin: 'Zhè kē lányá xīnpiàn bìxū bǎozhèng quánxīn yuánzhuāng zhèngpǐn.',
        ipa: '/ʈʂɤ˥˩ kʰɤ˥ lan˧˥ ja˧˥ ɕin˥ pʰjɛn˥˩ pi˥˩ ɕy˥ pɑu̯˨˩ ʈʂəŋ˥˩ tɕʰɥɛn˧˥ ɕin˥ ɥɛn˧˥ ʈʂwɑŋ˥ ʈʂəŋ˥˩ pʰin˨˩˦/',
        it: 'Questo chip Bluetooth deve essere garantito nuovo di fabbrica e 100% originale.',
      },
      {
        zh: '主控芯片缺货，有没有国产替代方案？',
        pinyin: 'Zhǔkòng xīnpiàn quēhuò, yǒu méiyǒu guóchǎn tìdài fāng’àn?',
        ipa: '/ʈʂu˨˩ kʰʊŋ˥˩ ɕin˥ pʰjɛn˥˩ tɕʰɥɛ˥ xwo˥˩ | jou̯˨˩ mei̯˧˥ jou̯˨˩ kwo˧˥ ʈʂʰan˨˩ tʰi˥˩ tai̯˥˩ fɑŋ˥ an˥˩/',
        it: 'Il microcontrollore principale è in shortage: esiste una soluzione alternativa pin-to-pin di produzione cinese?',
      },
    ],
  },
  {
    id: 'tech-chuanganqi',
    simplified: '传感器',
    pinyin: 'chuángǎnqì',
    pinyinNumeric: 'chuan2gan3qi4',
    ipaStrict: '/ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩/',
    tonePattern: [2, 3, 4],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'sensore',
    meaningEn: 'sensor',
    breakdown: [
      {
        char: '传',
        pinyin: 'chuán',
        ipa: '/ʈʂʰwan˧˥/',
        radical: '亻',
        radicalMeaningIt: 'persona',
        strokeCount: 6,
        semanticNoteIt:
          'Persona/staffetta (亻) + componente fonetica 专 (zhuān): "trasmettere, propagare un segnale".',
        phoneticComponent: '专',
      },
      {
        char: '感',
        pinyin: 'gǎn',
        ipa: '/kan˨˩˦/',
        radical: '心',
        radicalMeaningIt: 'cuore / mente',
        strokeCount: 13,
        semanticNoteIt:
          'Componente fonetica 咸 (xián) sopra il cuore/percezione (心): "percepire, rilevare una grandezza fisica".',
        phoneticComponent: '咸',
      },
      {
        char: '器',
        pinyin: 'qì',
        ipa: '/tɕʰi˥˩/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 16,
        semanticNoteIt:
          ' Cane da guardia (犬) al centro di quattro vasi/recipienti (口×4): "dispositivo, apparato tecnico".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Esercizio fonetico perfetto in tre sillabe: inizia con una retroflessa aspirata ("chuán" /ʈʂʰwan˧˥/), passa a una velare sorda in mezzo terzo tono ("gǎn" /kan˨˩/) e chiude con una palatale aspirata ("qì" /tɕʰi˥˩/). Copre sensori di temperatura (温度传感器), ottici, IMU e LiDAR (ecosistema robotica/droni di Shenzhen Nanshan).',
    examples: [
      {
        zh: '这个温湿度传感器的精度是多少？',
        pinyin: 'Zhège wēnshīdù chuángǎnqì de jīngdù shì duōshao?',
        ipa: '/ʈʂɤ˥˩ kə wən˥ ʂʅ˥ tu˥˩ ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ tə tɕiŋ˥ tu˥˩ ʂʅ˥˩ two˥ ʂɑu̯/',
        it: 'Qual è la precisione di questo sensore di temperatura e umidità?',
      },
      {
        zh: '传感器排线焊接的时候要注意防静电。',
        pinyin: 'Chuángǎnqì páixiàn hànjiē de shíhou yào zhùyì fáng jìngdiàn.',
        ipa: '/ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ pʰai̯˧˥ ɕjɛn˥˩ xan˥˩ tɕjɛ˥ tə ʂʅ˧˥ xou̯ jɑu̯˥˩ ʈʂu˥˩ i˥˩ fɑŋ˧˥ tɕiŋ˥˩ tjɛn˥˩/',
        it: 'Durante la saldatura del cavo flat del sensore bisogna curare la protezione ESD (scariche elettrostatiche).',
      },
    ],
  },
  {
    id: 'tech-dianchi',
    simplified: '电池',
    pinyin: 'diànchí',
    pinyinNumeric: 'dian4chi2',
    ipaStrict: '/tjɛn˥˩ ʈʂʰʅ˧˥/',
    tonePattern: [4, 2],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'batteria / accumulatore',
    meaningEn: 'battery',
    breakdown: [
      {
        char: '电',
        pinyin: 'diàn',
        ipa: '/tjɛn˥˩/',
        radical: '田',
        radicalMeaningIt: 'campo',
        strokeCount: 5,
        semanticNoteIt:
          'Lampo che scocca dalle nubi (forma semplificata di 電, senza 雨 superiore): elettricità.',
        phoneticComponent: null,
      },
      {
        char: '池',
        pinyin: 'chí',
        ipa: '/ʈʂʰʅ˧˥/',
        radical: '氵',
        radicalMeaningIt: 'acqua',
        strokeCount: 6,
        semanticNoteIt:
          'Acqua (氵) + componente fonetica 也 (yě, antico *lAj): "vasca, serbatoio"; con 电 indica un "serbatoio di carica elettrica".',
        phoneticComponent: '也',
      },
    ],
    usageNoteIt:
      'Shenzhen (patria di BYD e di centinaia di pack-maker a Longhua e Dongguan) è la capitale mondiale delle batterie. Per l’export aereo/marittimo da Shenzhen o Hong Kong verifica SEMPRE prima dell’ordine che la batteria abbia già le certificazioni di trasporto "UN38.3" e "MSDS", altrimenti la dogana blocca l’intero lotto!',
    examples: [
      {
        zh: '这块电池的容量是五千毫安时。',
        pinyin: 'Zhè kuài diànchí de róngliàng shì wǔqiān háo’ānshí.',
        ipa: '/ʈʂɤ˥˩ kʰwai̯˥˩ tjɛn˥˩ ʈʂʰʅ˧˥ tə ɻʊŋ˧˥ ljɑŋ˥˩ ʂʅ˥˩ u˨˩ tɕʰjɛn˥ xɑu̯˧˥ an˥ ʂʅ˧˥/',
        it: 'La capacità di questa batteria è di 5.000 mAh.',
      },
      {
        zh: '带电池的产品空运需要UN38.3报告。',
        pinyin: 'Dài diànchí de chǎnpǐn kōngyùn xūyào UN38.3 bàogào.',
        ipa: '/tai̯˥˩ tjɛn˥˩ ʈʂʰʅ˧˥ tə ʈʂʰan˧˥ pʰin˨˩ kʰʊŋ˥ yn˥˩ ɕy˥ jɑu̯˥˩ ju ɛn san pa tjɛn san pɑu̯˥˩ kɑu̯˥˩/',
        it: 'I prodotti contenenti batterie richiedono il report UN38.3 per la spedizione aerea.',
      },
    ],
  },
  {
    id: 'tech-lidian',
    simplified: '锂电',
    pinyin: 'lǐdiàn',
    pinyinNumeric: 'li3dian4',
    ipaStrict: '/li˨˩ tjɛn˥˩/',
    tonePattern: [3, 4],
    domain: 'tech',
    register: 'tech-hybrid',
    meaningIt: 'batteria al litio (Li-ion / LiPo / LiFePO4)',
    meaningEn: 'lithium battery',
    breakdown: [
      {
        char: '锂',
        pinyin: 'lǐ',
        ipa: '/li˨˩˦/',
        radical: '钅',
        radicalMeaningIt: 'metallo',
        strokeCount: 12,
        semanticNoteIt:
          'Esempio cristallino della tavola periodica cinese: radicale del metallo solido (钅) + componente fonetica 里 (lǐ) = elemento chimico Litio (Li)!',
        phoneticComponent: '里',
      },
      {
        char: '电',
        pinyin: 'diàn',
        ipa: '/tjɛn˥˩/',
        radical: '田',
        radicalMeaningIt: 'campo',
        strokeCount: 5,
        semanticNoteIt:
          'Abbreviazione tecnica di 电池 (batteria) ed energia elettrica.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Abbreviazione industriale onnipresente nei distretti tech di Shenzhen per "锂电池" (lǐdiànchí): distingui nelle specifiche tecniche tra "聚合物锂电" (polimeri di litio LiPo a bustina per elettronica consumer) e "磷酸铁锂" (LiFePO4 per power station e veicoli elettrici), e verifica sempre la scheda di protezione "保护板" (BMS).',
    examples: [
      {
        zh: '这款锂电带过充保护板吗？',
        pinyin: 'Zhè kuǎn lǐdiàn dài guòchōng bǎohùbǎn ma?',
        ipa: '/ʈʂɤ˥˩ kʰwan˨˩ li˨˩ tjɛn˥˩ tai̯˥˩ kwo˥˩ ʈʂʰʊŋ˥ pɑu̯˨˩ xu˥˩ pan˨˩ ma/',
        it: 'Questa batteria al litio integra la scheda di protezione (BMS) contro il sovraccarico?',
      },
      {
        zh: '电芯用的是A品聚合物锂电。',
        pinyin: 'Diànxīn yòng de shì A-pǐn jùhéwù lǐdiàn.',
        ipa: '/tjɛn˥˩ ɕin˥ jʊŋ˥˩ tə ʂʅ˥˩ ei̯ pʰin˨˩ tɕy˥˩ xɤ˧˥ u˥˩ li˨˩ tjɛn˥˩/',
        it: 'Le celle utilizzate sono batterie ai polimeri di litio di Grado A.',
      },
    ],
  },
  {
    id: 'tech-zhijian',
    simplified: '质检',
    pinyin: 'zhìjiǎn',
    pinyinNumeric: 'zhi4jian3',
    ipaStrict: '/ʈʂʅ˥˩ tɕjɛn˨˩˦/',
    tonePattern: [4, 3],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'controllo qualità / ispezione QC',
    meaningEn: 'quality inspection / QC',
    breakdown: [
      {
        char: '质',
        pinyin: 'zhì',
        ipa: '/ʈʂʅ˥˩/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 8,
        semanticNoteIt:
          'Abbreviazione di 质量 (zhìliàng): qualità del prodotto.',
        phoneticComponent: null,
      },
      {
        char: '检',
        pinyin: 'jiǎn',
        ipa: '/tɕjɛn˨˩˦/',
        radical: '木',
        radicalMeaningIt: 'legno / albero',
        strokeCount: 11,
        semanticNoteIt:
          'Radicale del legno/sigillo (木) + componente fonetica 佥 (qiān, antico *kram): "verificare, ispezionare" (abbreviazione di 检查).',
        phoneticComponent: '佥',
      },
    ],
    usageNoteIt:
      'Nelle fabbriche di Shenzhen e Dongguan il flusso 质检 usa quotidianamente sigle ibride sino-inglesi: "IQC来料质检" (controllo componenti in ingresso), "IPQC巡检" (controllo durante l’assemblaggio), "全检" (quánjiǎn = 100% inspection pezzo per pezzo) vs "抽检" (chōujiǎn = controllo a campione AQL prima del saldo!).',
    examples: [
      {
        zh: '出货前我们要派第三方去工厂做质检。',
        pinyin: 'Chūhuò qián wǒmen yào pài dì-sānfāng qù gōngchǎng zuò zhìjiǎn.',
        ipa: '/ʈʂʰu˥ xwo˥˩ tɕʰjɛn˧˥ wo˨˩ mən jɑu̯˥˩ pʰai̯˥˩ ti˥˩ san˥ fɑŋ˥ tɕʰy˥˩ kʊŋ˥ ʈʂʰɑŋ˨˩ tswo˥˩ ʈʂʅ˥˩ tɕjɛn˨˩˦/',
        it: 'Prima della spedizione manderemo un ente terzo in fabbrica a eseguire l’ispezione qualità.',
      },
      {
        zh: '第一批货必须百分百全检，不能只做抽检。',
        pinyin: 'Dì-yī pī huò bìxū bǎifēnbǎi quánjiǎn, bù néng zhǐ zuò chōujiǎn.',
        ipa: '/ti˥˩ i˥ pʰi˥ xwo˥˩ pi˥˩ ɕy˥ pai̯˨˩ fən˥ pai̯˨˩ tɕʰɥɛn˧˥ tɕjɛn˨˩ | pu˥˩ nəŋ˧˥ ʈʂʅ˨˩ tswo˥˩ ʈʂʰou̯˥ tɕjɛn˨˩˦/',
        it: 'Il primo lotto deve subire un controllo qualità al 100% pezzo per pezzo, non solo a campione.',
      },
    ],
  },
  {
    id: 'tech-buliangpin',
    simplified: '不良品',
    pinyin: 'bùliángpǐn',
    pinyinNumeric: 'bu4liang2pin3',
    ipaStrict: '/pu˥˩ ljɑŋ˧˥ pʰin˨˩˦/',
    tonePattern: [4, 2, 3],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'pezzo difettoso / unità non conforme (NG)',
    meaningEn: 'defective unit / non-conforming product (NG)',
    breakdown: [
      {
        char: '不',
        pinyin: 'bù',
        ipa: '/pu˥˩/',
        radical: '一',
        radicalMeaningIt: 'uno / tratto orizzontale',
        strokeCount: 4,
        semanticNoteIt:
          'Negazione (qui davanti a 2° tono mantiene il 4° tono pieno /pu˥˩/!).',
        phoneticComponent: null,
      },
      {
        char: '良',
        pinyin: 'liáng',
        ipa: '/ljɑŋ˧˥/',
        radical: '艮',
        radicalMeaningIt: 'fermo / limite',
        strokeCount: 7,
        semanticNoteIt:
          'Setaccio o granaio che separa il grano puro: "buono, conforme, integro".',
        phoneticComponent: null,
      },
      {
        char: '品',
        pinyin: 'pǐn',
        ipa: '/pʰin˨˩˦/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 9,
        semanticNoteIt:
          'Articolo / pezzo manifatturiero (opposto a 良品 liángpǐn = unità conforme OK).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Sulle linee d’assemblaggio di Shenzhen vedrai sempre due cestini colorati: verde "良品 / OK" e rosso "不良品 / NG" (No Good)! Concorda sempre a contratto il tetto massimo di "不良率" (bùliánglǜ = defect rate, es. < 0.3%) e la clausola di sostituzione gratuita 1:1 ("备品" bèipǐn = pezzi di scorta gratuiti inclusi nel lotto, spesso 0.5%–1%).',
    examples: [
      {
        zh: '质检发现了十二个不良品，需要返工。',
        pinyin: 'Zhìjiǎn fāxiànle shí’èr ge bùliángpǐn, xūyào fǎngōng.',
        ipa: '/ʈʂʅ˥˩ tɕjɛn˨˩ fa˥ ɕjɛn˥˩ lə ʂʅ˧˥ ɚ˥˩ kə pu˥˩ ljɑŋ˧˥ pʰin˨˩ | ɕy˥ jɑu̯˥˩ fan˨˩ kʊŋ˥/',
        it: 'Il controllo qualità ha rilevato dodici pezzi difettosi che richiedono rilavorazione (rework).',
      },
      {
        zh: '不良品率如果超过千分之五，工厂负责免费补货。',
        pinyin: 'Bùliángpǐn lǜ rúguǒ chāoguò qiānfēnzhī wǔ, gōngchǎng fùzé miǎnfèi bǔhuò.',
        ipa: '/pu˥˩ ljɑŋ˧˥ pʰin˨˩ ly˥˩ ɻu˧˥ kwo˨˩ ʈʂʰɑu̯˥ kwo˥˩ tɕʰjɛn˥ fən˥ ʈʂʅ˥ u˨˩ | kʊŋ˥ ʈʂʰɑŋ˨˩ fu˥˩ tsɤ˧˥ mjɛn˨˩ fei̯˥˩ pu˨˩ xwo˥˩/',
        it: 'Se il tasso di difettosità supera il cinque per mille, la fabbrica risponde con sostituzione gratuita.',
      },
    ],
  },
  {
    id: 'tech-dayang',
    simplified: '打样',
    pinyin: 'dǎyàng',
    pinyinNumeric: 'da3yang4',
    ipaStrict: '/ta˨˩ jɑŋ˥˩/',
    tonePattern: [3, 4],
    domain: 'tech',
    register: 'tech-hybrid',
    meaningIt: 'prototipare / realizzare campioni (PCB, CNC, 3D)',
    meaningEn: 'rapid prototyping / making engineering samples',
    breakdown: [
      {
        char: '打',
        pinyin: 'dǎ',
        ipa: '/ta˨˩˦/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 5,
        semanticNoteIt:
          'Mano (扌) + fonetico 丁 (dīng): produrre fisicamente, fabbricare.',
        phoneticComponent: '丁',
      },
      {
        char: '样',
        pinyin: 'yàng',
        ipa: '/jɑŋ˥˩/',
        radical: '木',
        radicalMeaningIt: 'legno / albero',
        strokeCount: 10,
        semanticNoteIt:
          'Legno (木) + fonetico 羊 (yáng): prototipo/campione (abbreviazione di 样品 / 样板).',
        phoneticComponent: '羊',
      },
    ],
    usageNoteIt:
      'Il superpotere dell’ecosistema hardware di Shenzhen ("Shenzhen Speed"): inviando i file Gerber la mattina per un "PCB打样" o uno chassis "CNC手板打样" (prototipo meccanico fresato dal pieno), puoi avere le schede fisiche sulla scrivania a Nanshan entro 24–48 ore!',
    examples: [
      {
        zh: 'Gerber文件发过去了，先安排二十片PCB打样。',
        pinyin: 'Gerber wénjiàn fā guòqu le, xiān ānpái èrshí piàn PCB dǎyàng.',
        ipa: '/kɤpɚ wən˧˥ tɕjɛn˥˩ fa˥ kwo˥˩ tɕʰy lə | ɕjɛn˥ an˥ pʰai̯˧˥ ɚ˥˩ ʂʅ˧˥ pʰjɛn˥˩ pʰi sɿ pi ta˨˩ jɑŋ˥˩/',
        it: 'Ho inviato i file Gerber: avviamo prima una prototipazione rapida da venti PCB.',
      },
      {
        zh: '外壳先做3D打印打样，确认结构后再开模。',
        pinyin: 'Wàiké xiān zuò 3D dǎyìn dǎyàng, quèrèn jiégòu hòu zài kāimó.',
        ipa: '/wai̯˥˩ kʰɤ˧˥ ɕjɛn˥ tswo˥˩ san ti ta˧˥ in˥˩ ta˨˩ jɑŋ˥˩ | tɕʰɥɛ˥˩ ɻən˥˩ tɕjɛ˧˥ kou̯˥˩ xou̯˥˩ tsai̯˥˩ kʰai̯˥ mo˧˥/',
        it: 'Per la scocca facciamo prima un prototipo in stampa 3D; una volta validata la meccanica apriremo lo stampo.',
      },
    ],
  },
  {
    id: 'tech-kaimo',
    simplified: '开模',
    pinyin: 'kāimó',
    pinyinNumeric: 'kai1mo2',
    ipaStrict: '/kʰai̯˥ mo˧˥/',
    tonePattern: [1, 2],
    domain: 'tech',
    register: 'tech-hybrid',
    meaningIt: 'aprire lo stampo industriale (tooling / injection mold)',
    meaningEn: 'to open tooling / fabricate injection mold',
    breakdown: [
      {
        char: '开',
        pinyin: 'kāi',
        ipa: '/kʰai̯˥/',
        radical: '廾',
        radicalMeaningIt: 'mani giunte',
        strokeCount: 4,
        semanticNoteIt:
          'Avviare, intagliare, mettere in lavorazione.',
        phoneticComponent: null,
      },
      {
        char: '模',
        pinyin: 'mó',
        ipa: '/mo˧˥/',
        radical: '木',
        radicalMeaningIt: 'legno / albero',
        strokeCount: 14,
        semanticNoteIt:
          'Matrice/forma (木) + componente fonetica 莫 (mò): in 模具 (mújù, stampo d’acciaio) si legge formalmente mú, ma nel verbo di fabbrica 开模 a Shenzhen tutti dicono kāimó /kʰai̯˥ mo˧˥/ (o kāimú)!',
        phoneticComponent: '莫',
      },
    ],
    usageNoteIt:
      'Spartiacque finanziario di ogni progetto hardware tra Shenzhen e Dongguan: "公模" (gōngmó = stampo pubblico già esistente della fabbrica, zero costi tooling e MOQ basso) vs "私模 / 开新模" (sīmó = stampo esclusivo proprietario in acciaio, costo da 15.000 a 100.000+ RMB e 25–35 giorni prima del primo test di stampata "T1试模"!).',
    examples: [
      {
        zh: '这款产品是用公模还是需要重新开模？',
        pinyin: 'Zhè kuǎn chǎnpǐn shì yòng gōngmó háishi xūyào chóngxīn kāimó?',
        ipa: '/ʈʂɤ˥˩ kʰwan˨˩ ʈʂʰan˧˥ pʰin˨˩ ʂʅ˥˩ jʊŋ˥˩ kʊŋ˥ mo˧˥ xai̯˧˥ ʂʅ ɕy˥ jɑu̯˥˩ ʈʂʰʊŋ˧˥ ɕin˥ kʰai̯˥ mo˧˥/',
        it: 'Questo prodotto utilizza uno stampo pubblico esistente o richiede l’apertura di un nuovo stampo?',
      },
      {
        zh: '模具费三万块，开模周期二十五天。',
        pinyin: 'Mújùfèi sānwàn kuài, kāimó zhōuqī èrshíwǔ tiān.',
        ipa: '/mu˧˥ tɕy˥˩ fei̯˥˩ san˥ wan˥˩ kʰwai̯˥˩ | kʰai̯˥ mo˧˥ ʈʂou̯˥ tɕʰi˥ ɚ˥˩ ʂʅ˧˥ u˨˩ tʰjɛn˥/',
        it: 'Il costo dello stampo è di trentamila yuan, con un ciclo di realizzazione tooling di venticinque giorni.',
      },
    ],
  },
  {
    id: 'tech-liangchan',
    simplified: '量产',
    pinyin: 'liàngchǎn',
    pinyinNumeric: 'liang4chan3',
    ipaStrict: '/ljɑŋ˥˩ ʈʂʰan˨˩˦/',
    tonePattern: [4, 3],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'produzione di massa (MP)',
    meaningEn: 'mass production (MP)',
    breakdown: [
      {
        char: '量',
        pinyin: 'liàng',
        ipa: '/ljɑŋ˥˩/',
        radical: '里',
        radicalMeaningIt: 'villaggio / misura',
        strokeCount: 12,
        semanticNoteIt:
          'Abbreviazione di 批量 (pīliàng): volume su larga scala.',
        phoneticComponent: null,
      },
      {
        char: '产',
        pinyin: 'chǎn',
        ipa: '/ʈʂʰan˨˩˦/',
        radical: '立',
        radicalMeaningIt: 'stare in piedi',
        strokeCount: 6,
        semanticNoteIt:
          'Semplificazione di 產 (generare sopra un pendio): "produrre, fabbricare" (abbreviazione di 生产).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Tappa finale del ciclo industriale hardware a Shenzhen dopo EVT (verifica ingegneristica), DVT (verifica design) e PVT ("小批量试产" xiǎo pīliàng shìchǎn = pilot run di pre-serie da 100–300 pezzi per tarare la linea prima del 量产!).',
    examples: [
      {
        zh: '小批量试产没问题的话，下个月正式量产。',
        pinyin: 'Xiǎo pīliàng shìchǎn méi wèntí de huà, xià ge yuè zhèngshì liàngchǎn.',
        ipa: '/ɕjɑu̯˨˩ pʰi˥ ljɑŋ˥˩ ʂʅ˥˩ ʈʂʰan˨˩ mei̯˧˥ wən˥˩ tʰi˧˥ tə xwa˥˩ | ɕja˥˩ kə ɥɛ˥˩ ʈʂəŋ˥˩ ʂʅ˥˩ ljɑŋ˥˩ ʈʂʰan˨˩˦/',
        it: 'Se la pre-serie pilota non presenta problemi, il mese prossimo partiamo ufficialmente con la produzione di massa.',
      },
      {
        zh: '这颗传感器已经停产了，不建议用于新项目量产。',
        pinyin: 'Zhè kē chuángǎnqì yǐjīng tíngchǎn le, bú jiànyì yòng yú xīn xiàngmù liàngchǎn.',
        ipa: '/ʈʂɤ˥˩ kʰɤ˥ ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ i˨˩ tɕiŋ˥ tʰiŋ˧˥ ʈʂʰan˨˩ lə | pu˧˥ tɕjɛn˥˩ i˥˩ jʊŋ˥˩ y˧˥ ɕin˥ ɕjɑŋ˥˩ mu˥˩ ljɑŋ˥˩ ʈʂʰan˨˩˦/',
        it: 'Questo sensore è ormai fuori produzione (EOL): sconsigliamo di adottarlo per la produzione di massa di nuovi progetti.',
      },
    ],
  },
  {
    id: 'tech-peidan',
    simplified: '配单',
    pinyin: 'pèidān',
    pinyinNumeric: 'pei4dan1',
    ipaStrict: '/pʰei̯˥˩ tan˥/',
    tonePattern: [4, 1],
    domain: 'tech',
    register: 'tech-hybrid',
    meaningIt: 'kitting completo della distinta componenti (BOM kitting)',
    meaningEn: 'BOM kitting / one-stop component sourcing',
    breakdown: [
      {
        char: '配',
        pinyin: 'pèi',
        ipa: '/pʰei̯˥˩/',
        radical: '酉',
        radicalMeaningIt: 'anfora / fermentato',
        strokeCount: 10,
        semanticNoteIt:
          'Dosare e miscelare vini diversi (酉 + 己): "abbinare, assemblare un kit completo su misura".',
        phoneticComponent: null,
      },
      {
        char: '单',
        pinyin: 'dān',
        ipa: '/tan˥/',
        radical: '十',
        radicalMeaningIt: 'dieci',
        strokeCount: 8,
        semanticNoteIt:
          'Qui indica direttamente la "BOM表 / 物料清单" (Bill of Materials elettronica).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'GERGO PURO DI HUAQIANGBEI: sulle insegne dei banchi al 2° e 3° piano di Huaqiang Electronic World leggerai ovunque "一站式BOM配单" (yízhànshì BOM pèidān = one-stop BOM kitting). Tu mandi il foglio Excel con 80 righe di resistenze, condensatori, quarzi e IC, e il fornitore ti prepara l’intero kit etichettato pronto per la fabbrica SMT!',
    examples: [
      {
        zh: '我把BOM表发给你，帮我一站式配单报价。',
        pinyin: 'Wǒ bǎ BOM biǎo fā gěi nǐ, bāng wǒ yízhànshì pèidān bàojià.',
        ipa: '/wo˨˩ pa˨˩ pi ou̯ ɛm pjɑu̯˨˩ fa˥ kei̯˧˥ ni˨˩ | pɑŋ˥ wo˨˩ i˧˥ ʈʂan˥˩ ʂʅ˥˩ pʰei̯˥˩ tan˥ pɑu̯˥˩ tɕja˥˩/',
        it: 'Ti invio la distinta BOM: prepararmi un preventivo per il kitting completo one-stop.',
      },
      {
        zh: '配单里的电容和电阻都要国巨原厂的。',
        pinyin: 'Pèidān lǐ de diànróng hé diànzǔ dōu yào Guójù yuánchǎng de.',
        ipa: '/pʰei̯˥˩ tan˥ li˨˩ tə tjɛn˥˩ ɻʊŋ˧˥ xɤ˧˥ tjɛn˥˩ tsu˨˩ tou̯˥ jɑu̯˥˩ kwo˧˥ tɕy˥˩ ɥɛn˧˥ ʈʂʰɑŋ˨˩ tə/',
        it: 'Condensatori e resistenze nel kit BOM devono essere tutti originali Yageo.',
      },
    ],
  },
  {
    id: 'tech-tiepian',
    simplified: '贴片',
    pinyin: 'tiēpiàn',
    pinyinNumeric: 'tie1pian4',
    ipaStrict: '/tʰjɛ˥ pʰjɛn˥˩/',
    tonePattern: [1, 4],
    domain: 'tech',
    register: 'tech-hybrid',
    meaningIt: 'montaggio superficiale SMT / componente SMD',
    meaningEn: 'SMT surface mounting / SMD component',
    breakdown: [
      {
        char: '贴',
        pinyin: 'tiē',
        ipa: '/tʰjɛ˥/',
        radical: '贝',
        radicalMeaningIt: 'conchiglia / valore',
        strokeCount: 9,
        semanticNoteIt:
          'Radicale del valore/pegno (贝) + componente fonetica 占 (zhān): "applicare a contatto, incollare su una superficie".',
        phoneticComponent: '占',
      },
      {
        char: '片',
        pinyin: 'piàn',
        ipa: '/pʰjɛn˥˩/',
        radical: '片',
        radicalMeaningIt: 'tavoletta / lastra',
        strokeCount: 4,
        semanticNoteIt:
          'Componente piatto miniaturizzato senza reofori passanti (opposto a 插件 chājiàn = through-hole DIP).',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Nelle fabbriche PCBA di Shenzhen il costo di assemblaggio "SMT贴片加工" viene quotato "a punto di saldatura" ("按焊点算" àn hàndiǎn suàn, spesso pochi millesimi di yuan a pin, con una tariffa minima di setup linea "开机费" kāijīfèi da 300–800 RMB per i piccoli lotti!).',
    examples: [
      {
        zh: '这批主板在宝安的SMT贴片厂加工。',
        pinyin: 'Zhè pī zhǔbǎn zài Bǎo’ān de SMT tiēpiànchǎng jiāgōng.',
        ipa: '/ʈʂɤ˥˩ pʰi˥ ʈʂu˧˥ pan˨˩ tsai̯˥˩ pɑu̯˨˩ an˥ tə ɛs ɛm tʰi tʰjɛ˥ pʰjɛn˥˩ ʈʂʰɑŋ˨˩ tɕja˥ kʊŋ˥/',
        it: 'Questo lotto di schede madri viene assemblato nello stabilimento SMT di Bao’an.',
      },
      {
        zh: '贴片加工费是按点算还是按块算？',
        pinyin: 'Tiēpiàn jiāgōngfèi shì àn diǎn suàn háishi àn kuài suàn?',
        ipa: '/tʰjɛ˥ pʰjɛn˥˩ tɕja˥ kʊŋ˥ fei̯˥˩ ʂʅ˥˩ an˥˩ tjɛn˨˩ swan˥˩ xai̯˧˥ ʂʅ an˥˩ kʰwai̯˥˩ swan˥˩/',
        it: 'La lavorazione SMT viene tariffata a punto di saldatura o a scheda intera?',
      },
    ],
  },
  {
    id: 'tech-hanjie',
    simplified: '焊接',
    pinyin: 'hànjiē',
    pinyinNumeric: 'han4jie1',
    ipaStrict: '/xan˥˩ tɕjɛ˥/',
    tonePattern: [4, 1],
    domain: 'tech',
    register: 'standard',
    meaningIt: 'saldatura (elettronica a stagno o meccanica)',
    meaningEn: 'soldering / welding',
    breakdown: [
      {
        char: '焊',
        pinyin: 'hàn',
        ipa: '/xan˥˩/',
        radical: '火',
        radicalMeaningIt: 'fuoco',
        strokeCount: 11,
        semanticNoteIt:
          'Calore del fuoco (火) + componente fonetica 旱 (hàn): fondere metallo d’apporto per unire due conduttori.',
        phoneticComponent: '旱',
      },
      {
        char: '接',
        pinyin: 'jiē',
        ipa: '/tɕjɛ˥/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 11,
        semanticNoteIt:
          'Mano (扌) + 妾 (qiè): "congiungere, connettere stabilmente".',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'In italiano distinguiamo "saldatura a stagno" (soldering) e "saldatura autogena" (welding), mentre il cinese usa "焊接" per entrambe! Nei report di 质检 (QC) su PCBA i due difetti classici da conoscere sono "虚焊" (xūhàn = saldatura fredda/falso contatto) e "连锡" (liánxī = ponte/corto di stagno tra due pin)!',
    examples: [
      {
        zh: '这几个不良品是因为芯片引脚虚焊。',
        pinyin: 'Zhè jǐ ge bùliángpǐn shì yīnwèi xīnpiàn yǐnjiǎo xūhàn.',
        ipa: '/ʈʂɤ˥˩ tɕi˨˩ kə pu˥˩ ljɑŋ˧˥ pʰin˨˩ ʂʅ˥˩ in˥ wei̯˥˩ ɕin˥ pʰjɛn˥˩ in˧˥ tɕjɑu̯˨˩ ɕy˥ xan˥˩/',
        it: 'Questi pezzi difettosi sono dovuti a saldature fredde sui pin del chip.',
      },
      {
        zh: '样机连接器可以先手工焊接测试。',
        pinyin: 'Yàngjī liánjiēqì kěyǐ xiān shǒugōng hànjiē cèshì.',
        ipa: '/jɑŋ˥˩ tɕi˥ ljɛn˧˥ tɕjɛ˥ tɕʰi˥˩ kʰɤ˧˥ i˨˩ ɕjɛn˥ ʂou̯˨˩ kʊŋ˥ xan˥˩ tɕjɛ˥ tsʰɤ˥˩ ʂʅ˥˩/',
        it: 'Sul prototipo il connettore si può prima saldare a mano per i test.',
      },
    ],
  },
  {
    id: 'tech-jiekou',
    simplified: '接口',
    pinyin: 'jiēkǒu',
    pinyinNumeric: 'jie1kou3',
    ipaStrict: '/tɕjɛ˥ kʰou̯˨˩˦/',
    tonePattern: [1, 3],
    domain: 'tech',
    register: 'tech-hybrid',
    meaningIt: 'porta / connettore hardware / interfaccia API',
    meaningEn: 'hardware port / connector interface / API',
    breakdown: [
      {
        char: '接',
        pinyin: 'jiē',
        ipa: '/tɕjɛ˥/',
        radical: '扌',
        radicalMeaningIt: 'mano',
        strokeCount: 11,
        semanticNoteIt:
          'Mano (扌) che mette in contatto due estremità: "connettere, interfacciare".',
        phoneticComponent: null,
      },
      {
        char: '口',
        pinyin: 'kǒu',
        ipa: '/kʰou̯˨˩˦/',
        radical: '口',
        radicalMeaningIt: 'bocca / parola',
        strokeCount: 3,
        semanticNoteIt:
          'Pittogramma della bocca aperta: per metafora tecnica indica qualsiasi apertura, porta I/O o presa.',
        phoneticComponent: null,
      },
    ],
    usageNoteIt:
      'Termine ponte perfetto tra gli ingegneri hardware e firmware/software di Shenzhen Nanshan: indica sia la porta fisica sulla scheda ("充电接口" porta di ricarica, "I2C/UART接口" bus per il sensore) sia l’endpoint software ("调一下API接口" = testiamo l’interfaccia API)!',
    examples: [
      {
        zh: '主板上预留了一个传感器I2C接口。',
        pinyin: 'Zhǔbǎn shàng yùliúle yí ge chuángǎnqì I2C jiēkǒu.',
        ipa: '/ʈʂu˧˥ pan˨˩ ʂɑŋ˥˩ y˥˩ ljou̯˧˥ lə i˧˥ kə ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ ai̯ tʰu sɿ tɕjɛ˥ kʰou̯˨˩˦/',
        it: 'Sulla scheda madre è stata predisposta un’interfaccia I2C per il sensore.',
      },
      {
        zh: '欧盟市场的产品必须统一用Type-C充电接口。',
        pinyin: 'Ōuméng shìchǎng de chǎnpǐn bìxū tǒngyī yòng Type-C chōngdiàn jiēkǒu.',
        ipa: '/ou̯˥ məŋ˧˥ ʂʅ˥˩ ʈʂʰɑŋ˨˩ tə ʈʂʰan˧˥ pʰin˨˩ pi˥˩ ɕy˥ tʰʊŋ˨˩ i˥ jʊŋ˥˩ tʰai̯pʰ sɿ ʈʂʰʊŋ˥ tjɛn˥˩ tɕjɛ˥ kʰou̯˨˩˦/',
        it: 'I prodotti destinati al mercato UE devono adottare uniformemente la porta di ricarica Type-C.',
      },
    ],
  },
];

export const LEXICON = lexicon;
export default lexicon;
