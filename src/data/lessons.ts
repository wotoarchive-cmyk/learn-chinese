import type {
  DifficultyLevel,
  Domain,
  DrillExercise,
  Register,
} from '../types/curriculum';

/** Battuta di un dialogo operativo contestualizzato a Shenzhen. */
export interface LessonDialogueTurn {
  speaker: string;
  roleIt: string;
  zh: string;
  pinyin: string;
  ipaStrict: string;
  it: string;
}

/**
 * Unità didattica progressiva che collega fonemi IPA, voci del lessico di Shenzhen,
 * note grammaticali/culturali, dialoghi operativi ed esercizi strutturati (`DrillExercise`).
 */
export interface LessonUnit {
  id: string;
  unitNumber: number;
  titleIt: string;
  subtitleIt: string;
  domain: Domain;
  difficulty: DifficultyLevel;
  registerFocus: Register;
  estimatedMinutes: number;
  objectivesIt: string[];
  grammarAndPhoneticsNoteIt: string;
  shenzhenFieldTipIt: string;
  /** Riferimenti validati a `Phoneme.id` in `src/data/phonemes.ts`. */
  phonemeIds: string[];
  /** Riferimenti validati a `LexicalItem.id` in `src/data/lexicon.ts`. */
  lexicalItemIds: string[];
  dialogue: {
    settingIt: string;
    turns: LessonDialogueTurn[];
  };
  drills: DrillExercise[];
}

