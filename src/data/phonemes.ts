import type {
  FinalPhoneme,
  InitialPhoneme,
  Phoneme,
} from '../types/curriculum';

/**
 * Inventario completo delle 22 iniziali (21 consonanti + iniziale zero Ø)
 * del mandarino standard (Pǔtōnghuà) secondo l'analisi fonologica di Duanmu San (2007)
 * e la tradizione sinologica accademica.
 */
export const initialPhonemes: InitialPhoneme[] = [
  {
    id: 'ini-b',
    pinyin: 'b',
    ipaStrict: '/p/',
    category: 'initial',
    articulationPlace: 'bilabial',
    articulationManner: 'plosive',
    aspirated: false,
    tonguePositionIt:
      'Labbra unite che si aprono senza alcuno sbuffo d’aria e senza vibrazione delle corde vocali: è identica alla "p" italiana di "pane" (NON alla "b" sonora di "banca"). Lingua a riposo.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-p',
        distinctiveFeatureIt: 'assenza vs presenza di aspirazione (/p/ vs /pʰ/)',
        pair: [
          { hanzi: '饱', pinyin: 'bǎo', ipa: '/pɑu̯˨˩˦/', glossIt: 'sazio' },
          { hanzi: '跑', pinyin: 'pǎo', ipa: '/pʰɑu̯˨˩˦/', glossIt: 'correre' },
        ],
        noteIt:
          'Metti un foglio di carta davanti alle labbra: con "b" (/p/) il foglio resta fermo; con "p" (/pʰ/) deve piegarsi nettamente.',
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
    tonguePositionIt:
      'Occlusiva bilabiale sorda fortemente aspirata: chiudi le labbra come per la "p" italiana ma rilascia un deciso soffio d’aria prima della vocale.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-b',
        distinctiveFeatureIt: 'aspirata (/pʰ/) vs non aspirata (/p/)',
        pair: [
          { hanzi: '批', pinyin: 'pī', ipa: '/pʰi˥/', glossIt: 'lotto / partita' },
          { hanzi: '逼', pinyin: 'bī', ipa: '/pi˥/', glossIt: 'forzare' },
        ],
        noteIt:
          'In affari a Shenzhen confondere "pī" (lotto di merce) con "bī" cambia completamente il senso della frase.',
      },
    ],
  },
  {
    id: 'ini-m',
    pinyin: 'm',
    ipaStrict: '/m/',
    category: 'initial',
    articulationPlace: 'bilabial',
    articulationManner: 'nasal',
    aspirated: false,
    tonguePositionIt:
      'Labbra chiuse con velo palatino abbassato per far uscire l’aria dal naso: identica alla "m" italiana di "mano".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-b',
        distinctiveFeatureIt: 'nasale sonora (/m/) vs occlusiva orale sorda (/p/)',
        pair: [
          { hanzi: '买', pinyin: 'mǎi', ipa: '/mai̯˨˩˦/', glossIt: 'comprare' },
          { hanzi: '百', pinyin: 'bǎi', ipa: '/pai̯˨˩˦/', glossIt: 'cento' },
        ],
      },
    ],
  },
  {
    id: 'ini-f',
    pinyin: 'f',
    ipaStrict: '/f/',
    category: 'initial',
    articulationPlace: 'labiodental',
    articulationManner: 'fricative',
    aspirated: false,
    tonguePositionIt:
      'Incisivi superiori appoggiati leggermente sul labbro inferiore con flusso d’aria continuo: identica alla "f" italiana di "fuoco".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-h',
        distinctiveFeatureIt: 'labiodentale (/f/) vs velare (/x/)',
        pair: [
          { hanzi: '发', pinyin: 'fā', ipa: '/fa˥/', glossIt: 'spedire / inviare' },
          { hanzi: '花', pinyin: 'huā', ipa: '/xwa˥/', glossIt: 'spendere / fiore' },
        ],
        noteIt:
          'Nel Sud della Cina (influenza cantonese/hakka) alcuni parlanti confondono f- e hu-; mantieni la distinzione netta in mandarino standard.',
      },
    ],
  },
  {
    id: 'ini-d',
    pinyin: 'd',
    ipaStrict: '/t/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'plosive',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua contro gli alveoli superiori (appena dietro gli incisivi), sorda e SENZA aspirazione: suona come la "t" italiana di "tavolo", non come la "d" sonora italiana.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-t',
        distinctiveFeatureIt: 'non aspirata (/t/) vs aspirata (/tʰ/)',
        pair: [
          { hanzi: '单', pinyin: 'dān', ipa: '/tan˥/', glossIt: 'ordine / conto' },
          { hanzi: '摊', pinyin: 'tān', ipa: '/tʰan˥/', glossIt: 'bancarella' },
        ],
        noteIt:
          'Non far vibrare la gola: "d" in Pinyin è una "t" italiana secca e pulita.',
      },
    ],
  },
  {
    id: 'ini-t',
    pinyin: 't',
    ipaStrict: '/tʰ/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'plosive',
    aspirated: true,
    tonguePositionIt:
      'Punta della lingua contro gli alveoli superiori con rilascio esplosivo accompagnato da un forte soffio d’aria (/tʰ/), simile alla "t" inglese di "time".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-d',
        distinctiveFeatureIt: 'aspirata (/tʰ/) vs non aspirata (/t/)',
        pair: [
          { hanzi: '汤', pinyin: 'tāng', ipa: '/tʰɑŋ˥/', glossIt: 'zuppa / brodo' },
          { hanzi: '当', pinyin: 'dāng', ipa: '/tɑŋ˥/', glossIt: 'fungere da' },
        ],
      },
    ],
  },
  {
    id: 'ini-n',
    pinyin: 'n',
    ipaStrict: '/n/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'nasal',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua sugli alveoli superiori con passaggio d’aria nasale: identica alla "n" italiana di "nave".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-l',
        distinctiveFeatureIt: 'nasale (/n/) vs laterale (/l/)',
        pair: [
          { hanzi: '南', pinyin: 'nán', ipa: '/nan˧˥/', glossIt: 'sud (es. Nanshan)' },
          { hanzi: '蓝', pinyin: 'lán', ipa: '/lan˧˥/', glossIt: 'blu' },
        ],
        noteIt:
          'A Shenzhen molti migranti del Sichuan/Hunan/Hubei fondono n- e l- (es. "Nánshān" pronunciato "Lánshān"): abitua l’orecchio a entrambi in ascolto.',
      },
    ],
  },
  {
    id: 'ini-l',
    pinyin: 'l',
    ipaStrict: '/l/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'lateral-approximant',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua contro gli alveoli superiori mentre l’aria defluisce ai lati della lingua: identica alla "l" italiana di "luna".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-r',
        distinctiveFeatureIt: 'laterale alveolare (/l/) vs approssimante retroflessa (/ɻ/)',
        pair: [
          { hanzi: '辣', pinyin: 'là', ipa: '/la˥˩/', glossIt: 'piccante' },
          { hanzi: '热', pinyin: 'rè', ipa: '/ɻɤ˥˩/', glossIt: 'caldo / bollente' },
        ],
      },
    ],
  },
  {
    id: 'ini-g',
    pinyin: 'g',
    ipaStrict: '/k/',
    category: 'initial',
    articulationPlace: 'velar',
    articulationManner: 'plosive',
    aspirated: false,
    tonguePositionIt:
      'Dorso posteriore della lingua contro il velo palatino (palato molle), sorda e non aspirata: equivale alla "c" dura italiana di "cane", NON alla "g" sonora di "gatto".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-k',
        distinctiveFeatureIt: 'non aspirata (/k/) vs aspirata (/kʰ/)',
        pair: [
          { hanzi: '干', pinyin: 'gān', ipa: '/kan˥/', glossIt: 'secco / asciutto' },
          { hanzi: '看', pinyin: 'kàn', ipa: '/kʰan˥˩/', glossIt: 'guardare / controllare' },
        ],
      },
    ],
  },
  {
    id: 'ini-k',
    pinyin: 'k',
    ipaStrict: '/kʰ/',
    category: 'initial',
    articulationPlace: 'velar',
    articulationManner: 'plosive',
    aspirated: true,
    tonguePositionIt:
      'Dorso posteriore della lingua contro il palato molle con rilascio fortemente aspirato (/kʰ/): una "c" di "cane" seguita da un netto colpo d’aria.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-g',
        distinctiveFeatureIt: 'aspirata (/kʰ/) vs non aspirata (/k/)',
        pair: [
          { hanzi: '块', pinyin: 'kuài', ipa: '/kʰwai̯˥˩/', glossIt: 'yuan (colloq.) / pezzo' },
          { hanzi: '怪', pinyin: 'guài', ipa: '/kwai̯˥˩/', glossIt: 'strano' },
        ],
      },
    ],
  },
  {
    id: 'ini-h',
    pinyin: 'h',
    ipaStrict: '/x/',
    category: 'initial',
    articulationPlace: 'velar',
    articulationManner: 'fricative',
    aspirated: false,
    tonguePositionIt:
      'Dorso della lingua avvicinato al palato molle creando una frizione ruvida in fondo alla bocca (/x/), simile alla "j" spagnola morbida o al "ch" tedesco di "Bach" (più forte dell’h inglese).',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-k',
        distinctiveFeatureIt: 'fricativa velare (/x/) vs occlusiva aspirata (/kʰ/)',
        pair: [
          { hanzi: '货', pinyin: 'huò', ipa: '/xwo˥˩/', glossIt: 'merce / stock' },
          { hanzi: '扩', pinyin: 'kuò', ipa: '/kʰwo˥˩/', glossIt: 'espandere' },
        ],
      },
    ],
  },
  {
    id: 'ini-j',
    pinyin: 'j',
    ipaStrict: '/tɕ/',
    category: 'initial',
    articulationPlace: 'alveolo-palatal',
    articulationManner: 'affricate',
    aspirated: false,
    tonguePositionIt:
      'PUNTA DELLA LINGUA INCOLLATA DIETRO GLI INCISIVI INFERIORI, mentre la lamina/dorso anteriore sale a toccare il palato duro; labbra distese a sorriso, SENZA aspirazione. Più avanzata e sottile della "c" italiana di "ciao".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-q',
        distinctiveFeatureIt: 'non aspirata (/tɕ/) vs aspirata (/tɕʰ/)',
        pair: [
          { hanzi: '鸡', pinyin: 'jī', ipa: '/tɕi˥/', glossIt: 'pollo' },
          { hanzi: '七', pinyin: 'qī', ipa: '/tɕʰi˥/', glossIt: 'sette' },
        ],
        noteIt:
          'Trucco chiave per italofoni: ancorare la punta della lingua contro i denti INFERIORI impedisce di scivolare verso la retroflessa "zh".',
      },
      {
        contrastWithId: 'ini-zh',
        distinctiveFeatureIt: 'alveolo-palatale (/tɕ/, punta giù) vs retroflessa (/ʈʂ/, punta su)',
        pair: [
          { hanzi: '价', pinyin: 'jià', ipa: '/tɕja˥˩/', glossIt: 'prezzo' },
          { hanzi: '炸', pinyin: 'zhà', ipa: '/ʈʂa˥˩/', glossIt: 'friggere' },
        ],
      },
    ],
  },
  {
    id: 'ini-q',
    pinyin: 'q',
    ipaStrict: '/tɕʰ/',
    category: 'initial',
    articulationPlace: 'alveolo-palatal',
    articulationManner: 'affricate',
    aspirated: true,
    tonguePositionIt:
      'Stessa identica postura di "j" (punta della lingua ancorata dietro gli incisivi inferiori, dorso contro il palato duro, labbra distese), ma con un FORTE soffio d’aria all’apertura (/tɕʰ/).',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-j',
        distinctiveFeatureIt: 'aspirata (/tɕʰ/) vs non aspirata (/tɕ/)',
        pair: [
          { hanzi: '期', pinyin: 'qī', ipa: '/tɕʰi˥/', glossIt: 'scadenza / periodo' },
          { hanzi: '机', pinyin: 'jī', ipa: '/tɕi˥/', glossIt: 'macchina / dispositivo' },
        ],
      },
      {
        contrastWithId: 'ini-ch',
        distinctiveFeatureIt: 'alveolo-palatale (/tɕʰ/) vs retroflessa (/ʈʂʰ/)',
        pair: [
          { hanzi: '全', pinyin: 'quán', ipa: '/tɕʰɥɛn˧˥/', glossIt: 'completo / intero' },
          { hanzi: '船', pinyin: 'chuán', ipa: '/ʈʂʰwan˧˥/', glossIt: 'nave (shipping)' },
        ],
        noteIt:
          'Mai leggere "q" come la "qu" italiana di "quadro"! "q" è sempre palatale sibilante aspirata (/tɕʰ/).',
      },
    ],
  },
  {
    id: 'ini-x',
    pinyin: 'x',
    ipaStrict: '/ɕ/',
    category: 'initial',
    articulationPlace: 'alveolo-palatal',
    articulationManner: 'fricative',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua ancorata dietro gli incisivi inferiori e dorso sollevato vicino al palato duro per creare un fruscio acuto e "sorridente" (/ɕ/), molto più chiaro e anteriore rispetto a "sc" di "scena".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-sh',
        distinctiveFeatureIt: 'alveolo-palatale chiara (/ɕ/, punta giù) vs retroflessa scura (/ʂ/, punta su)',
        pair: [
          { hanzi: '芯', pinyin: 'xīn', ipa: '/ɕin˥/', glossIt: 'chip / nucleo' },
          { hanzi: '深', pinyin: 'shēn', ipa: '/ʂən˥/', glossIt: 'profondo (Shenzhen)' },
        ],
        noteIt:
          'Ascolta la "temperatura" del suono: "x" è brillante e acuta (sorriso), "sh" è grave e cupa (lingua arretrata).',
      },
    ],
  },
  {
    id: 'ini-zh',
    pinyin: 'zh',
    ipaStrict: '/ʈʂ/',
    category: 'initial',
    articulationPlace: 'retroflex',
    articulationManner: 'affricate',
    aspirated: false,
    tonguePositionIt:
      'Solleva e arretra la PUNTA della lingua verso la cresta post-alveolare (dietro la gengiva superiore, senza arricciarla all’eccesso), sorda e SENZA aspirazione (/ʈʂ/). Suono compatto e scuro.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-ch',
        distinctiveFeatureIt: 'non aspirata (/ʈʂ/) vs aspirata (/ʈʂʰ/)',
        pair: [
          { hanzi: '蒸', pinyin: 'zhēng', ipa: '/ʈʂəŋ˥/', glossIt: 'cuocere al vapore' },
          { hanzi: '称', pinyin: 'chēng', ipa: '/ʈʂʰəŋ˥/', glossIt: 'pesare' },
        ],
      },
      {
        contrastWithId: 'ini-z',
        distinctiveFeatureIt: 'retroflessa (/ʈʂ/, punta arretrata) vs dentale (/ts/, punta sui denti)',
        pair: [
          { hanzi: '主', pinyin: 'zhǔ', ipa: '/ʈʂu˨˩˦/', glossIt: 'principale (es. zhǔbǎn)' },
          { hanzi: '组', pinyin: 'zǔ', ipa: '/tsu˨˩˦/', glossIt: 'assemblare / gruppo' },
        ],
        noteIt:
          'A Shenzhen molti nativi cantonesi pronunciano "zh-" quasi come "z-": tu impara il contrasto standard, ma aspettati la neutralizzazione nei mercati.',
      },
    ],
  },
  {
    id: 'ini-ch',
    pinyin: 'ch',
    ipaStrict: '/ʈʂʰ/',
    category: 'initial',
    articulationPlace: 'retroflex',
    articulationManner: 'affricate',
    aspirated: true,
    tonguePositionIt:
      'Punta della lingua sollevata contro il post-alveolo come per "zh", ma rilasciata con una forte esplosione d’aria (/ʈʂʰ/).',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-zh',
        distinctiveFeatureIt: 'aspirata (/ʈʂʰ/) vs non aspirata (/ʈʂ/)',
        pair: [
          { hanzi: '炒', pinyin: 'chǎo', ipa: '/ʈʂʰɑu̯˨˩˦/', glossIt: 'saltare nel wok' },
          { hanzi: '找', pinyin: 'zhǎo', ipa: '/ʈʂɑu̯˨˩˦/', glossIt: 'cercare / dare il resto' },
        ],
      },
      {
        contrastWithId: 'ini-c',
        distinctiveFeatureIt: 'retroflessa (/ʈʂʰ/) vs dentale (/tsʰ/)',
        pair: [
          { hanzi: '池', pinyin: 'chí', ipa: '/ʈʂʰʅ˧˥/', glossIt: 'cella / batteria (diànchí)' },
          { hanzi: '词', pinyin: 'cí', ipa: '/tsʰɿ˧˥/', glossIt: 'parola' },
        ],
      },
    ],
  },
  {
    id: 'ini-sh',
    pinyin: 'sh',
    ipaStrict: '/ʂ/',
    category: 'initial',
    articulationPlace: 'retroflex',
    articulationManner: 'fricative',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua sollevata e arretrata vicino al post-alveolo senza toccarlo, lasciando passare un soffio grave e scuro (/ʂ/). Più arretrata e meno arrotondata dello "sc" italiano di "sciarpa".',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-s',
        distinctiveFeatureIt: 'retroflessa (/ʂ/) vs dentale (/s/)',
        pair: [
          { hanzi: '十', pinyin: 'shí', ipa: '/ʂʅ˧˥/', glossIt: 'dieci' },
          { hanzi: '四', pinyin: 'sì', ipa: '/sɿ˥˩/', glossIt: 'quattro' },
        ],
        noteIt:
          'Contrasto vitale per prezzi e quantità (10 vs 4, 14 vs 40): in "shí" la punta della lingua sale indietro, in "sì" resta contro i denti.',
      },
      {
        contrastWithId: 'ini-x',
        distinctiveFeatureIt: 'retroflessa (/ʂ/) vs alveolo-palatale (/ɕ/)',
        pair: [
          { hanzi: '少', pinyin: 'shǎo', ipa: '/ʂɑu̯˨˩˦/', glossIt: 'poco / meno' },
          { hanzi: '小', pinyin: 'xiǎo', ipa: '/ɕjɑu̯˨˩˦/', glossIt: 'piccolo' },
        ],
      },
    ],
  },
  {
    id: 'ini-r',
    pinyin: 'r',
    ipaStrict: '/ɻ/',
    category: 'initial',
    articulationPlace: 'retroflex',
    articulationManner: 'approximant',
    aspirated: false,
    tonguePositionIt:
      'Approssimante retroflessa sonora (/ɻ/, talvolta con leggera frizione [ʐ]): solleva la punta della lingua all’indietro come per "sh", senza mai farla vibrare! Simile alla "r" americana di "red", mai arrotata come in italiano.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-sh',
        distinctiveFeatureIt: 'approssimante sonora (/ɻ/) vs fricativa sorda (/ʂ/)',
        pair: [
          { hanzi: '肉', pinyin: 'ròu', ipa: '/ɻou̯˥˩/', glossIt: 'carne' },
          { hanzi: '瘦', pinyin: 'shòu', ipa: '/ʂou̯˥˩/', glossIt: 'magra (carne)' },
        ],
      },
    ],
  },
  {
    id: 'ini-z',
    pinyin: 'z',
    ipaStrict: '/ts/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'affricate',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua contro il retro degli incisivi superiori, sorda e SENZA aspirazione (/ts/), come la "z" sorda di "zio" o "pizza" (NON sonora come "zero").',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-c',
        distinctiveFeatureIt: 'non aspirata (/ts/) vs aspirata (/tsʰ/)',
        pair: [
          { hanzi: '早', pinyin: 'zǎo', ipa: '/tsɑu̯˨˩˦/', glossIt: 'presto / buongiorno' },
          { hanzi: '草', pinyin: 'cǎo', ipa: '/tsʰɑu̯˨˩˦/', glossIt: 'erba / bozza' },
        ],
      },
      {
        contrastWithId: 'ini-zh',
        distinctiveFeatureIt: 'dentale (/ts/) vs retroflessa (/ʈʂ/)',
        pair: [
          { hanzi: '资', pinyin: 'zī', ipa: '/tsɿ˥/', glossIt: 'capitale / fondi' },
          { hanzi: '知', pinyin: 'zhī', ipa: '/ʈʂʅ˥/', glossIt: 'sapere' },
        ],
      },
    ],
  },
  {
    id: 'ini-c',
    pinyin: 'c',
    ipaStrict: '/tsʰ/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'affricate',
    aspirated: true,
    tonguePositionIt:
      'Affricata dentale sorda FORTEMENTE aspirata (/tsʰ/): pronuncia la "z" sorda di "pizza" seguita immediatamente da un netto soffio d’aria. Mai leggerla come "c" di "casa" o "ciao"!',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-z',
        distinctiveFeatureIt: 'aspirata (/tsʰ/) vs non aspirata (/ts/)',
        pair: [
          { hanzi: '菜', pinyin: 'cài', ipa: '/tsʰai̯˥˩/', glossIt: 'piatto / verdura' },
          { hanzi: '在', pinyin: 'zài', ipa: '/tsai̯˥˩/', glossIt: 'trovarsi a / essere in' },
        ],
        noteIt:
          'Errore classico al ristorante: pronunciare "cài" senza aspirazione lo trasforma in "zài".',
      },
    ],
  },
  {
    id: 'ini-s',
    pinyin: 's',
    ipaStrict: '/s/',
    category: 'initial',
    articulationPlace: 'dental-alveolar',
    articulationManner: 'fricative',
    aspirated: false,
    tonguePositionIt:
      'Punta della lingua vicina agli incisivi superiori, sempre sorda (/s/) come la "s" di "sole" (mai sonora come la "s" di "rosa").',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-sh',
        distinctiveFeatureIt: 'dentale (/s/) vs retroflessa (/ʂ/)',
        pair: [
          { hanzi: '三', pinyin: 'sān', ipa: '/san˥/', glossIt: 'tre' },
          { hanzi: '山', pinyin: 'shān', ipa: '/ʂan˥/', glossIt: 'montagna' },
        ],
      },
    ],
  },
  {
    id: 'ini-zero',
    pinyin: 'Ø',
    ipaStrict: '/∅/',
    category: 'initial',
    articulationPlace: 'none',
    articulationManner: 'none',
    aspirated: false,
    tonguePositionIt:
      'Iniziale zero: la sillaba inizia direttamente con la vocale o la semivocale mediale (scritta y- /j/, w- /w/, yu- /ɥ/ in Pinyin), spesso preceduta da un leggero attacco glottidale [ʔ] davanti a /a, o, ɤ/.',
    minimalPairContrast: [
      {
        contrastWithId: 'ini-h',
        distinctiveFeatureIt: 'attacco vocalico (/∅/) vs fricativa velare (/x/)',
        pair: [
          { hanzi: '饿', pinyin: 'è', ipa: '/ɤ˥˩/', glossIt: 'affamato' },
          { hanzi: '喝', pinyin: 'hē', ipa: '/xɤ˥/', glossIt: 'bere' },
        ],
      },
    ],
  },
];