export const lessons: LessonUnit[] = [
  /* ================================================================== */
  /* UNITÀ 1 — Livello Zero: Fonetica IPA, Sibilanti & Tone Sandhi      */
  /* ================================================================== */
  {
    id: 'unit-01-phonetics-sandhi',
    unitNumber: 1,
    titleIt: 'Suoni Critici IPA e Regole di Tone Sandhi',
    subtitleIt:
      'Dall’aspirazione (/p/ vs /pʰ/) alla triade sibilante (z/zh/j) e alle mutazioni tonali obbligatorie di 3°+3°, 不 e 一.',
    domain: 'core',
    difficulty: 1,
    registerFocus: 'standard',
    estimatedMinutes: 25,
    objectivesIt: [
      'Distinguere occlusive/affricate non aspirate sorde (b, d, g, z, zh, j) dalle corrispondenti aspirate (p, t, k, c, ch, q).',
      'Separare nettamente le vocali apicali /ɿ/ (dopo z/c/s) e /ʅ/ (dopo zh/ch/sh/r) dalla vera vocale palatale /i/ (dopo j/q/x).',
      'Applicare automaticamente il sandhi 3°+3° (kěyǐ -> /kʰɤ˧˥ i˨˩˦/) e le mutazioni di 不 (bù/bú) e 一 (yī/yí/yì).',
      'Formulare le prime frasi affermative, negative (不 vs 没) e interrogative con 吗.',
    ],
    grammarAndPhoneticsNoteIt:
      'In mandarino standard le lettere Pinyin "b, d, g" non rappresentano suoni sonori come in italiano, bensì occlusive sorde non aspirate (/p, t, k/). Il contrasto fonologico si gioca tutto sul soffio d’aria delle aspirate "p, t, k" (/pʰ, tʰ, kʰ/). Sul piano tonale, due terzi toni adiacenti non restano mai entrambi bassi: il primo sale a 2° tono (/˧˥/), mentre "不" diventa 2° tono (bú /pu˧˥/) esclusivamente davanti a un 4° tono (es. 不是 bú shì, 不要 bú yào).',
    shenzhenFieldTipIt:
      'A Shenzhen sentirai decine di accenti regionali: molti nativi del Guangdong attenuano le retroflesse (pronunciando "shì" vicino a "sì"), ma un Pǔtōnghuà con toni e aspirazioni curati è compreso senza difficoltà da fornitori, ingegneri e ristoratori.',
    phonemeIds: [
      'ini-b',
      'ini-p',
      'ini-j',
      'ini-q',
      'ini-x',
      'ini-zh',
      'ini-ch',
      'ini-sh',
      'ini-z',
      'ini-c',
      'ini-s',
      'fin-apical-dental',
      'fin-apical-retroflex',
      'fin-i',
    ],
    lexicalItemIds: [
      'core-yao',
      'core-you',
      'core-shi',
      'core-bu',
      'core-mei',
      'core-yi',
      'core-keyi',
      'core-ma',
    ],
    dialogue: {
      settingIt: 'Primo contatto rapido al banco informazioni di una fiera tech a Futian (Shenzhen Convention & Exhibition Center).',
      turns: [
        {
          speaker: 'Buyer italiano',
          roleIt: 'Visitatore',
          zh: '你好，请问有样品吗？',
          pinyin: 'Nǐ hǎo, qǐngwèn yǒu yàngpǐn ma?',
          ipaStrict: '/ni˧˥ xɑu̯˨˩ | tɕʰiŋ˨˩ wən˥˩ jou̯˨˩ jɑŋ˥˩ pʰin˨˩˦ ma/',
          it: 'Buongiorno, scusi, avete dei campioni?',
        },
        {
          speaker: 'Espositore',
          roleIt: 'Fornitore di Shenzhen',
          zh: '有的！你要看哪一个？',
          pinyin: 'Yǒu de! Nǐ yào kàn nǎ yí ge?',
          ipaStrict: '/jou̯˨˩˦ tə | ni˨˩ jɑu̯˥˩ kʰan˥˩ na˨˩ i˧˥ kə/',
          it: 'Certamente! Quale desidera vedere?',
        },
        {
          speaker: 'Buyer italiano',
          roleIt: 'Visitatore',
          zh: '我要看这个，可以吗？',
          pinyin: 'Wǒ yào kàn zhège, kěyǐ ma?',
          ipaStrict: '/wo˨˩ jɑu̯˥˩ kʰan˥˩ ʈʂɤ˥˩ kə | kʰɤ˧˥ i˨˩˦ ma/',
          it: 'Vorrei vedere questo, è possibile?',
        },
        {
          speaker: 'Espositore',
          roleIt: 'Fornitore di Shenzhen',
          zh: '可以，没问题！',
          pinyin: 'Kěyǐ, méi wèntí!',
          ipaStrict: '/kʰɤ˧˥ i˨˩˦ | mei̯˧˥ wən˥˩ tʰi˧˥/',
          it: 'Certo che si può, nessun problema!',
        },
      ],
    },
    drills: [
      {
        id: 'u1-drill-phoneme-sh-s-x',
        kind: 'phoneme-discrimination',
        domain: 'core',
        difficulty: 1,
        instructionsIt:
          'Ascolta la sillaba "shì" (是, essere) e identifica l’iniziale corretta tra retroflessa, dentale e alveolo-palatale.',
        explanationIt:
          '是 (shì /ʂʅ˥˩/) inizia con la fricativa retroflessa /ʂ/ (punta della lingua sollevata verso il post-alveolo), ben distinta dalla dentale /s/ (四 sì) e dalla palatale /ɕ/ (戏 xì).',
        tags: ['sibilanti', 'retroflessa', 'ipa'],
        stimulus: {
          ttsText: '是',
          pinyinNumeric: 'shi4',
          lexicalItemId: 'core-shi',
        },
        targetPhonemeId: 'ini-sh',
        distractorPhonemeIds: ['ini-s', 'ini-x'],
      },
      {
        id: 'u1-drill-tone-sandhi-keyi',
        kind: 'tone-discrimination',
        domain: 'core',
        difficulty: 1,
        instructionsIt:
          'Ascolta "可以" (kěyǐ) e seleziona i toni di superficie effettivamente pronunciati dopo l’applicazione del Tone Sandhi 3°+3°.',
        explanationIt:
          'I toni lessicali di 可以 sono [3, 3], ma per la regola obbligatoria del sandhi del terzo tono il primo 3° tono sale a 2° tono: in superficie si pronuncia [2, 3] (/kʰɤ˧˥ i˨˩˦/).',
        tags: ['sandhi', 'terzo-tono'],
        stimulus: {
          ttsText: '可以',
          pinyinNumeric: 'ke3yi3',
          lexicalItemId: 'core-keyi',
        },
        options: [
          [2, 3],
          [3, 3],
          [3, 4],
          [4, 3],
        ],
        correctIndex: 0,
        expectSurfaceTones: true,
      },
      {
        id: 'u1-drill-phoneme-p-b',
        kind: 'phoneme-discrimination',
        domain: 'core',
        difficulty: 1,
        instructionsIt:
          'Ascolta "批" (pī, lotto di merce) e individua la consonante iniziale corretta prestando attenzione all’aspirazione.',
        explanationIt:
          '批 (pī /pʰi˥/) inizia con l’occlusiva bilabiale fortemente aspirata /pʰ/ (Pinyin "p"), opposta alla non aspirata /p/ (Pinyin "b").',
        tags: ['aspirazione', 'bilabiali'],
        stimulus: {
          ttsText: '批',
          pinyinNumeric: 'pi1',
          lexicalItemId: 'core-pi',
        },
        targetPhonemeId: 'ini-p',
        distractorPhonemeIds: ['ini-b', 'ini-f'],
      },
      {
        id: 'u1-drill-pattern-yesno',
        kind: 'pattern-block',
        domain: 'core',
        difficulty: 1,
        instructionsIt:
          'Completa la domanda operativa di disponibilità selezionando il verbo di possesso/esistenza e l’oggetto richiesto.',
        explanationIt:
          'La disponibilità si chiede con 有 + [OGGETTO] + 吗？ (e si nega sempre con 没有, mai con 不有).',
        tags: ['sintassi', 'domande'],
        patternName: '请问 + [VERBO] + [OGGETTO] + 吗？',
        blocks: [
          { type: 'fixed', zh: '请问，', pinyin: 'Qǐngwèn,' },
          {
            type: 'slot',
            slotId: 'VERB',
            roleIt: 'verbo di disponibilità',
            acceptedLexicalItemIds: ['core-you'],
          },
          {
            type: 'slot',
            slotId: 'OBJ',
            roleIt: 'articolo cercato',
            acceptedLexicalItemIds: ['biz-yangpin', 'biz-xianhuo', 'food-mifan'],
          },
          { type: 'fixed', zh: '吗？', pinyin: 'ma?' },
        ],
        translationTemplateIt: 'Scusi, {VERB} {OBJ}?',
        referenceFillings: [
          { VERB: 'core-you', OBJ: 'biz-yangpin' },
          { VERB: 'core-you', OBJ: 'biz-xianhuo' },
        ],
      },
    ],
  },

  /* ================================================================== */
  /* UNITÀ 2 — Numeri, Classificatori Operativi e Prezzi                */
  /* ================================================================== */
  {
    id: 'unit-02-numbers-classifiers',
    unitNumber: 2,
    titleIt: 'Numeri, Classificatori e Domande di Quantità',
    subtitleIt:
      'Padroneggiare 两 vs 二, i classificatori 个/块/件/批 e le domande di prezzo e volume con 多少.',
    domain: 'core',
    difficulty: 1,
    registerFocus: 'shenzhen-colloquial',
    estimatedMinutes: 30,
    objectivesIt: [
      'Usare correttamente 两 (liǎng) davanti ai classificatori invece di 二 (èr).',
      'Scegliere il classificatore esatto tra 个 (generale), 块 (RMB parlato / schede / batterie), 件 (articoli / pezzi d’ordine) e 批 (lotti).',
      'Chiedere prezzi e quantità lasciando 多少 nella posizione sintattica della risposta.',
      'Riconoscere la struttura radicale di caratteri numerici e monetari come 钱 (钅+戋) e 吗 (口+马).',
    ],
    grammarAndPhoneticsNoteIt:
      'La sintassi quantitativa cinese segue rigorosamente l’ordine [NUMERO / DIMOSTRATIVO] + [CLASSIFICATORE] + [NOME]: es. 两块主板 (due schede madri), 这批货 (questo lotto di merce), 五百件 (500 pezzi). Con 多少 ("quanto/quanti") non avviene alcuna inversione interrogativa: "单价是多少？" ricalca l’ordine della risposta "单价是十块。".',
    shenzhenFieldTipIt:
      'Nei mercati di Shenzhen a voce "十元" si sente di rado: si dice "十块" (shí kuài) o "十块钱". Quando tratti cifre con 4 (四 sì) e 10 (十 shí), accompagna sempre la voce digitando il numero sulla calcolatrice del banco o su WeChat.',
    phonemeIds: ['ini-sh', 'ini-s', 'ini-k', 'ini-q', 'fin-uai', 'fin-ian'],
    lexicalItemIds: [
      'core-liang',
      'core-shi-num',
      'core-bai',
      'core-ge',
      'core-kuai',
      'core-jian',
      'core-pi',
      'core-duoshao',
      'core-qian',
    ],
    dialogue: {
      settingIt: 'Acquisto rapido di componenti e richiesta prezzo per lotto al mercato elettronico di Huaqiangbei.',
      turns: [
        {
          speaker: 'Cliente',
          roleIt: 'Ingegnere / Buyer',
          zh: '老板，这块电池多少钱？',
          pinyin: 'Lǎobǎn, zhè kuài diànchí duōshao qián?',
          ipaStrict: '/lɑu̯˧˥ pan˨˩ | ʈʂɤ˥˩ kʰwai̯˥˩ tjɛn˥˩ ʈʂʰʅ˧˥ two˥ ʂɑu̯ tɕʰjɛn˧˥/',
          it: 'Titolare, quanto costa questa batteria?',
        },
        {
          speaker: 'Titolare',
          roleIt: 'Venditore Huaqiangbei',
          zh: '拿两个样品的话，一个二十块。',
          pinyin: 'Ná liǎng ge yàngpǐn de huà, yí ge èrshí kuài.',
          ipaStrict: '/na˧˥ ljɑŋ˨˩ kə jɑŋ˥˩ pʰin˨˩ tə xwa˥˩ | i˧˥ kə ɚ˥˩ ʂʅ˧˥ kʰwai̯˥˩/',
          it: 'Se prende due campioni, vengono venti yuan l’uno.',
        },
        {
          speaker: 'Cliente',
          roleIt: 'Ingegnere / Buyer',
          zh: '如果我们要一批，两百件呢？',
          pinyin: 'Rúguǒ wǒmen yào yì pī, liǎngbǎi jiàn ne?',
          ipaStrict: '/ɻu˧˥ kwo˨˩ wo˨˩ mən jɑu̯˥˩ i˥˩ pʰi˥ | ljɑŋ˧˥ pai̯˨˩ tɕjɛn˥˩ nə/',
          it: 'E se ce ne occorre un lotto da duecento pezzi?',
        },
        {
          speaker: 'Titolare',
          roleIt: 'Venditore Huaqiangbei',
          zh: '两百件单价十四块，今天可以发货。',
          pinyin: 'Liǎngbǎi jiàn dānjià shísì kuài, jīntiān kěyǐ fāhuò.',
          ipaStrict: '/ljɑŋ˧˥ pai̯˨˩ tɕjɛn˥˩ tan˥ tɕja˥˩ ʂʅ˧˥ sɿ˥˩ kʰwai̯˥˩ | tɕin˥ tʰjɛn˥ kʰɤ˧˥ i˨˩ fa˥ xwo˥˩/',
          it: 'Per duecento pezzi il prezzo unitario è quattordici yuan, possiamo spedire oggi stesso.',
        },
      ],
    },
    drills: [
      {
        id: 'u2-drill-radical-qian',
        kind: 'radical-decomposition',
        domain: 'core',
        difficulty: 1,
        instructionsIt:
          'Scomponi il carattere 钱 (qián, denaro): individua sia il radicale semantico sia la componente fonetica.',
        explanationIt:
          '钱 unisce a sinistra il radicale del metallo 钅 (le antiche monete in bronzo) e a destra la componente fonetica 戋 (jiān).',
        tags: ['radicali', 'metallo', 'fono-semantico'],
        char: '钱',
        target: 'both',
        correctRadical: '钅',
        correctPhoneticComponent: '戋',
        distractorComponents: ['贝', '饣', '丁', '反'],
        lexicalItemId: 'core-qian',
      },
      {
        id: 'u2-drill-tone-duoshao',
        kind: 'tone-discrimination',
        domain: 'core',
        difficulty: 1,
        instructionsIt:
          'Ascolta "多少" (duōshao, quanto/quanti) e scegli il pattern tonale corretto tenendo conto del tono neutro finale.',
        explanationIt:
          'Singolarmente 少 è 3° tono (shǎo), ma nel composto interrogativo 多少 perde l’accento tonale diventando tono neutro 5: [1, 5] (duōshao).',
        tags: ['tono-neutro', 'domande'],
        stimulus: {
          ttsText: '多少',
          pinyinNumeric: 'duo1shao5',
          lexicalItemId: 'core-duoshao',
        },
        options: [
          [1, 5],
          [1, 3],
          [2, 4],
          [4, 5],
        ],
        correctIndex: 0,
        expectSurfaceTones: false,
      },
      {
        id: 'u2-drill-phoneme-kuai',
        kind: 'phoneme-discrimination',
        domain: 'core',
        difficulty: 2,
        instructionsIt:
          'Ascolta "块" (kuài, yuan/pezzo) e identifica la finale trittongata corretta.',
        explanationIt:
          '块 (kuài /kʰwai̯˥˩/) monta l’iniziale velare aspirata /kʰ/ sulla finale trittongata "uai" (/wai̯/), ben aperta sul nucleo /a/ rispetto a "ui" (/wei̯/).',
        tags: ['trittonghi', 'prezzi'],
        stimulus: {
          ttsText: '块',
          pinyinNumeric: 'kuai4',
          lexicalItemId: 'core-kuai',
        },
        targetPhonemeId: 'fin-uai',
        distractorPhonemeIds: ['fin-ui', 'fin-ua'],
      },
      {
        id: 'u2-drill-pattern-quantity',
        kind: 'pattern-block',
        domain: 'core',
        difficulty: 2,
        instructionsIt:
          'Costruisci una richiesta d’ordine grammaticalmente corretta combinando numero, classificatore e prodotto.',
        explanationIt:
          'In cinese il classificatore è obbligatorio tra numero (两 / 百) e sostantivo: 两 + 块 + 主板 oppure 一 + 批 + 电池.',
        tags: ['classificatori', 'ordini'],
        patternName: '我们要 + [NUMERO] + [CLASSIFICATORE] + [PRODOTTO]',
        blocks: [
          { type: 'fixed', zh: '我们要', pinyin: 'Wǒmen yào' },
          {
            type: 'slot',
            slotId: 'NUM',
            roleIt: 'numero',
            acceptedLexicalItemIds: ['core-yi', 'core-liang'],
          },
          {
            type: 'slot',
            slotId: 'CLF',
            roleIt: 'classificatore',
            acceptedLexicalItemIds: ['core-kuai', 'core-pi', 'core-ge'],
          },
          {
            type: 'slot',
            slotId: 'ITEM',
            roleIt: 'prodotto',
            acceptedLexicalItemIds: ['tech-zhuban', 'tech-dianchi', 'biz-yangpin'],
          },
        ],
        translationTemplateIt: 'Ci occorrono {NUM} ({CLF}) {ITEM}.',
        referenceFillings: [
          { NUM: 'core-liang', CLF: 'core-kuai', ITEM: 'tech-zhuban' },
          { NUM: 'core-yi', CLF: 'core-pi', ITEM: 'tech-dianchi' },
        ],
      },
    ],
  },

  /* ================================================================== */
  /* UNITÀ 3 — Cucina, Metodi di Cottura e Gestione Allergeni           */
  /* ================================================================== */
  {
    id: 'unit-03-food-allergens-cooking',
    unitNumber: 3,
    titleIt: 'Metodi di Cottura e Sicurezza Allergeni al Ristorante',
    subtitleIt:
      'Orientarsi nei menu tra 炒/蒸/煮/炸 e comunicare in modo inequivocabile allergie a 花生 (arachidi), 麸质 (glutine) e 辣.',
    domain: 'food',
    difficulty: 2,
    registerFocus: 'standard',
    estimatedMinutes: 35,
    objectivesIt: [
      'Riconoscere subito nei menu scritti i radicali del fuoco (火 / 灬) e del cibo (饣 / 麦) per intuire cotture e ingredienti.',
      'Distinguere foneticamente e gastronomicamente 炒 (chǎo, wok), 蒸 (zhēng, vapore), 煮 (zhǔ, bollitura) e 炸 (zhá, frittura).',
      'Usare la costruzione salvavita "我对 [ALLERGENE] 过敏" specificando anche olio di arachidi (花生油) e salsa di soia (酱油).',
    ],
    grammarAndPhoneticsNoteIt:
      'Osserva la potenza semantica dei radicali nei quattro metodi di cottura: 炒 (火 + fonetico 少) e 炸 (火 + fonetico 乍) portano il fuoco a sinistra per cotture ad alta temperatura con olio; 煮 (fonetico 者 + fuoco 灬 sotto) e 蒸 (erba 艹 + fonetico 丞 + fuoco 灬 sotto) mostrano la fiamma sotto la pentola per bollitura e vapore. Per le allergie usa sempre la preposizione 对 (duì, "verso"): 我对花生过敏.',
    shenzhenFieldTipIt:
      'A Shenzhen convivono cucine opposte: i locali cantonesi/Chaoshan usano pochissimo peperoncino ma moltissimo olio di arachidi (花生油) e salsa d’ostriche/soia (con glutine); i locali dello Hunan (湘菜), diffusissimi in tutta Shenzhen, mettono peperoncino fresco anche nelle verdure saltate se non chiedi "免辣" (miǎnlà).',
    phonemeIds: ['ini-ch', 'ini-zh', 'ini-l', 'ini-r', 'fin-eng', 'fin-ao'],
    lexicalItemIds: [
      'core-chi',
      'food-chao',
      'food-zheng',
      'food-zhu',
      'food-zha',
      'food-la',
      'food-huasheng',
      'food-fuzhi',
      'food-guomin',
      'food-niurou',
      'food-haixian',
      'food-mifan',
    ],
    dialogue: {
      settingIt: 'Cena di lavoro in un ristorante di pesce e cucina cantonese a Shekou (Nanshan, Shenzhen) con un ospite allergico.',
      turns: [
        {
          speaker: 'Ospite italiano',
          roleIt: 'Cliente',
          zh: '服务员，我对花生和麸质过敏。',
          pinyin: 'Fúwùyuán, wǒ duì huāshēng hé fūzhì guòmǐn.',
          ipaStrict: '/fu˧˥ u˥˩ ɥɛn˧˥ | wo˨˩ twei̯˥˩ xwa˥ ʂəŋ˥ xɤ˧˥ fu˥ ʈʂʅ˥˩ kwo˥˩ min˨˩˦/',
          it: 'Cameriere, sono allergico alle arachidi e al glutine.',
        },
        {
          speaker: 'Cameriere',
          roleIt: 'Staff sala',
          zh: '明白！我们炒菜用花生油，那给您做清蒸海鲜可以吗？',
          pinyin: 'Míngbai! Wǒmen chǎocài yòng huāshēngyóu, nà gěi nín zuò qīngzhēng hǎixiān kěyǐ ma?',
          ipaStrict: '/miŋ˧˥ pai̯ | wo˨˩ mən ʈʂʰɑu̯˨˩ tsʰai̯˥˩ jʊŋ˥˩ xwa˥ ʂəŋ˥ jou̯˧˥ | na˥˩ kei̯˧˥ nin˧˥ tswo˥˩ tɕʰiŋ˥ ʈʂəŋ˥ xai̯˨˩ ɕjɛn˥ kʰɤ˧˥ i˨˩ ma/',
          it: 'Capito! Per i piatti saltati al wok usiamo olio di arachidi: allora le prepariamo del pesce di mare al vapore al naturale, va bene?',
        },
        {
          speaker: 'Ospite italiano',
          roleIt: 'Cliente',
          zh: '太好了！蒸的时候不要放酱油，再来一碗白米饭。',
          pinyin: 'Tài hǎo le! Zhēng de shíhou bú yào fàng jiàngyóu, zài lái yì wǎn bái mǐfàn.',
          ipaStrict: '/tʰai̯˥˩ xɑu̯˨˩ lə | ʈʂəŋ˥ tə ʂʅ˧˥ xou̯ pu˧˥ jɑu̯˥˩ fɑŋ˥˩ tɕjɑŋ˥˩ jou̯˧˥ | tsai̯˥˩ lai̯˧˥ i˥˩ wan˨˩ pai̯˧˥ mi˨˩ fan˥˩/',
          it: 'Ottimo! Durante la cottura al vapore non aggiungete salsa di soia, e portatemi anche una ciotola di riso bianco.',
        },
        {
          speaker: 'Cameriere',
          roleIt: 'Staff sala',
          zh: '好的，牛肉汤也是纯清汤煮的，不辣。',
          pinyin: 'Hǎo de, niúròutāng yě shì chún qīngtāng zhǔ de, bú là.',
          ipaStrict: '/xɑu̯˨˩ tə | njou̯˧˥ ɻou̯˥˩ tʰɑŋ˥ jɛ˨˩ ʂʅ˥˩ ʈʂʰwən˧˥ tɕʰiŋ˥ tʰɑŋ˥ ʈʂu˨˩˦ tə | pu˧˥ la˥˩/',
          it: 'Perfetto, anche la zuppa di manzo è bollita in puro brodo chiaro e non è piccante.',
        },
      ],
    },
    drills: [
      {
        id: 'u3-drill-radical-chao',
        kind: 'radical-decomposition',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Analizza il carattere 炒 (chǎo, saltare nel wok): individua il radicale semantico e la componente fonetica.',
        explanationIt:
          '炒 è composto dal radicale del fuoco 火 a sinistra (cottura a fiamma viva) e dalla componente fonetica 少 (shǎo) a destra.',
        tags: ['cottura', 'fuoco', 'radicali'],
        char: '炒',
        target: 'both',
        correctRadical: '火',
        correctPhoneticComponent: '少',
        distractorComponents: ['氵', '饣', '乍', '反'],
        lexicalItemId: 'food-chao',
      },
      {
        id: 'u3-drill-radical-fan',
        kind: 'radical-decomposition',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Scomponi il carattere 饭 (fàn, riso cotto / pasto, in 米饭): seleziona radicale semantico e componente fonetica.',
        explanationIt:
          '饭 combina il radicale del cibo 饣 (forma laterale di 食) con la componente fonetica 反 (fǎn, presente anche in 板 bǎn).',
        tags: ['cibo', 'radicali'],
        char: '饭',
        target: 'both',
        correctRadical: '饣',
        correctPhoneticComponent: '反',
        distractorComponents: ['钅', '贝', '少', '夫'],
        lexicalItemId: 'food-mifan',
      },
      {
        id: 'u3-drill-phoneme-chao-zha',
        kind: 'phoneme-discrimination',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Ascolta "炒" (chǎo, saltare nel wok) e distingui l’iniziale retroflessa aspirata /ʈʂʰ/ da quella non aspirata /ʈʂ/ (炸 zhá).',
        explanationIt:
          '炒 (chǎo /ʈʂʰɑu̯˨˩˦/) ha una forte aspirazione dopo il rilascio retroflesso (/ʈʂʰ/), mentre 炸 (zhá /ʈʂa˧˥/) e 煮 (zhǔ /ʈʂu˨˩˦/) sono prive di aspirazione (/ʈʂ/).',
        tags: ['cottura', 'aspirazione', 'retroflesse'],
        stimulus: {
          ttsText: '炒',
          pinyinNumeric: 'chao3',
          lexicalItemId: 'food-chao',
        },
        targetPhonemeId: 'ini-ch',
        distractorPhonemeIds: ['ini-zh', 'ini-q'],
      },
      {
        id: 'u3-drill-pattern-allergy',
        kind: 'pattern-block',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Componi un avviso chiaro per la cucina dichiarando l’allergene specifico e la richiesta negativa.',
        explanationIt:
          'La struttura standard è 我对 + [ALLERGENE] + 过敏，不要 + [INGREDIENTE/AZIONE]. Nota il sandhi: 不要 si legge bú yào (/pu˧˥ jɑu̯˥˩/).',
        tags: ['allergeni', 'ristorante'],
        patternName: '我对 + [ALLERGENE] + 过敏，+ [NEGAZIONE] + 要 + [ELEMENTO]',
        blocks: [
          { type: 'fixed', zh: '我对', pinyin: 'Wǒ duì' },
          {
            type: 'slot',
            slotId: 'ALLERGEN',
            roleIt: 'allergene',
            acceptedLexicalItemIds: ['food-huasheng', 'food-fuzhi', 'food-haixian'],
          },
          {
            type: 'slot',
            slotId: 'REACTION',
            roleIt: 'condizione',
            acceptedLexicalItemIds: ['food-guomin'],
          },
          { type: 'fixed', zh: '，不要', pinyin: ', bú yào' },
          {
            type: 'slot',
            slotId: 'AVOID',
            roleIt: 'elemento/cottura da evitare',
            acceptedLexicalItemIds: ['food-huasheng', 'food-zha', 'food-la'],
          },
        ],
        translationTemplateIt: 'Sono {REACTION} a {ALLERGEN}, niente {AVOID}.',
        referenceFillings: [
          { ALLERGEN: 'food-huasheng', REACTION: 'food-guomin', AVOID: 'food-huasheng' },
          { ALLERGEN: 'food-fuzhi', REACTION: 'food-guomin', AVOID: 'food-zha' },
        ],
      },
    ],
  },

  /* ================================================================== */
  /* UNITÀ 4 — Ristorazione a Shenzhen e Lessico Cantonese              */
  /* ================================================================== */
  {
    id: 'unit-04-shenzhen-cantonese-dining',
    unitNumber: 4,
    titleIt: 'Cultura Gastronomica di Shenzhen e Gergo Cantonese',
    subtitleIt:
      'Gestire comande reali tra 饮茶 (dim sum), 凉茶, 走冰 (senza ghiaccio), 点菜 via QR, 打包 e 买单.',
    domain: 'food',
    difficulty: 2,
    registerFocus: 'shenzhen-colloquial',
    estimatedMinutes: 30,
    objectivesIt: [
      'Padroneggiare i prestiti cantonesi entrati nel mandarino quotidiano di Shenzhen: 饮茶, 买单, 打包, 凉茶 e il modificatore di comanda 走- (走冰).',
      'Gestire l’intero flusso al ristorante a Shenzhen: dall’ordine QR (点菜) al take-away (打包), fino al pagamento WeChat/Alipay e richiesta fapiao (买单 / 开票).',
    ],
    grammarAndPhoneticsNoteIt:
      'A Shenzhen il mandarino assorbe calchi lessicali diretti dal cantonese (粤语 Yuèyǔ): "买单" (cant. 埋单 maai4 daan1) sostituisce 结账; "打包" sostituisce 外带; "饮茶" conserva il verbo classico/cantonese 饮 ("bere") invece di 喝; e nelle comande veloci di sala "走" (cant. zau2) funge da operatore di esclusione ("走冰" = senza ghiaccio, "走辣" = senza piccante).',
    shenzhenFieldTipIt:
      'Durante un pranzo 饮茶 (dim sum) con partner commerciali a Futian o Luohu, versa sempre prima il tè agli ospiti più anziani o di grado superiore e poi a te stesso. Quando chiedi "买单", ricorda che dividere il conto alla romana ("AA制") non si usa nei pranzi d’affari con fornitori o clienti.',
    phonemeIds: ['ini-z', 'ini-c', 'ini-m', 'ini-d', 'fin-iang', 'fin-in'],
    lexicalItemIds: [
      'food-yincha',
      'food-liangcha',
      'food-zoubing',
      'food-diancai',
      'food-dabao',
      'food-maidan',
      'biz-kaipiao',
    ],
    dialogue: {
      settingIt: 'Pranzo veloce in un Chácāntīng (茶餐厅) cantonese nel distretto di Futian tra due visite aziendali.',
      turns: [
        {
          speaker: 'Cameriera',
          roleIt: 'Sala Chácāntīng',
          zh: '两位里面请！桌上扫码点菜。',
          pinyin: 'Liǎng wèi lǐmiàn qǐng! Zhuō shàng sǎomǎ diǎncài.',
          ipaStrict: '/ljɑŋ˨˩ wei̯˥˩ li˨˩ mjɛn˥˩ tɕʰiŋ˨˩˦ | ʈʂwo˥ ʂɑŋ˥˩ sɑu̯˨˩ ma˨˩ tjɛn˨˩ tsʰai̯˥˩/',
          it: 'Prego, accomodatevi in due! Scansionate il QR sul tavolo per ordinare.',
        },
        {
          speaker: 'Consulente',
          roleIt: 'Cliente',
          zh: '好的，我们要两杯凉茶，走冰。',
          pinyin: 'Hǎo de, wǒmen yào liǎng bēi liángchá, zǒubīng.',
          ipaStrict: '/xɑu̯˨˩ tə | wo˨˩ mən jɑu̯˥˩ ljɑŋ˨˩ pei̯˥ ljɑŋ˧˥ ʈʂʰa˧˥ | tsou̯˨˩ piŋ˥/',
          it: 'Perfetto, prendiamo due bicchieri di tisana d’erbe cantonese, senza ghiaccio.',
        },
        {
          speaker: 'Consulente',
          roleIt: 'Cliente (a fine pasto)',
          zh: '服务员，这份牛肉炒饭帮我打包，然后买单！',
          pinyin: 'Fúwùyuán, zhè fèn niúròu chǎofàn bāng wǒ dǎbāo, ránhòu mǎidān!',
          ipaStrict: '/fu˧˥ u˥˩ ɥɛn˧˥ | ʈʂɤ˥˩ fən˥˩ njou̯˧˥ ɻou̯˥˩ ʈʂʰɑu̯˨˩ fan˥˩ pɑŋ˥ wo˨˩ ta˨˩ pɑu̯˥ | ɻan˧˥ xou̯˥˩ mai̯˨˩ tan˥/',
          it: 'Cameriere, questa porzione di riso saltato col manzo me la impacchetti da portare via, e poi il conto!',
        },
        {
          speaker: 'Cameriera',
          roleIt: 'Sala Chácāntīng',
          zh: '一共九十块，微信付款就可以。需要开票吗？',
          pinyin: 'Yígòng jiǔshí kuài, Wēixìn fùkuǎn jiù kěyǐ. Xūyào kāipiào ma?',
          ipaStrict: '/i˧˥ kʊŋ˥˩ tɕjou̯˨˩ ʂʅ˧˥ kʰwai̯˥˩ | wei̯˥ ɕin˥˩ fu˥˩ kʰwan˨˩ tɕjou̯˥˩ kʰɤ˧˥ i˨˩˦ | ɕy˥ jɑu̯˥˩ kʰai̯˥ pʰjɑu̯˥˩ ma/',
          it: 'In totale sono novanta yuan, può pagare con WeChat. Serve la fattura fiscale (fapiao)?',
        },
      ],
    },
    drills: [
      {
        id: 'u4-drill-tone-maidan',
        kind: 'tone-discrimination',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Ascolta "买单" (mǎidān, pagare il conto) e individua la coppia di toni lessicali corretta.',
        explanationIt:
          '买 è 3° tono (mǎi, realizzato come mezzo terzo /mai̯˨˩/ davanti a 1° tono) e 单 è 1° tono alto piano (dān /tan˥/): pattern [3, 1].',
        tags: ['ristorante', 'shenzhen', 'toni'],
        stimulus: {
          ttsText: '买单',
          pinyinNumeric: 'mai3dan1',
          lexicalItemId: 'food-maidan',
        },
        options: [
          [3, 1],
          [4, 1],
          [3, 4],
          [2, 1],
        ],
        correctIndex: 0,
        expectSurfaceTones: false,
      },
      {
        id: 'u4-drill-phoneme-diancai',
        kind: 'phoneme-discrimination',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Ascolta la seconda sillaba di "点菜" (cài, piatto/verdura) e identifica la consonante iniziale corretta.',
        explanationIt:
          '菜 (cài /tsʰai̯˥˩/) inizia con l’affricata dentale aspirata "c" (/tsʰ/), come una "z" aspra di "pizza" seguita da un forte soffio d’aria.',
        tags: ['affricate', 'aspirazione'],
        stimulus: {
          ttsText: '菜',
          pinyinNumeric: 'cai4',
          lexicalItemId: 'food-diancai',
        },
        targetPhonemeId: 'ini-c',
        distractorPhonemeIds: ['ini-z', 'ini-ch'],
      },
      {
        id: 'u4-drill-radical-liang',
        kind: 'radical-decomposition',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Scomponi il carattere 凉 (liáng, fresco, in 凉茶): individua il radicale semantico del freddo e la componente fonetica.',
        explanationIt:
          '凉 ha a sinistra il radicale del ghiaccio/freddo 冫 (due tratti, distinto dai tre tratti dell’acqua 氵) e a destra la componente fonetica 京 (jīng).',
        tags: ['radicali', 'ghiaccio'],
        char: '凉',
        target: 'both',
        correctRadical: '冫',
        correctPhoneticComponent: '京',
        distractorComponents: ['氵', '火', '高', '今'],
        lexicalItemId: 'food-liangcha',
      },
      {
        id: 'u4-drill-pattern-checkout',
        kind: 'pattern-block',
        domain: 'food',
        difficulty: 2,
        instructionsIt:
          'Completa la frase di chiusura pasto in un ristorante di Shenzhen chiedendo conto e fattura fiscale.',
        explanationIt:
          'Sequenza naturale a fine cena d’affari: chiamare cortese (服务员) + azione sul conto (买单) + richiesta di fattura fiscale (可以开票吗？).',
        tags: ['conto', 'fapiao', 'dialogo'],
        patternName: '服务员，+ [AZIONE CONTO] + ！可以 + [AZIONE FISCALE] + 吗？',
        blocks: [
          { type: 'fixed', zh: '服务员，', pinyin: 'Fúwùyuán,' },
          {
            type: 'slot',
            slotId: 'BILL',
            roleIt: 'azione conto / asporto',
            acceptedLexicalItemIds: ['food-maidan', 'food-dabao'],
          },
          { type: 'fixed', zh: '！可以', pinyin: '! Kěyǐ' },
          {
            type: 'slot',
            slotId: 'INVOICE',
            roleIt: 'richiesta documento o pagamento',
            acceptedLexicalItemIds: ['biz-kaipiao', 'biz-fukuan'],
          },
          { type: 'fixed', zh: '吗？', pinyin: 'ma?' },
        ],
        translationTemplateIt: 'Cameriere, {BILL}! È possibile {INVOICE}?',
        referenceFillings: [
          { BILL: 'food-maidan', INVOICE: 'biz-kaipiao' },
          { BILL: 'food-dabao', INVOICE: 'biz-fukuan' },
        ],
      },
    ],
  },

  /* ================================================================== */
  /* UNITÀ 5 — Sourcing B2B, Preventivi, MOQ e Trattativa               */
  /* ================================================================== */
  {
    id: 'unit-05-sourcing-negotiation',
    unitNumber: 5,
    titleIt: 'Trattativa B2B: Preventivo, MOQ, Lead Time e Caparra',
    subtitleIt:
      'Negoziare con fabbriche e trading company di Shenzhen su 报价, 最低订货量, 样品, 交货期, 含税 e 定金.',
    domain: 'business',
    difficulty: 3,
    registerFocus: 'standard',
    estimatedMinutes: 40,
    objectivesIt: [
      'Richiedere e confrontare un preventivo completo (报价 / 单价) distinguendo chiaramente 含税 (IVA 13% inclusa) e 不含税.',
      'Negoziare 最低订货量 (MOQ), 折扣 (ricordando la logica invertita di 九折 = 10% di sconto) e 交货期 (lead time).',
      'Tutelarsi contrattualmente conoscendo la differenza tra 定金 (caparra confirmatoria), 现货 (stock reale) e 合同 col timbro 公章.',
    ],
    grammarAndPhoneticsNoteIt:
      'Molti termini chiave del commercio cinese contengono il radicale della conchiglia-moneta 贝 (货 merce, 质 qualità, 贴 applicare, 贵 caro, 费 costo) o della parola/accordo 讠 (订 ordinare). Nella trattativa usa la struttura condizionale "...的话" (de huà = "nel caso in cui..."): es. "不含税的话，单价能便宜多少？" ("Nel caso sia IVA esclusa, di quanto può scendere il prezzo unitario?").',
    shenzhenFieldTipIt:
      'Prima di versare il 30% di 定金 a un nuovo fornitore di Shenzhen, verifica la sua licenza commerciale (营业执照 yíngyè zhízhào), assicurati che il conto bancario beneficiario corrisponda esattamente alla ragione sociale nel 合同, e fai firmare un 封样 (golden sample) fisico. Per legge il 定金 ha effetto di caparra solo fino al 20% del valore del contratto.',
    phonemeIds: ['ini-j', 'ini-q', 'ini-x', 'ini-zh', 'fin-iao', 'fin-ui'],
    lexicalItemIds: [
      'biz-baojia',
      'biz-moq',
      'biz-yangpin',
      'biz-jiaohuoqi',
      'biz-zhekou',
      'biz-danjia',
      'biz-dingjin',
      'biz-fukuan',
      'biz-hanshui',
      'biz-xianhuo',
      'biz-fahuo',
      'biz-hetong',
      'biz-pianyi',
    ],
    dialogue: {
      settingIt: 'Riunione di negoziazione nella sala campioni di un produttore nel distretto industriale di Bao’an (Shenzhen).',
      turns: [
        {
          speaker: 'Buyer italiano',
          roleIt: 'Responsabile Acquisti',
          zh: '王经理，样品我们测试过了。请报五千件的含税单价。',
          pinyin: 'Wáng jīnglǐ, yàngpǐn wǒmen cèshì guo le. Qǐng bào wǔqiān jiàn de hánshuì dānjià.',
          ipaStrict: '/wɑŋ˧˥ tɕiŋ˥ li˨˩ | jɑŋ˥˩ pʰin˨˩ wo˨˩ mən tsʰɤ˥˩ ʂʅ˥˩ kwo lə | tɕʰiŋ˨˩ pɑu̯˥˩ u˨˩ tɕʰjɛn˥ tɕjɛn˥˩ tə xan˧˥ ʂwei̯˥˩ tan˥ tɕja˥˩/',
          it: 'Direttore Wang, abbiamo testato i campioni. Ci quoti il prezzo unitario IVA inclusa per cinquemila pezzi.',
        },
        {
          speaker: 'Direttore Wang',
          roleIt: 'Sales Manager Fabbrica',
          zh: '含百分之十三专票的话，单价六十八块，最低订货量三千件。',
          pinyin: 'Hán bǎifēnzhī shísān zhuānpiào de huà, dānjià liùshíbā kuài, zuìdī dìnghuòliàng sānqiān jiàn.',
          ipaStrict: '/xan˧˥ pai̯˨˩ fən˥ ʈʂʅ˥ ʂʅ˧˥ san˥ ʈʂwan˥ pʰjɑu̯˥˩ tə xwa˥˩ | tan˥ tɕja˥˩ ljou̯˥˩ ʂʅ˧˥ pa˥ kʰwai̯˥˩ | tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩ san˥ tɕʰjɛn˥ tɕjɛn˥˩/',
          it: 'Inclusa fattura IVA speciale al 13%, il prezzo unitario è 68 yuan, con MOQ di tremila pezzi.',
        },
        {
          speaker: 'Buyer italiano',
          roleIt: 'Responsabile Acquisti',
          zh: '我们直接订五千件，能打九五折吗？交货期要多久？',
          pinyin: 'Wǒmen zhíjiē dìng wǔqiān jiàn, néng dǎ jiǔwǔzhé ma? Jiāohuòqī yào duōjiǔ?',
          ipaStrict: '/wo˨˩ mən ʈʂʅ˧˥ tɕjɛ˥ tiŋ˥˩ u˨˩ tɕʰjɛn˥ tɕjɛn˥˩ | nəŋ˧˥ ta˧˥ tɕjou̯˧˥ u˨˩ ʈʂɤ˧˥ ma | tɕjɑu̯˥ xwo˥˩ tɕʰi˥ jɑu̯˥˩ two˥ tɕjou̯˨˩˦/',
          it: 'Se ordiniamo direttamente cinquemila pezzi, potete farci il 5% di sconto? E qual è il tempo di consegna?',
        },
        {
          speaker: 'Direttore Wang',
          roleIt: 'Sales Manager Fabbrica',
          zh: '长期合作可以便宜一点，六十五块！签合同付百分之三十定金后，十五天发货。',
          pinyin: 'Chángqī hézuò kěyǐ piányi yìdiǎn, liùshíwǔ kuài! Qiān hétong fù bǎifēnzhī sānshí dìngjīn hòu, shíwǔ tiān fāhuò.',
          ipaStrict: '/ʈʂʰɑŋ˧˥ tɕʰi˥ xɤ˧˥ tswo˥˩ kʰɤ˧˥ i˨˩ pʰjɛn˧˥ i i˥˩ tjɛn˨˩ | ljou̯˥˩ ʂʅ˧˥ u˨˩ kʰwai̯˥˩ | tɕʰjɛn˥ xɤ˧˥ tʰʊŋ fu˥˩ pai̯˨˩ fən˥ ʈʂʅ˥ san˥ ʂʅ˧˥ tiŋ˥˩ tɕin˥ xou̯˥˩ | ʂʅ˧˥ u˨˩ tʰjɛn˥ fa˥ xwo˥˩/',
          it: 'Per una collaborazione duratura possiamo scendere un po’: 65 yuan! Firmato il contratto e versato il 30% di caparra, spediamo in quindici giorni.',
        },
      ],
    },
    drills: [
      {
        id: 'u5-drill-radical-huo',
        kind: 'radical-decomposition',
        domain: 'business',
        difficulty: 3,
        instructionsIt:
          'Scomponi il carattere 货 (huò, merce, presente in 交货期, 现货, 发货, 最低订货量): identifica radicale e componente fonetica.',
        explanationIt:
          '货 porta in basso il radicale della conchiglia-moneta 贝 (valore commerciale) e in alto la componente fonetica 化 (huà, scambio/trasformazione).',
        tags: ['commercio', 'radicali', 'valore'],
        char: '货',
        target: 'both',
        correctRadical: '贝',
        correctPhoneticComponent: '化',
        distractorComponents: ['钅', '讠', '丁', '介'],
        lexicalItemId: 'biz-xianhuo',
      },
      {
        id: 'u5-drill-tone-baojia',
        kind: 'tone-discrimination',
        domain: 'business',
        difficulty: 2,
        instructionsIt:
          'Ascolta "报价" (bàojià, preventivo) e identifica la sequenza tonale corretta.',
        explanationIt:
          'Sia 报 (bào /pɑu̯˥˩/) sia 价 (jià /tɕja˥˩/) sono due 4° toni discendenti netti e decisi: [4, 4].',
        tags: ['preventivo', 'quarto-tono'],
        stimulus: {
          ttsText: '报价',
          pinyinNumeric: 'bao4jia4',
          lexicalItemId: 'biz-baojia',
        },
        options: [
          [4, 4],
          [3, 4],
          [4, 1],
          [2, 4],
        ],
        correctIndex: 0,
        expectSurfaceTones: false,
      },
      {
        id: 'u5-drill-phoneme-jiaohuoqi',
        kind: 'phoneme-discrimination',
        domain: 'business',
        difficulty: 3,
        instructionsIt:
          'Ascolta l’ultima sillaba di "交货期" (qī, scadenza/periodo) e individua la consonante iniziale corretta.',
        explanationIt:
          '期 (qī /tɕʰi˥/) inizia con l’affricata alveolo-palatale aspirata /tɕʰ/ (punta della lingua ancorata dietro gli incisivi inferiori + forte soffio d’aria).',
        tags: ['palatali', 'lead-time'],
        stimulus: {
          ttsText: '期',
          pinyinNumeric: 'qi1',
          lexicalItemId: 'biz-jiaohuoqi',
        },
        targetPhonemeId: 'ini-q',
        distractorPhonemeIds: ['ini-j', 'ini-ch', 'ini-c'],
      },
      {
        id: 'u5-drill-pattern-quote',
        kind: 'pattern-block',
        domain: 'business',
        difficulty: 3,
        instructionsIt:
          'Costruisci una verifica commerciale precisa su preventivo o prezzo unitario usando la struttura "...是...的吗？".',
        explanationIt:
          'La costruzione enfatica "是 … 的吗？" permette di isolare e verificare una condizione contrattuale cruciale come l’inclusione dell’IVA (含税).',
        tags: ['fiscale', 'trattativa'],
        patternName: '这个 + [VOCE PREZZO] + 是 + [CONDIZIONE] + 的吗？',
        blocks: [
          { type: 'fixed', zh: '这个', pinyin: 'Zhège' },
          {
            type: 'slot',
            slotId: 'PRICE_TERM',
            roleIt: 'termine economico',
            acceptedLexicalItemIds: ['biz-baojia', 'biz-danjia'],
          },
          { type: 'fixed', zh: '是', pinyin: 'shì' },
          {
            type: 'slot',
            slotId: 'CONDITION',
            roleIt: 'condizione fiscale o stock',
            acceptedLexicalItemIds: ['biz-hanshui', 'biz-xianhuo'],
          },
          { type: 'fixed', zh: '的吗？', pinyin: 'de ma?' },
        ],
        translationTemplateIt: 'Questo {PRICE_TERM} è {CONDITION}?',
        referenceFillings: [
          { PRICE_TERM: 'biz-baojia', CONDITION: 'biz-hanshui' },
          { PRICE_TERM: 'biz-danjia', CONDITION: 'biz-hanshui' },
        ],
      },
    ],
  },

  /* ================================================================== */
  /* UNITÀ 6 — Hardware Tech, Huaqiangbei, PCBA/SMT e Controllo Qualità */
  /* ================================================================== */
  {
    id: 'unit-06-huaqiangbei-hardware-qc',
    unitNumber: 6,
    titleIt: 'Ecosistema Hardware di Shenzhen: Huaqiangbei, SMT e QC',
    subtitleIt:
      'Dal BOM kitting (配单) di 芯片 e 传感器 al 打样 di 主板, fino a 开模, 量产, 质检 e gestione degli 不良品.',
    domain: 'tech',
    difficulty: 4,
    registerFocus: 'tech-hybrid',
    estimatedMinutes: 45,
    objectivesIt: [
      'Comunicare con fornitori di Huaqiangbei e ingegneri di Nanshan/Bao’an usando il lessico preciso di componenti (主板, 芯片, 传感器, 电池/锂电, 接口).',
      'Seguire tutte le fasi di sviluppo prodotto a Shenzhen: 配单 (BOM kitting) -> 打样 (prototipazione PCB/CNC) -> 贴片 / 焊接 (assemblaggio SMT) -> 开模 (tooling) -> 量产 (mass production).',
      'Gestire l’ispezione 质检 (QC) contestando eventuali 不良品 (unità difettose NG) prima del saldo finale.',
    ],
    grammarAndPhoneticsNoteIt:
      'Nel registro `tech-hybrid` di Shenzhen le sigle inglesi tecniche (BOM, PCB, SMT, Type-C, I2C, NG) si incastrano direttamente nella sintassi cinese senza traduzione, spesso prima di una testa nominale cinese: "BOM配单", "SMT贴片", "Type-C接口". Sul piano fonetico attenzione al sandhi 3°+3° in 主板 (zhǔbǎn -> /ʈʂu˧˥ pan˨˩˦/) e al contrasto -in vs -ing / -an vs -ang in 芯片 (xīnpiàn), 样品 (yàngpǐn) e 量产 (liàngchǎn).',
    shenzhenFieldTipIt:
      'Quando fai fare "一站式配单" (BOM kitting) + "SMT贴片打样" per 20–50 schede prototipo a Shenzhen, chiedi sempre foto ad alta risoluzione della prima scheda uscita dal forno reflow ("首件确认" shǒujiàn quèrèn = First Article Inspection) prima che la linea monti tutte le restanti schede.',
    phonemeIds: [
      'ini-zh',
      'ini-ch',
      'ini-x',
      'fin-in',
      'fin-ian',
      'fin-uan',
      'fin-iang',
    ],
    lexicalItemIds: [
      'tech-zhuban',
      'tech-xinpian',
      'tech-chuanganqi',
      'tech-dianchi',
      'tech-lidian',
      'tech-zhijian',
      'tech-buliangpin',
      'tech-dayang',
      'tech-kaimo',
      'tech-liangchan',
      'tech-peidan',
      'tech-tiepian',
      'tech-hanjie',
      'tech-jiekou',
    ],
    dialogue: {
      settingIt: 'Revisione pre-produzione (PVT) con il responsabile ingegneria e qualità in uno stabilimento PCBA di Bao’an, Shenzhen.',
      turns: [
        {
          speaker: 'Hardware Lead',
          roleIt: 'Cliente italiano',
          zh: '陈工，这批主板打样已经完成贴片了吗？',
          pinyin: 'Chén gōng, zhè pī zhǔbǎn dǎyàng yǐjīng wánchéng tiēpiàn le ma?',
          ipaStrict: '/ʈʂʰən˧˥ kʊŋ˥ | ʈʂɤ˥˩ pʰi˥ ʈʂu˧˥ pan˨˩ ta˨˩ jɑŋ˥˩ i˨˩ tɕiŋ˥ wan˧˥ ʈʂʰəŋ˧˥ tʰjɛ˥ pʰjɛn˥˩ lə ma/',
          it: 'Ingegner Chen, questo lotto prototipale di schede madri ha già completato il montaggio SMT?',
        },
        {
          speaker: 'Ingegner Chen',
          roleIt: 'Responsabile Produzione PCBA',
          zh: '完成了！芯片和传感器配单都是原装现货，锂电和Type-C接口也测试了。',
          pinyin: 'Wánchéng le! Xīnpiàn hé chuángǎnqì pèidān dōu shì yuánzhuāng xiànhuò, lǐdiàn hé Type-C jiēkǒu yě cèshì le.',
          ipaStrict: '/wan˧˥ ʈʂʰəŋ˧˥ lə | ɕin˥ pʰjɛn˥˩ xɤ˧˥ ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ pʰei̯˥˩ tan˥ tou̯˥ ʂʅ˥˩ ɥɛn˧˥ ʈʂwɑŋ˥ ɕjɛn˥˩ xwo˥˩ | li˨˩ tjɛn˥˩ xɤ˧˥ tʰai̯pʰ sɿ tɕjɛ˥ kʰou̯˨˩ jɛ˨˩ tsʰɤ˥˩ ʂʅ˥˩ lə/',
          it: 'Completato! I chip e i sensori del kit BOM sono tutti originali da stock pronto, e abbiamo testato anche batteria al litio e porta Type-C.',
        },
        {
          speaker: 'Hardware Lead',
          roleIt: 'Cliente italiano',
          zh: '质检结果怎么样？有不良品吗？',
          pinyin: 'Zhìjiǎn jiéguǒ zěnmeyàng? Yǒu bùliángpǐn ma?',
          ipaStrict: '/ʈʂʅ˥˩ tɕjɛn˨˩ tɕjɛ˧˥ kwo˨˩ tsən˨˩ mə jɑŋ˥˩ | jou̯˨˩ pu˥˩ ljɑŋ˧˥ pʰin˨˩˦ ma/',
          it: 'Com’è andato il controllo qualità? Ci sono unità difettose?',
        },
        {
          speaker: 'Ingegner Chen',
          roleIt: 'Responsabile Produzione PCBA',
          zh: '五十块里有两块不良品，是引脚焊接问题。修好以后下周可以开模准备量产！',
          pinyin: 'Wǔshí kuài lǐ yǒu liǎng kuài bùliángpǐn, shì yǐnjiǎo hànjiē wèntí. Xiūhǎo yǐhòu xià zhōu kěyǐ kāimú zhǔnbèi liàngchǎn!',
          ipaStrict: '/u˨˩ ʂʅ˧˥ kʰwai̯˥˩ li˨˩ jou̯˧˥ ljɑŋ˨˩ kʰwai̯˥˩ pu˥˩ ljɑŋ˧˥ pʰin˨˩ | ʂʅ˥˩ in˧˥ tɕjɑu̯˨˩ xan˥˩ tɕjɛ˥ wən˥˩ tʰi˧˥ | ɕjou̯˥ xɑu̯˨˩ i˨˩ xou̯˥˩ ɕja˥˩ ʈʂou̯˥ kʰɤ˧˥ i˨˩ kʰai̯˥ mu˧˥ ʈʂwən˨˩ pei̯˥˩ ljɑŋ˥˩ ʈʂʰan˨˩˦/',
          it: 'Su cinquanta schede ci sono due pezzi non conformi dovuti alla saldatura dei pin. Una volta rilavorati, settimana prossima possiamo aprire lo stampo e preparare la produzione di massa!',
        },
      ],
    },
    drills: [
      {
        id: 'u6-drill-radical-li',
        kind: 'radical-decomposition',
        domain: 'tech',
        difficulty: 3,
        instructionsIt:
          'Scomponi il carattere 锂 (lǐ, litio, in 锂电): individua il radicale chimico-semantico e la componente fonetica.',
        explanationIt:
          'Nella nomenclatura chimica cinese tutti i metalli solidi a temperatura ambiente portano il radicale 钅 (metallo) unito a un carattere fonetico: 钅 + 里 (lǐ) = 锂 (litio).',
        tags: ['batterie', 'chimica', 'metallo'],
        char: '锂',
        target: 'both',
        correctRadical: '钅',
        correctPhoneticComponent: '里',
        distractorComponents: ['氵', '火', '也', '心'],
        lexicalItemId: 'tech-lidian',
      },
      {
        id: 'u6-drill-tone-zhuban',
        kind: 'tone-discrimination',
        domain: 'tech',
        difficulty: 3,
        instructionsIt:
          'Ascolta "主板" (zhǔbǎn, scheda madre) e indica i toni di superficie effettivamente pronunciati per effetto del Tone Sandhi.',
        explanationIt:
          '主 (3° tono) + 板 (3° tono) innesca il sandhi 3°+3° obbligatorio: in superficie la parola viene pronunciata [2, 3] (/ʈʂu˧˥ pan˨˩˦/).',
        tags: ['sandhi', 'hardware'],
        stimulus: {
          ttsText: '主板',
          pinyinNumeric: 'zhu3ban3',
          lexicalItemId: 'tech-zhuban',
        },
        options: [
          [2, 3],
          [3, 3],
          [1, 3],
          [4, 3],
        ],
        correctIndex: 0,
        expectSurfaceTones: true,
      },
      {
        id: 'u6-drill-phoneme-xinpian',
        kind: 'phoneme-discrimination',
        domain: 'tech',
        difficulty: 3,
        instructionsIt:
          'Ascolta la prima sillaba di "芯片" (xīn, nucleo/chip) e identifica la consonante iniziale corretta.',
        explanationIt:
          '芯 (xīn /ɕin˥/) inizia con la fricativa alveolo-palatale /ɕ/ (punta della lingua abbassata dietro i denti inferiori, suono acuto e chiaro), opposta alla retroflessa /ʂ/ di 深 (Shēnzhèn).',
        tags: ['chip', 'palatali'],
        stimulus: {
          ttsText: '芯',
          pinyinNumeric: 'xin1',
          lexicalItemId: 'tech-xinpian',
        },
        targetPhonemeId: 'ini-x',
        distractorPhonemeIds: ['ini-sh', 'ini-s', 'ini-q'],
      },
      {
        id: 'u6-drill-pattern-qc',
        kind: 'pattern-block',
        domain: 'tech',
        difficulty: 4,
        instructionsIt:
          'Componi un’istruzione operativa di fabbrica per avviare prototipazione o controllo qualità su un lotto di componenti hardware.',
        explanationIt:
          'La struttura "这批 + [COMPONENTE] + 需要先做 + [PROCESSO]" è lo schema quotidiano usato nelle linee di Bao’an e Longhua per definire la sequenza tecnica.',
        tags: ['fabbrica', 'pcba', 'qc'],
        patternName: '这批 + [COMPONENTE] + 需要先做 + [PROCESSO TECNICO]',
        blocks: [
          { type: 'fixed', zh: '这批', pinyin: 'Zhè pī' },
          {
            type: 'slot',
            slotId: 'COMPONENT',
            roleIt: 'componente hardware',
            acceptedLexicalItemIds: [
              'tech-zhuban',
              'tech-dianchi',
              'tech-chuanganqi',
              'tech-xinpian',
            ],
          },
          { type: 'fixed', zh: '需要先做', pinyin: 'xūyào xiān zuò' },
          {
            type: 'slot',
            slotId: 'PROCESS',
            roleIt: 'fase di lavorazione o verifica',
            acceptedLexicalItemIds: [
              'tech-zhijian',
              'tech-dayang',
              'tech-tiepian',
              'tech-hanjie',
            ],
          },
        ],
        translationTemplateIt:
          'Questo lotto di {COMPONENT} deve prima essere sottoposto a {PROCESS}.',
        referenceFillings: [
          { COMPONENT: 'tech-zhuban', PROCESS: 'tech-tiepian' },
          { COMPONENT: 'tech-dianchi', PROCESS: 'tech-zhijian' },
          { COMPONENT: 'tech-chuanganqi', PROCESS: 'tech-dayang' },
        ],
      },
    ],
  },
];

/** Collezione piatta di tutti gli esercizi strutturati delle unità didattiche. */
export const lessonDrills: DrillExercise[] = lessons.flatMap(
  (unit) => unit.drills,
);

export const LESSONS = lessons;
export const drills = lessonDrills;
export const DRILLS = lessonDrills;
export default lessons;