/**
 * Inventario completo delle finali (韵母 yùnmǔ) del mandarino standard,
 * con notazione IPA stretta secondo Duanmu San / sinologia accademica
 * (vocali apicali /ɿ/ e /ʅ/, dittonghi, trittonghi e code nasali -n/-ng).
 */
export const finalPhonemes: FinalPhoneme[] = [
  {
    id: 'fin-apical-dental',
    pinyin: '-i (z/c/s)',
    ipaStrict: '/ɿ/',
    category: 'final',
    articulationPlace: 'apical-dental',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale apicale dentale (/ɿ/, IPA stretta [ɹ̩]): NON è la "i" italiana! Mantieni la lingua esattamente nella posizione di z/c/s e fai semplicemente vibrare le corde vocali prolungando un ronzio sonoro.',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-apical-retroflex',
        distinctiveFeatureIt: 'apicale dentale (/ɿ/) vs apicale retroflessa (/ʅ/)',
        pair: [
          { hanzi: '四', pinyin: 'sì', ipa: '/sɿ˥˩/', glossIt: 'quattro' },
          { hanzi: '是', pinyin: 'shì', ipa: '/ʂʅ˥˩/', glossIt: 'essere' },
        ],
        noteIt:
          'Scritta "i" in Pinyin solo perché non può mai comparire una vera /i/ dopo z, c, s.',
      },
      {
        contrastWithId: 'fin-i',
        distinctiveFeatureIt: 'vocale apicale (/ɿ/) vs vocale anteriore alta (/i/)',
        pair: [
          { hanzi: '字', pinyin: 'zì', ipa: '/tsɿ˥˩/', glossIt: 'carattere' },
          { hanzi: '记', pinyin: 'jì', ipa: '/tɕi˥˩/', glossIt: 'annotare' },
        ],
      },
    ],
  },
  {
    id: 'fin-apical-retroflex',
    pinyin: '-i (zh/ch/sh/r)',
    ipaStrict: '/ʅ/',
    category: 'final',
    articulationPlace: 'apical-retroflex',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale apicale retroflessa (/ʅ/, IPA stretta [ɻ̩]): dopo zh/ch/sh/r NON abbassare la lingua per fare una "i", ma tienila sollevata nel punto retroflesso facendo vibrare la voce.',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-apical-dental',
        distinctiveFeatureIt: 'apicale retroflessa (/ʅ/) vs apicale dentale (/ɿ/)',
        pair: [
          { hanzi: '吃', pinyin: 'chī', ipa: '/ʈʂʰʅ˥/', glossIt: 'mangiare' },
          { hanzi: '次', pinyin: 'cì', ipa: '/tsʰɿ˥˩/', glossIt: 'volta' },
        ],
      },
    ],
  },
  {
    id: 'fin-er',
    pinyin: 'er',
    ipaStrict: '/ɚ/',
    category: 'final',
    articulationPlace: 'rhotic',
    articulationManner: 'rhotacized',
    medial: null,
    tonguePositionIt:
      'Vocale centrale rotacizzata (/ɚ/): inizia con una vocale centrale neutra [ə] mentre la punta della lingua si incurva simultaneamente all’indietro verso il palato, come in inglese americano "her".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-e',
        distinctiveFeatureIt: 'vocale rotacizzata (/ɚ/) vs posteriore non arrotondata (/ɤ/)',
        pair: [
          { hanzi: '二', pinyin: 'èr', ipa: '/ɚ˥˩/', glossIt: 'due' },
          { hanzi: '饿', pinyin: 'è', ipa: '/ɤ˥˩/', glossIt: 'affamato' },
        ],
      },
    ],
  },
  {
    id: 'fin-a',
    pinyin: 'a',
    ipaStrict: '/a/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale bassa centrale-aperta ([ä]): bocca ben aperta e lingua bassa al centro, molto simile alla "a" italiana di "casa".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-e',
        distinctiveFeatureIt: 'bassa centrale (/a/) vs medio-alta posteriore (/ɤ/)',
        pair: [
          { hanzi: '辣', pinyin: 'là', ipa: '/la˥˩/', glossIt: 'piccante' },
          { hanzi: '乐', pinyin: 'lè', ipa: '/lɤ˥˩/', glossIt: 'felice' },
        ],
      },
    ],
  },
  {
    id: 'fin-o',
    pinyin: 'o',
    ipaStrict: '/o/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Labbra arrotondate e dorso della lingua arretrato: dopo le bilabiali b/p/m/f sviluppa un lievissimo scivolamento iniziale labiale ([u̯o]), es. "mò" [mu̯o˥˩].',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ou',
        distinctiveFeatureIt: 'monottongo (/o/) vs dittongo (/ou̯/)',
        pair: [
          { hanzi: '破', pinyin: 'pò', ipa: '/pʰo˥˩/', glossIt: 'rotto / danneggiato' },
          { hanzi: '剖', pinyin: 'pōu', ipa: '/pʰou̯˥/', glossIt: 'sezionare' },
        ],
      },
    ],
  },
  {
    id: 'fin-e',
    pinyin: 'e',
    ipaStrict: '/ɤ/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'ATTENZIONE per italofoni: NON è la "e" di "bene"! Sposta la lingua indietro come per dire una "o" chiusa, ma distendi le labbra SENZA arrotondarle (/ɤ/, spesso con leggero attacco [ɰɤ]).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-o',
        distinctiveFeatureIt: 'non arrotondata (/ɤ/) vs arrotondata (/o/)',
        pair: [
          { hanzi: '喝', pinyin: 'hē', ipa: '/xɤ˥/', glossIt: 'bere' },
          { hanzi: '货', pinyin: 'huò', ipa: '/xwo˥˩/', glossIt: 'merce' },
        ],
        noteIt:
          'Prova davanti allo specchio: pronuncia "o" e tira indietro gli angoli della bocca senza muovere la lingua: otterrai /ɤ/.',
      },
    ],
  },
  {
    id: 'fin-eh',
    pinyin: 'ê',
    ipaStrict: '/ɛ/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale anteriore medio-aperta (/ɛ/), identica alla "è" aperta italiana di "caffè": da sola compare solo in interiezioni, ma costituisce il nucleo reale di "ie" (/jɛ/) e "üe" (/ɥɛ/).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-e',
        distinctiveFeatureIt: 'anteriore aperta (/ɛ/) vs posteriore non arrotondata (/ɤ/)',
        pair: [
          { hanzi: '欸', pinyin: 'ề', ipa: '/ɛ˥˩/', glossIt: 'ehi / ecco (interiezione)' },
          { hanzi: '饿', pinyin: 'è', ipa: '/ɤ˥˩/', glossIt: 'affamato' },
        ],
      },
    ],
  },
  {
    id: 'fin-i',
    pinyin: 'i',
    ipaStrict: '/i/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale anteriore alta non arrotondata (/i/): dorso anteriore vicino al palato duro e labbra distese, identica alla "i" italiana di "filo" (compare dopo b, p, m, d, t, n, l, j, q, x e Ø).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-v',
        distinctiveFeatureIt: 'labbra distese (/i/) vs labbra arrotondate (/y/)',
        pair: [
          { hanzi: '利', pinyin: 'lì', ipa: '/li˥˩/', glossIt: 'profitto / margine' },
          { hanzi: '绿', pinyin: 'lǜ', ipa: '/ly˥˩/', glossIt: 'verde' },
        ],
      },
    ],
  },
  {
    id: 'fin-u',
    pinyin: 'u',
    ipaStrict: '/u/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale posteriore alta ben arrotondata (/u/): labbra protuse e dorso della lingua sollevato indietro, come la "u" italiana di "uva".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-v',
        distinctiveFeatureIt: 'posteriore (/u/) vs anteriore arrotondata (/y/)',
        pair: [
          { hanzi: '路', pinyin: 'lù', ipa: '/lu˥˩/', glossIt: 'strada / via' },
          { hanzi: '绿', pinyin: 'lǜ', ipa: '/ly˥˩/', glossIt: 'verde' },
        ],
      },
    ],
  },
  {
    id: 'fin-v',
    pinyin: 'ü',
    ipaStrict: '/y/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'monophthong',
    medial: null,
    tonguePositionIt:
      'Vocale anteriore alta arrotondata (/y/): tieni la lingua ferma sulla "i" italiana e arrotonda le labbra a boccuccia come per dire "u" (come la "u" francese di "lune" o lombarda). Nota: dopo j, q, x, y i due puntini si omettono nella scrittura Pinyin (ju, qu, xu, yu = /y/)!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-u',
        distinctiveFeatureIt: 'anteriore arrotondata (/y/) vs posteriore arrotondata (/u/)',
        pair: [
          { hanzi: '女', pinyin: 'nǚ', ipa: '/ny˨˩˦/', glossIt: 'donna / femminile' },
          { hanzi: '努', pinyin: 'nǔ', ipa: '/nu˨˩˦/', glossIt: 'sforzarsi' },
        ],
        noteIt:
          'Ricorda la regola ortografica Pinyin: "qu" è SEMPRE /tɕʰy/, mai /kʰu/!',
      },
    ],
  },
  {
    id: 'fin-ai',
    pinyin: 'ai',
    ipaStrict: '/ai̯/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'diphthong',
    medial: null,
    tonguePositionIt:
      'Dittongo discendente /ai̯/: parte da una /a/ anteriore chiara e chiude rapidamente verso una [ɪ] rilassata, simile a "mai" in italiano.',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ei',
        distinctiveFeatureIt: 'nucleo basso (/ai̯/) vs nucleo medio (/ei̯/)',
        pair: [
          { hanzi: '买', pinyin: 'mǎi', ipa: '/mai̯˨˩˦/', glossIt: 'comprare' },
          { hanzi: '美', pinyin: 'měi', ipa: '/mei̯˨˩˦/', glossIt: 'bello / USA (Měiguó)' },
        ],
      },
    ],
  },
  {
    id: 'fin-ei',
    pinyin: 'ei',
    ipaStrict: '/ei̯/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'diphthong',
    medial: null,
    tonguePositionIt:
      'Dittongo discendente /ei̯/: parte da una "e" chiusa italiana (/e/) e scivola verso /i/, come nell’italiano "sei".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ai',
        distinctiveFeatureIt: 'nucleo medio (/ei̯/) vs nucleo basso (/ai̯/)',
        pair: [
          { hanzi: '倍', pinyin: 'bèi', ipa: '/pei̯˥˩/', glossIt: 'multiplo / doppio' },
          { hanzi: '败', pinyin: 'bài', ipa: '/pai̯˥˩/', glossIt: 'fallire' },
        ],
      },
    ],
  },
  {
    id: 'fin-ao',
    pinyin: 'ao',
    ipaStrict: '/ɑu̯/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'diphthong',
    medial: null,
    tonguePositionIt:
      'Dittongo posteriore /ɑu̯/: parte da una /ɑ/ profonda e posteriore e si chiude verso una [ʊ] arrotondata (suona più vicino all’italiano "au" di "auto" che a "ao").',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ou',
        distinctiveFeatureIt: 'nucleo aperto (/ɑu̯/) vs nucleo medio (/ou̯/)',
        pair: [
          { hanzi: '报', pinyin: 'bào', ipa: '/pɑu̯˥˩/', glossIt: 'quotare / riferire' },
          { hanzi: '够', pinyin: 'gòu', ipa: '/kou̯˥˩/', glossIt: 'abbastanza' },
        ],
      },
    ],
  },
  {
    id: 'fin-ou',
    pinyin: 'ou',
    ipaStrict: '/ou̯/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'diphthong',
    medial: null,
    tonguePositionIt:
      'Dittongo /ou̯/: inizia da una "o" chiusa e si restringe subito verso /u/, molto simile all’inglese "go".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-u',
        distinctiveFeatureIt: 'dittongo (/ou̯/) vs monottongo alto (/u/)',
        pair: [
          { hanzi: '口', pinyin: 'kǒu', ipa: '/kʰou̯˨˩˦/', glossIt: 'bocca / porta I/O' },
          { hanzi: '苦', pinyin: 'kǔ', ipa: '/kʰu˨˩˦/', glossIt: 'amaro' },
        ],
      },
    ],
  },
  {
    id: 'fin-ia',
    pinyin: 'ia',
    ipaStrict: '/ja/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'diphthong',
    medial: 'i',
    tonguePositionIt:
      'Semivocale palatale /j/ rapida seguita da /a/ aperta, come in italiano "piatto" (scritta "ya" senza iniziale consonantica).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ie',
        distinctiveFeatureIt: 'nucleo aperto (/ja/) vs nucleo medio-aperto (/jɛ/)',
        pair: [
          { hanzi: '价', pinyin: 'jià', ipa: '/tɕja˥˩/', glossIt: 'prezzo' },
          { hanzi: '借', pinyin: 'jiè', ipa: '/tɕjɛ˥˩/', glossIt: 'prendere in prestito' },
        ],
      },
    ],
  },
  {
    id: 'fin-ie',
    pinyin: 'ie',
    ipaStrict: '/jɛ/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'diphthong',
    medial: 'i',
    tonguePositionIt:
      'Mediale /j/ seguita da una "è" aperta (/ɛ/), come nell’italiano "ieri" o "piede" (scritta "ye" senza iniziale). NON usare la /ɤ/ posteriore!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ve',
        distinctiveFeatureIt: 'mediale non arrotondata (/jɛ/) vs mediale arrotondata (/ɥɛ/)',
        pair: [
          { hanzi: '姐', pinyin: 'jiě', ipa: '/tɕjɛ˨˩˦/', glossIt: 'sorella maggiore' },
          { hanzi: '绝', pinyin: 'jué', ipa: '/tɕɥɛ˧˥/', glossIt: 'assoluto' },
        ],
      },
    ],
  },
  {
    id: 'fin-iao',
    pinyin: 'iao',
    ipaStrict: '/jɑu̯/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'triphthong',
    medial: 'i',
    tonguePositionIt:
      'Trittongo /jɑu̯/: attacco rapido /j/, apertura piena su /ɑ/ posteriore e chiusura arrotondata verso /u̯/ (es. "jiāo" in "jiāohuòqī", tempi di consegna).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-iu',
        distinctiveFeatureIt: 'nucleo basso (/jɑu̯/) vs nucleo medio-chiuso (/jou̯/)',
        pair: [
          { hanzi: '交', pinyin: 'jiāo', ipa: '/tɕjɑu̯˥/', glossIt: 'consegnare' },
          { hanzi: '九', pinyin: 'jiǔ', ipa: '/tɕjou̯˨˩˦/', glossIt: 'nove' },
        ],
      },
    ],
  },
  {
    id: 'fin-iu',
    pinyin: 'iu',
    ipaStrict: '/jou̯/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'triphthong',
    medial: 'i',
    tonguePositionIt:
      'TRAPPOLA ORTOGRAFICA PINYIN: scritta "iu", ma fonologicamente è /jou̯/ (c’è una "o" nascosta in mezzo!). Nei toni 3° e 4° (es. liù, jiǔ) la [o] centrale si sente nettamente ("liòu", "jiǒu").',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-iao',
        distinctiveFeatureIt: 'nucleo medio (/jou̯/) vs nucleo aperto (/jɑu̯/)',
        pair: [
          { hanzi: '牛', pinyin: 'niú', ipa: '/njou̯˧˥/', glossIt: 'manzo (niúròu)' },
          { hanzi: '鸟', pinyin: 'niǎo', ipa: '/njɑu̯˨˩˦/', glossIt: 'uccello' },
        ],
        noteIt:
          'Non pronunciare "niú" come l’italiano "più": inserisci una piccola "o" chiusa -> [njou̯].',
      },
    ],
  },
  {
    id: 'fin-ua',
    pinyin: 'ua',
    ipaStrict: '/wa/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'diphthong',
    medial: 'u',
    tonguePositionIt:
      'Semivocale labiovelare /w/ seguita da /a/ aperta, come in italiano "guado" o "quattro" (scritta "wa" in posizione iniziale).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-uo',
        distinctiveFeatureIt: 'nucleo aperto (/wa/) vs nucleo arrotondato (/wo/)',
        pair: [
          { hanzi: '花', pinyin: 'huā', ipa: '/xwa˥/', glossIt: 'arachide (huāshēng) / fiore' },
          { hanzi: '货', pinyin: 'huò', ipa: '/xwo˥˩/', glossIt: 'merce' },
        ],
      },
    ],
  },
  {
    id: 'fin-uo',
    pinyin: 'uo',
    ipaStrict: '/wo/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'diphthong',
    medial: 'u',
    tonguePositionIt:
      'Semivocale arrotondata /w/ che si apre in una /o/ media arrotondata, come nell’italiano "uomo" (scritta "wo" senza consonante iniziale).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ua',
        distinctiveFeatureIt: 'nucleo medio posteriore (/wo/) vs nucleo basso (/wa/)',
        pair: [
          { hanzi: '锅', pinyin: 'guō', ipa: '/kwo˥/', glossIt: 'wok / pentola' },
          { hanzi: '瓜', pinyin: 'guā', ipa: '/kwa˥/', glossIt: 'melone / zucca' },
        ],
      },
    ],
  },
  {
    id: 'fin-uai',
    pinyin: 'uai',
    ipaStrict: '/wai̯/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'triphthong',
    medial: 'u',
    tonguePositionIt:
      'Trittongo /wai̯/: attacco arrotondato /w/, apertura su /a/ e chiusura rapida verso /i̯/, identico all’italiano "guai" (es. "kuài" 块, yuan).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ui',
        distinctiveFeatureIt: 'nucleo basso (/wai̯/) vs nucleo medio (/wei̯/)',
        pair: [
          { hanzi: '块', pinyin: 'kuài', ipa: '/kʰwai̯˥˩/', glossIt: 'yuan / pezzo' },
          { hanzi: '贵', pinyin: 'guì', ipa: '/kwei̯˥˩/', glossIt: 'costoso' },
        ],
      },
    ],
  },
  {
    id: 'fin-ui',
    pinyin: 'ui',
    ipaStrict: '/wei̯/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'triphthong',
    medial: 'u',
    tonguePositionIt:
      'TRAPPOLA ORTOGRAFICA PINYIN: scritta "ui", ma fonologicamente è /wei̯/ (c’è una "e" in mezzo!). Pronuncia "guì" (costoso) o "shuǐ" (acqua) facendo sentire [kwei̯] e [ʂwei̯], non "gui" / "sciuì".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-uai',
        distinctiveFeatureIt: 'nucleo medio (/wei̯/) vs nucleo aperto (/wai̯/)',
        pair: [
          { hanzi: '水', pinyin: 'shuǐ', ipa: '/ʂwei̯˨˩˦/', glossIt: 'acqua' },
          { hanzi: '帅', pinyin: 'shuài', ipa: '/ʂwai̯˥˩/', glossIt: 'affascinante' },
        ],
      },
    ],
  },
  {
    id: 'fin-ve',
    pinyin: 'üe',
    ipaStrict: '/ɥɛ/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'diphthong',
    medial: 'ü',
    tonguePositionIt:
      'Semivocale labiopalatale arrotondata /ɥ/ (come "ü" rapida) che si apre subito in una "è" aperta (/ɛ/). Ricorda: dopo j, q, x, y si scrive "ue" senza puntini (es. "yuè" 月 = /ɥɛ˥˩/).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ie',
        distinctiveFeatureIt: 'mediale arrotondata (/ɥɛ/) vs non arrotondata (/jɛ/)',
        pair: [
          { hanzi: '月', pinyin: 'yuè', ipa: '/ɥɛ˥˩/', glossIt: 'mese / luna' },
          { hanzi: '页', pinyin: 'yè', ipa: '/jɛ˥˩/', glossIt: 'pagina / foglio' },
        ],
      },
    ],
  },
  {
    id: 'fin-an',
    pinyin: 'an',
    ipaStrict: '/an/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-n',
    medial: null,
    tonguePositionIt:
      'Vocale /a/ anteriore-centrale chiusa dalla punta della lingua che tocca nettamente gli alveoli superiori (/n/), come nell’italiano "pane" (senza la vocale finale).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ang',
        distinctiveFeatureIt: 'coda alveolare anteriore (/an/) vs coda velare posteriore (/ɑŋ/)',
        pair: [
          { hanzi: '板', pinyin: 'bǎn', ipa: '/pan˨˩˦/', glossIt: 'scheda / piastra (zhǔbǎn)' },
          { hanzi: '帮', pinyin: 'bāng', ipa: '/pɑŋ˥/', glossIt: 'aiutare' },
        ],
        noteIt:
          'Ascolta anche la vocale: in "-an" la /a/ è chiara e anteriore; in "-ang" la /ɑ/ è profonda e arretrata.',
      },
    ],
  },
  {
    id: 'fin-en',
    pinyin: 'en',
    ipaStrict: '/ən/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'nasal-coda-n',
    medial: null,
    tonguePositionIt:
      'Vocale centrale neutra schwa (/ə/, bocca rilassata, né "e" né "o") chiusa dalla punta della lingua sugli alveoli (/n/), come nell’inglese "taken".',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-eng',
        distinctiveFeatureIt: 'coda alveolare (/ən/) vs coda velare (/əŋ/)',
        pair: [
          { hanzi: '深', pinyin: 'shēn', ipa: '/ʂən˥/', glossIt: 'profondo (Shēnzhèn)' },
          { hanzi: '生', pinyin: 'shēng', ipa: '/ʂəŋ˥/', glossIt: 'crudo / produrre' },
        ],
        noteIt:
          'A Shenzhen molti cantonesi fondono -en e -eng o -in e -ing: mantieni la punta sugli alveoli per -n e il dorso sul velo per -ng.',
      },
    ],
  },
  {
    id: 'fin-in',
    pinyin: 'in',
    ipaStrict: '/in/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-n',
    medial: null,
    tonguePositionIt:
      'Vocale /i/ tesa seguita direttamente dalla chiusura alveolare /n/ con la punta della lingua dietro gli incisivi superiori, come in "vino" troncato ("vin").',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ing',
        distinctiveFeatureIt: 'coda alveolare (/in/) vs coda velare (/iŋ/)',
        pair: [
          { hanzi: '品', pinyin: 'pǐn', ipa: '/pʰin˨˩˦/', glossIt: 'prodotto / articolo (yàngpǐn)' },
          { hanzi: '屏', pinyin: 'píng', ipa: '/pʰiŋ˧˥/', glossIt: 'schermo / display' },
        ],
      },
    ],
  },
  {
    id: 'fin-ian',
    pinyin: 'ian',
    ipaStrict: '/jɛn/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-n',
    medial: 'i',
    tonguePositionIt:
      'REGOLA D’ORO PER ITALOFONI: scritta "-ian", ma la "a" tra /j/ e /n/ si innalza in una "è" aperta (/jɛn/)! "diàn" (elettricità), "miàn" (spaghetti), "piàn" (chip) suonano come "dièn", "mièn", "pʰièn" (come "yen" giapponese).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-iang',
        distinctiveFeatureIt: 'anteriore innalzata (/jɛn/) vs posteriore aperta velare (/jɑŋ/)',
        pair: [
          { hanzi: '件', pinyin: 'jiàn', ipa: '/tɕjɛn˥˩/', glossIt: 'pezzo / collo (class.)' },
          { hanzi: '酱', pinyin: 'jiàng', ipa: '/tɕjɑŋ˥˩/', glossIt: 'salsa' },
        ],
        noteIt:
          'Se pronunci "miàn" con una "a" italiana piena, molti madrelingua capiranno "-iang" invece di "-ian"!',
      },
    ],
  },
  {
    id: 'fin-uan',
    pinyin: 'uan',
    ipaStrict: '/wan/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-n',
    medial: 'u',
    tonguePositionIt:
      'Mediale arrotondata /w/ + vocale /a/ chiara + chiusura alveolare /n/ (es. "chuán" in "chuángǎnqì", sensore). ATTENZIONE: dopo j, q, x, y la grafia "uan" rappresenta in realtà "üan" (/ɥɛn/)!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-uang',
        distinctiveFeatureIt: 'coda alveolare (/wan/) vs coda velare (/wɑŋ/)',
        pair: [
          { hanzi: '碗', pinyin: 'wǎn', ipa: '/wan˨˩˦/', glossIt: 'ciotola' },
          { hanzi: '网', pinyin: 'wǎng', ipa: '/wɑŋ˨˩˦/', glossIt: 'rete / network' },
        ],
      },
    ],
  },
  {
    id: 'fin-un',
    pinyin: 'un',
    ipaStrict: '/wən/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'nasal-coda-n',
    medial: 'u',
    tonguePositionIt:
      'TRAPPOLA ORTOGRAFICA PINYIN: scritta "-un" dopo consonante (es. "zūn", "kūn"), ma contiene una schwa centrale /wən/ (come la forma piena "wen"). Dopo j, q, x, y invece "un" vale "ün" (/yn/)!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-vn',
        distinctiveFeatureIt: 'labiovelare centrale (/wən/) vs anteriore arrotondata (/yn/)',
        pair: [
          { hanzi: '准', pinyin: 'zhǔn', ipa: '/ʈʂwən˨˩˦/', glossIt: 'preciso / standard' },
          { hanzi: '均', pinyin: 'jūn', ipa: '/tɕyn˥/', glossIt: 'medio / uniforme' },
        ],
      },
    ],
  },
  {
    id: 'fin-vn',
    pinyin: 'ün',
    ipaStrict: '/yn/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-n',
    medial: 'ü',
    tonguePositionIt:
      'Vocale anteriore arrotondata /y/ chiusa direttamente dalla punta della lingua sugli alveoli (/n/). Scritta "jun, qun, xun, yun" senza puntini dopo j, q, x, y.',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-in',
        distinctiveFeatureIt: 'arrotondata (/yn/) vs non arrotondata (/in/)',
        pair: [
          { hanzi: '云', pinyin: 'yún', ipa: '/yn˧˥/', glossIt: 'cloud / nuvola' },
          { hanzi: '银', pinyin: 'yín', ipa: '/in˧˥/', glossIt: 'argento / banca' },
        ],
      },
    ],
  },
  {
    id: 'fin-van',
    pinyin: 'üan',
    ipaStrict: '/ɥɛn/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-n',
    medial: 'ü',
    tonguePositionIt:
      'Mediale arrotondata /ɥ/ (come "ü") + vocale anteriore medio-aperta /ɛ/ ("è") + chiusura alveolare /n/! Scritta "juan, quan, xuan, yuan": "yuán" (元, RMB) si pronuncia /ɥɛn˧˥/ ("üèn"), NON "iuàn"!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-uan',
        distinctiveFeatureIt: 'labiopalatale (/ɥɛn/) vs labiovelare (/wan/)',
        pair: [
          { hanzi: '元', pinyin: 'yuán', ipa: '/ɥɛn˧˥/', glossIt: 'yuan (valuta RMB)' },
          { hanzi: '完', pinyin: 'wán', ipa: '/wan˧˥/', glossIt: 'finito / esaurito' },
        ],
      },
    ],
  },
  {
    id: 'fin-ang',
    pinyin: 'ang',
    ipaStrict: '/ɑŋ/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'nasal-coda-ng',
    medial: null,
    tonguePositionIt:
      'Vocale /ɑ/ ampia e arretrata (bocca aperta in verticale, lingua indietro) chiusa dal dorso posteriore della lingua contro il palato molle (/ŋ/, come "-ng" inglese di "song"), SENZA mai pronunciare una [g] esplosiva finale!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-an',
        distinctiveFeatureIt: 'posteriore velare (/ɑŋ/) vs anteriore alveolare (/an/)',
        pair: [
          { hanzi: '汤', pinyin: 'tāng', ipa: '/tʰɑŋ˥/', glossIt: 'zuppa' },
          { hanzi: '单', pinyin: 'dān', ipa: '/tan˥/', glossIt: 'ordine / fattura' },
        ],
      },
    ],
  },
  {
    id: 'fin-eng',
    pinyin: 'eng',
    ipaStrict: '/əŋ/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'nasal-coda-ng',
    medial: null,
    tonguePositionIt:
      'Vocale centrale-posteriore neutra (/ə/ ~ [ʌ]) seguita da risonanza nasale velare /ŋ/ con la punta della lingua rilassata in basso (es. "zhēng" 蒸, cuocere al vapore).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-en',
        distinctiveFeatureIt: 'nasale velare (/əŋ/) vs nasale alveolare (/ən/)',
        pair: [
          { hanzi: '蒸', pinyin: 'zhēng', ipa: '/ʈʂəŋ˥/', glossIt: 'cuocere al vapore' },
          { hanzi: '真', pinyin: 'zhēn', ipa: '/ʈʂən˥/', glossIt: 'autentico / originale' },
        ],
      },
    ],
  },
  {
    id: 'fin-ing',
    pinyin: 'ing',
    ipaStrict: '/iŋ/',
    category: 'final',
    articulationPlace: 'front',
    articulationManner: 'nasal-coda-ng',
    medial: null,
    tonguePositionIt:
      'Vocale /i/ seguita dalla nasale velare /ŋ/ (spesso con un lievissimo transito centrale [iə̯ŋ]), senza pronunciare una "g" dura alla fine.',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-in',
        distinctiveFeatureIt: 'nasale velare (/iŋ/) vs nasale alveolare (/in/)',
        pair: [
          { hanzi: '硬', pinyin: 'yìng', ipa: '/iŋ˥˩/', glossIt: 'duro / hardware (yìngjiàn)' },
          { hanzi: '印', pinyin: 'yìn', ipa: '/in˥˩/', glossIt: 'stampare (logo / serigrafia)' },
        ],
        noteIt:
          'Coppia minima pura a Shenzhen: 硬 yìng (/iŋ˥˩/, hardware) ha chiusura velare col dorso della lingua; 印 yìn (/in˥˩/, stampare il logo) chiude con la punta sugli alveoli.',
      },
    ],
  },
  {
    id: 'fin-ong',
    pinyin: 'ong',
    ipaStrict: '/ʊŋ/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'nasal-coda-ng',
    medial: null,
    tonguePositionIt:
      'Vocale posteriore alta-media arrotondata /ʊ/ (tra "o" chiusa e "u") seguita dalla nasale velare /ŋ/: è più chiusa della "o" italiana!',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-eng',
        distinctiveFeatureIt: 'posteriore arrotondata (/ʊŋ/) vs centrale non arrotondata (/əŋ/)',
        pair: [
          { hanzi: '工', pinyin: 'gōng', ipa: '/kʊŋ˥/', glossIt: 'lavoro / fabbrica (gōngchǎng)' },
          { hanzi: '更', pinyin: 'gèng', ipa: '/kəŋ˥˩/', glossIt: 'ancora di più' },
        ],
      },
    ],
  },
  {
    id: 'fin-iang',
    pinyin: 'iang',
    ipaStrict: '/jɑŋ/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'nasal-coda-ng',
    medial: 'i',
    tonguePositionIt:
      'Mediale palatale /j/ + /ɑ/ posteriore aperta + nasale velare /ŋ/ (es. "yàng" in "yàngpǐn" 样品, campione, e "liàng" 量, quantità).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ian',
        distinctiveFeatureIt: 'posteriore velare (/jɑŋ/) vs anteriore alveolare (/jɛn/)',
        pair: [
          { hanzi: '样', pinyin: 'yàng', ipa: '/jɑŋ˥˩/', glossIt: 'campione / modello' },
          { hanzi: '验', pinyin: 'yàn', ipa: '/jɛn˥˩/', glossIt: 'ispezionare / testare' },
        ],
      },
    ],
  },
  {
    id: 'fin-uang',
    pinyin: 'uang',
    ipaStrict: '/wɑŋ/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'nasal-coda-ng',
    medial: 'u',
    tonguePositionIt:
      'Mediale arrotondata /w/ + /ɑ/ ampia posteriore + nasale velare /ŋ/ (es. "Guǎng" di Guǎngdōng / Guǎngzhōu).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-uan',
        distinctiveFeatureIt: 'posteriore velare (/wɑŋ/) vs anteriore alveolare (/wan/)',
        pair: [
          { hanzi: '广', pinyin: 'guǎng', ipa: '/kwɑŋ˨˩˦/', glossIt: 'ampio (Guangdong)' },
          { hanzi: '管', pinyin: 'guǎn', ipa: '/kwan˨˩˦/', glossIt: 'gestire / tubo' },
        ],
      },
    ],
  },
  {
    id: 'fin-ueng',
    pinyin: 'ueng',
    ipaStrict: '/wəŋ/',
    category: 'final',
    articulationPlace: 'central',
    articulationManner: 'nasal-coda-ng',
    medial: 'u',
    tonguePositionIt:
      'Compare solo con iniziale zero (scritta "weng" in Pinyin): attacco labiovelare /w/ seguito da schwa centrale /ə/ e nasale velare /ŋ/ (dopo consonante si chiude invece in "-ong" /ʊŋ/).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ong',
        distinctiveFeatureIt: 'mediale labiovelare aperta (/wəŋ/) vs posteriore chiusa (/ʊŋ/)',
        pair: [
          { hanzi: '翁', pinyin: 'wēng', ipa: '/wəŋ˥/', glossIt: 'anziano / cognome Weng' },
          { hanzi: '工', pinyin: 'gōng', ipa: '/kʊŋ˥/', glossIt: 'lavoro / fabbrica' },
        ],
      },
    ],
  },
  {
    id: 'fin-iong',
    pinyin: 'iong',
    ipaStrict: '/jʊŋ/',
    category: 'final',
    articulationPlace: 'back',
    articulationManner: 'nasal-coda-ng',
    medial: 'i',
    tonguePositionIt:
      'Mediale palatale /j/ (spesso co-articolata con arrotondamento labiale [ɥ]) che confluisce nella vocale posteriore chiusa /ʊ/ e nella nasale velare /ŋ/ (es. "yòng" 用, usare).',
    minimalPairContrast: [
      {
        contrastWithId: 'fin-ong',
        distinctiveFeatureIt: 'con mediale palatale (/jʊŋ/) vs senza mediale (/ʊŋ/)',
        pair: [
          { hanzi: '用', pinyin: 'yòng', ipa: '/jʊŋ˥˩/', glossIt: 'usare / utilizzare' },
          { hanzi: '共', pinyin: 'gòng', ipa: '/kʊŋ˥˩/', glossIt: 'totale (yígòng)' },
        ],
      },
    ],
  },
];

/** Dataset unificato di tutte le iniziali e finali del mandarino standard. */
export const phonemes: Phoneme[] = [...initialPhonemes, ...finalPhonemes];

export const PHONEMES = phonemes;
export default phonemes;
