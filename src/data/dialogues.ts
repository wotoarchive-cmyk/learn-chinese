import type {
  DialogueScenario,
  DialogueSector,
} from '../types/curriculum';

/**
 * Dataset strutturato di 12 mini-dialoghi operativi di Shenzhen (56 battute totali)
 * progettati per chi parte da zero e suddivisi nei tre settori chiave:
 * - `food`     (4 scenari): allergeni e varianti di cottura, verifica freschezza in vasca,
 *                           ristorazione cantonese (yam cha / chácāntīng), forniture B2B cucina.
 * - `business` (4 scenari): primo preventivo e IVA/fāpiào, trattativa MOQ e sconti,
 *                           richiesta campioni (yàngpǐn), lead time + caparra (dìngjīn) + contratto.
 * - `tech`     (4 scenari): specifiche IC/sensori e BOM kitting a Huaqiangbei, compatibilità
 *                           scheda/batteria/porta, prototipazione PCBA SMT e stampi, QC e difetti NG.
 *
 * Convenzioni IPA (`ipaStrict`):
 * - Notazione stretta sinologica (Duanmu San) coerente con `phonemes.ts` e `lexicon.ts`:
 *   vocali apicali `/ɿ/` e `/ʅ/`, retroflesse `/ʈʂ, ʈʂʰ, ʂ, ɻ/`, alveolo-palatali `/tɕ, tɕʰ, ɕ/`.
 * - Sandhi tonali obbligatori applicati in superficie: 3°+3° -> `/˧˥ ... ˨˩˦/`,
 *   mezzo terzo `/˨˩/` davanti a T1/T2/T4/T5, sandhi contestuali di `不` e `一`.
 */
export const dialogues: readonly DialogueScenario[] = [
  /* ================================================================== */
  /* SETTORE 1 — FOOD & RISTORAZIONE A SHENZHEN (4 scenari)             */
  /* ================================================================== */
  {
    id: 'dlg-food-01-allergens-cooking',
    domain: 'food',
    difficulty: 1,
    register: 'standard',
    titleIt: 'Ordinare evitando arachidi, glutine e piccante',
    locationIt: 'Futian (福田) — Ristorante misto cantonese e cucina dello Hunan',
    summaryIt:
      'Un cliente principiante segnala al momento dell’ordine due allergie critiche (arachidi e glutine), chiede una variante di cottura sicura al vapore invece del salto nel wok e specifica l’assenza totale di peperoncino.',
    localPracticeNoteIt:
      'A Shenzhen quasi tutti i tavoli usano il QR code WeChat per ordinare (扫码点菜), ma le note testuali vengono spesso ignorate nei picchi di lavoro: per allergie a 花生 (incluso l’olio di arachidi, standard nel Guangdong) e 麸质 (presente nella salsa di soia comune), occorre sempre confermare a voce con il personale di sala.',
    lexicalItemIds: [
      'food-diancai',
      'food-huasheng',
      'food-fuzhi',
      'food-guomin',
      'food-chao',
      'food-zheng',
      'food-haixian',
      'core-keyi',
      'core-ma',
      'core-yao',
      'core-bu',
      'food-la',
      'core-yi',
      'food-mifan',
      'core-chi',
    ],
    lines: [
      {
        id: 'dlg-food-01-l1',
        speaker: 'Marco',
        roleIt: 'Cliente italiano',
        simplified: '你好，现在可以点菜吗？我对花生和麸质过敏。',
        pinyin: 'Nǐ hǎo, xiànzài kěyǐ diǎncài ma? Wǒ duì huāshēng hé fūzhì guòmǐn.',
        ipaStrict:
          '/ni˧˥ xɑu̯˨˩ | ɕjɛn˥˩ tsai̯˥˩ kʰɤ˧˥ i˨˩ tjɛn˨˩ tsʰai̯˥˩ ma | wo˨˩ twei̯˥˩ xwa˥ ʂəŋ˥ xɤ˧˥ fu˥ ʈʂʅ˥˩ kwo˥˩ min˨˩˦/',
        translationIt:
          'Buongiorno, possiamo ordinare adesso? Sono allergico alle arachidi e al glutine.',
        contextNoteIt:
          'Aprire subito con "我对…过敏" prima ancora di nominare i piatti permette al cameriere di chiamare il caposala o verificare gli oli usati in cucina.',
        lexicalItemIds: [
          'core-keyi',
          'food-diancai',
          'core-ma',
          'food-huasheng',
          'food-fuzhi',
          'food-guomin',
        ],
      },
      {
        id: 'dlg-food-01-l2',
        speaker: '服务员 (Fúwùyuán)',
        roleIt: 'Cameriera di sala',
        simplified: '我们炒菜用花生油。给您做清蒸海鲜，可以吗？',
        pinyin: 'Wǒmen chǎocài yòng huāshēngyóu. Gěi nín zuò qīngzhēng hǎixiān, kěyǐ ma?',
        ipaStrict:
          '/wo˨˩ mən ʈʂʰɑu̯˨˩ tsʰai̯˥˩ jʊŋ˥˩ xwa˥ ʂəŋ˥ jou̯˧˥ | kei̯˧˥ nin˧˥ tswo˥˩ tɕʰiŋ˥ ʈʂəŋ˥ xai̯˨˩ ɕjɛn˥ | kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Per saltare i piatti nel wok usiamo olio di arachidi. Se le prepariamo pesce di mare al vapore al naturale, va bene?',
        contextNoteIt:
          'Nelle cucine cantonesi di Shenzhen il salto nel wok (炒) impiega quasi sempre 花生油 (olio di arachidi), mentre la cottura al vapore (清蒸) avviene in cestelli o piatti puliti.',
        lexicalItemIds: [
          'food-chao',
          'food-huasheng',
          'food-zheng',
          'food-haixian',
          'core-keyi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-food-01-l3',
        speaker: 'Marco',
        roleIt: 'Cliente italiano',
        simplified: '可以！蒸的时候不要放酱油，也不要辣。',
        pinyin: 'Kěyǐ! Zhēng de shíhou bú yào fàng jiàngyóu, yě bú yào là.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩˦ | ʈʂəŋ˥ tə ʂʅ˧˥ xou̯ pu˧˥ jɑu̯˥˩ fɑŋ˥˩ tɕjɑŋ˥˩ jou̯˧˥ | jɛ˨˩ pu˧˥ jɑu̯˥˩ la˥˩/',
        translationIt:
          'Va benissimo! Durante la cottura al vapore non mettete salsa di soia e niente piccante.',
        contextNoteIt:
          'Nel pesce al vapore alla cantonese la salsa di soia (酱油, fermentata col frumento e quindi con glutine) viene versata a fine cottura: chiederne l’esclusione prima è essenziale. Nota il doppio sandhi di 不 davanti a 4° tono: "bú yào".',
        lexicalItemIds: [
          'core-keyi',
          'food-zheng',
          'core-bu',
          'core-yao',
          'food-la',
        ],
      },
      {
        id: 'dlg-food-01-l4',
        speaker: '服务员 (Fúwùyuán)',
        roleIt: 'Cameriera di sala',
        simplified: '明白，只放一点盐。您要吃米饭吗？',
        pinyin: 'Míngbai, zhǐ fàng yìdiǎn yán. Nín yào chī mǐfàn ma?',
        ipaStrict:
          '/miŋ˧˥ pai̯ | ʈʂʅ˨˩ fɑŋ˥˩ i˥˩ tjɛn˨˩ jɛn˧˥ | nin˧˥ jɑu̯˥˩ ʈʂʰʅ˥ mi˨˩ fan˥˩ ma/',
        translationIt:
          'Capito, metteremo solo un pizzico di sale. Desidera mangiare del riso bianco?',
        contextNoteIt:
          'Il pronome di cortesia 您 (nín) è lo standard del personale di sala nei ristoranti curati di Futian e Nanshan.',
        lexicalItemIds: ['core-yi', 'core-yao', 'core-chi', 'food-mifan', 'core-ma'],
      },
      {
        id: 'dlg-food-01-l5',
        speaker: 'Marco',
        roleIt: 'Cliente italiano',
        simplified: '要一碗白米饭，谢谢。',
        pinyin: 'Yào yì wǎn bái mǐfàn, xièxie.',
        ipaStrict: '/jɑu̯˥˩ i˥˩ wan˨˩ pai̯˧˥ mi˨˩ fan˥˩ | ɕjɛ˥˩ ɕjɛ/',
        translationIt: 'Prendo una ciotola di riso bianco semplice, grazie.',
        contextNoteIt:
          'Specificare "白米饭" (riso bianco bollito senza condimenti) evita qualunque rischio di riso saltato (炒饭) con salsa di soia o contaminazioni nel wok.',
        lexicalItemIds: ['core-yao', 'core-yi', 'food-mifan'],
      },
    ],
  },

  {
    id: 'dlg-food-02-seafood-freshness',
    domain: 'food',
    difficulty: 2,
    register: 'standard',
    titleIt: 'Verificare freschezza in vasca e scegliere la cottura',
    locationIt: 'Shekou / Yantian (蛇口 / 盐田) — Ristorante con acquari di pesce vivo',
    summaryIt:
      'Davanti alle vasche del pescato del giorno a Shekou, l’ospite verifica che gamberi e pesce siano freschi di giornata, controlla il prezzo in yuan parlati e concorda cotture leggere (vapore e bollitura in brodo) invece della frittura.',
    localPracticeNoteIt:
      'Nei ristoranti di mare di Shekou e Yantian l’ordine avviene davanti agli acquari insieme all’addetto alla pesatura: chiedere sempre il prezzo prima che il pesce venga pescato e pesato evita sorprese sul conto finale.',
    lexicalItemIds: [
      'food-haixian',
      'core-shi',
      'core-ma',
      'core-duoshao',
      'core-qian',
      'core-yi',
      'core-bai',
      'core-shi-num',
      'core-kuai',
      'food-zha',
      'food-zheng',
      'core-bu',
      'core-yao',
      'food-diancai',
      'food-niurou',
      'food-zhu',
      'food-la',
      'core-keyi',
    ],
    lines: [
      {
        id: 'dlg-food-02-l1',
        speaker: 'Elena',
        roleIt: 'Ospite al ristorante',
        simplified: '请问，这些海鲜是今天新鲜到的吗？',
        pinyin: 'Qǐngwèn, zhèxiē hǎixiān shì jīntiān xīnxiān dào de ma?',
        ipaStrict:
          '/tɕʰiŋ˨˩ wən˥˩ | ʈʂɤ˥˩ ɕjɛ˥ xai̯˨˩ ɕjɛn˥ ʂʅ˥˩ tɕin˥ tʰjɛn˥ ɕin˥ ɕjɛn˥ tɑu̯˥˩ tə ma/',
        translationIt:
          'Scusi, questi frutti di mare sono arrivati freschi oggi?',
        contextNoteIt:
          'La struttura "是…的吗？" mette a fuoco l’origine e la freschezza giornaliera della fornitura, domanda molto apprezzata e naturale nel Guangdong.',
        lexicalItemIds: ['food-haixian', 'core-shi', 'core-ma'],
      },
      {
        id: 'dlg-food-02-l2',
        speaker: '海鲜师傅 (Hǎixiān shīfu)',
        roleIt: 'Addetto alle vasche del pescato',
        simplified: '是的，早上刚从盐田送来的。这条鱼多少钱一斤写在这里：一百二十块。',
        pinyin:
          'Shì de, zǎoshang gāng cóng Yántián sòng lái de. Zhè tiáo yú duōshao qián yì jīn xiě zài zhèlǐ: yìbǎi èrshí kuài.',
        ipaStrict:
          '/ʂʅ˥˩ tə | tsɑu̯˨˩ ʂɑŋ kɑŋ˥ tsʰʊŋ˧˥ jɛn˧˥ tʰjɛn˧˥ sʊŋ˥˩ lai̯˧˥ tə | ʈʂɤ˥˩ tʰjɑu̯˧˥ y˧˥ two˥ ʂɑu̯ tɕʰjɛn˧˥ i˥˩ tɕin˥ ɕjɛ˨˩ tsai̯˥˩ ʈʂɤ˥˩ li˨˩ | i˥˩ pai̯˨˩ ɚ˥˩ ʂʅ˧˥ kʰwai̯˥˩/',
        translationIt:
          'Sì, consegnati stamattina presto da Yantian. Quanto costa al mezzo chilo (jīn) questo pesce è scritto qui: centoventi yuan.',
        contextNoteIt:
          'In Cina il pesce fresco si quota al 斤 (jīn = 500 grammi), non al chilogrammo (公斤). L’appellativo 师傅 (shīfu, "maestro") è il modo più rispettoso per rivolgersi a cuochi, tecnici e autisti.',
        lexicalItemIds: [
          'core-shi',
          'core-duoshao',
          'core-qian',
          'core-yi',
          'core-bai',
          'core-shi-num',
          'core-kuai',
        ],
      },
      {
        id: 'dlg-food-02-l3',
        speaker: 'Elena',
        roleIt: 'Ospite al ristorante',
        simplified: '好，我们要这条。不要炸，做清蒸可以吗？',
        pinyin: 'Hǎo, wǒmen yào zhè tiáo. Bú yào zhá, zuò qīngzhēng kěyǐ ma?',
        ipaStrict:
          '/xɑu̯˨˩ | wo˨˩ mən jɑu̯˥˩ ʈʂɤ˥˩ tʰjɑu̯˧˥ | pu˧˥ jɑu̯˥˩ ʈʂa˧˥ | tswo˥˩ tɕʰiŋ˥ ʈʂəŋ˥ kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Bene, prendiamo questo. Non friggetelo: potete farlo al vapore?',
        contextNoteIt:
          'Contrasto diretto tra 炸 (frittura profonda) e 清蒸 (vapore leggero con zenzero e cipollotto), la cottura d’elezione cantonese per verificare la qualità reale del pesce.',
        lexicalItemIds: [
          'core-yao',
          'core-bu',
          'food-zha',
          'food-zheng',
          'core-keyi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-food-02-l4',
        speaker: '海鲜师傅 (Hǎixiān shīfu)',
        roleIt: 'Addetto alle vasche del pescato',
        simplified: '可以，清蒸最鲜！你们还要点别的菜吗？',
        pinyin: 'Kěyǐ, qīngzhēng zuì xiān! Nǐmen hái yào diǎn bié de cài ma?',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩ | tɕʰiŋ˥ ʈʂəŋ˥ tswei̯˥˩ ɕjɛn˥ | ni˨˩ mən xai̯˧˥ jɑu̯˥˩ tjɛn˨˩ pjɛ˧˥ tə tsʰai̯˥˩ ma/',
        translationIt:
          'Certo, al vapore rende al massimo il sapore fresco! Volete ordinare anche altri piatti?',
        contextNoteIt:
          'L’aggettivo 鲜 (xiān, da 海鲜) indica la dolcezza sapida naturale (umami) dell’ingrediente appena pescato.',
        lexicalItemIds: ['core-keyi', 'food-zheng', 'core-yao', 'food-diancai', 'core-ma'],
      },
      {
        id: 'dlg-food-02-l5',
        speaker: 'Elena',
        roleIt: 'Ospite al ristorante',
        simplified: '再来一份清汤煮牛肉，不要辣。',
        pinyin: 'Zài lái yí fèn qīngtāng zhǔ niúròu, bú yào là.',
        ipaStrict:
          '/tsai̯˥˩ lai̯˧˥ i˧˥ fən˥˩ tɕʰiŋ˥ tʰɑŋ˥ ʈʂu˨˩ njou̯˧˥ ɻou̯˥˩ | pu˧˥ jɑu̯˥˩ la˥˩/',
        translationIt:
          'Aggiungiamo anche una porzione di manzo bollito in brodo chiaro, senza piccante.',
        contextNoteIt:
          'In apertura di comanda "再来…" ("porti anche…") è l’espressione colloquiale più fluida per aggiungere portate.',
        lexicalItemIds: [
          'core-yi',
          'food-zhu',
          'food-niurou',
          'core-bu',
          'core-yao',
          'food-la',
        ],
      },
    ],
  },

  {
    id: 'dlg-food-03-cantonese-chacanting',
    domain: 'food',
    difficulty: 1,
    register: 'shenzhen-colloquial',
    titleIt: 'Yam Cha e gergo cantonese nei locali di Shenzhen',
    locationIt: 'Luohu (罗湖) — Salone cantonese per dim sum e Chácāntīng (茶餐厅)',
    summaryIt:
      'Durante una colazione di lavoro stile cantonese a Luohu, il cliente usa i termini locali diffusi a Shenzhen: 饮茶 (yam cha), 凉茶 con modifica di comanda 走冰 (senza ghiaccio), 打包 per portare via il cibo avanzato e 买单 con richiesta di fāpiào.',
    localPracticeNoteIt:
      'A Luohu, Futian e nei villaggi urbani storici di Shenzhen il personale di sala alterna cantonese e mandarino: parole come 饮茶, 走冰 ("via il ghiaccio"), 打包 e 买单 nascono tutte dal cantonese ma si pronunciano normalmente in mandarino con chiunque.',
    lexicalItemIds: [
      'food-yincha',
      'core-yao',
      'core-liang',
      'core-ge',
      'food-liangcha',
      'food-zoubing',
      'core-keyi',
      'core-ma',
      'food-dabao',
      'food-maidan',
      'core-duoshao',
      'core-qian',
      'core-yi',
      'core-bai',
      'core-shi-num',
      'core-kuai',
      'biz-fukuan',
      'biz-kaipiao',
    ],
    lines: [
      {
        id: 'dlg-food-03-l1',
        speaker: '靓姐 (Liàngjiě)',
        roleIt: 'Cameriera cantonese di sala',
        simplified: '早上好，两位来饮茶吗？这边坐！',
        pinyin: 'Zǎoshang hǎo, liǎng wèi lái yǐnchá ma? Zhèbiān zuò!',
        ipaStrict:
          '/tsɑu̯˨˩ ʂɑŋ xɑu̯˨˩ | ljɑŋ˨˩ wei̯˥˩ lai̯˧˥ in˨˩ ʈʂʰa˧˥ ma | ʈʂɤ˥˩ pjɛn˥ tswo˥˩/',
        translationIt:
          'Buongiorno, siete in due per il dim sum e tè (yam cha)? Accomodatevi pure qui!',
        contextNoteIt:
          'Nei locali cantonesi di Shenzhen chiamare la cameriera 靓姐 (liàngjiě, cant. leng3 ze2) o il cameriere 靓仔 (liàngzǎi) crea subito simpatia locale, affiancando lo standard 服务员.',
        lexicalItemIds: ['core-liang', 'food-yincha', 'core-ma'],
      },
      {
        id: 'dlg-food-03-l2',
        speaker: 'Davide',
        roleIt: 'Consulente italiano a Shenzhen',
        simplified: '好的。我们先要两杯凉茶，一杯走冰，可以吗？',
        pinyin: 'Hǎo de. Wǒmen xiān yào liǎng bēi liángchá, yì bēi zǒubīng, kěyǐ ma?',
        ipaStrict:
          '/xɑu̯˨˩ tə | wo˨˩ mən ɕjɛn˥ jɑu̯˥˩ ljɑŋ˨˩ pei̯˥ ljɑŋ˧˥ ʈʂʰa˧˥ | i˥˩ pei̯˥ tsou̯˨˩ piŋ˥ | kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Perfetto. Per iniziare vorremmo due bicchieri di tisana d’erbe cantonese, di cui uno senza ghiaccio, va bene?',
        contextNoteIt:
          'Usare "走冰" (zǒubīng) invece del mandarino scolastico "去冰 / 不要冰" mostra dimestichezza immediata con la ristorazione di Shenzhen e Hong Kong; lo stesso schema vale per 走葱 (senza cipollotto) e 走甜 (senza zucchero).',
        lexicalItemIds: [
          'core-yao',
          'core-liang',
          'food-liangcha',
          'core-yi',
          'food-zoubing',
          'core-keyi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-food-03-l3',
        speaker: '靓姐 (Liàngjiě)',
        roleIt: 'Cameriera cantonese di sala',
        simplified: '可以，一杯正常，一杯走冰，马上到。',
        pinyin: 'Kěyǐ, yì bēi zhèngcháng, yì bēi zǒubīng, mǎshàng dào.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩ | i˥˩ pei̯˥ ʈʂəŋ˥˩ ʈʂʰɑŋ˧˥ | i˥˩ pei̯˥ tsou̯˨˩ piŋ˥ | ma˨˩ ʂɑŋ˥˩ tɑu̯˥˩/',
        translationIt:
          'Certo, uno normale e uno senza ghiaccio, arrivano subito.',
        contextNoteIt:
          'Nei chácāntīng "正常" (zhèngcháng, normale) indica ghiaccio e dolcezza standard della casa.',
        lexicalItemIds: ['core-keyi', 'core-yi', 'food-zoubing'],
      },
      {
        id: 'dlg-food-03-l4',
        speaker: 'Davide',
        roleIt: 'Consulente italiano a Shenzhen (a fine pasto)',
        simplified: '靓姐，这两个点心帮我打包，然后买单。一共多少钱？',
        pinyin:
          'Liàngjiě, zhè liǎng ge diǎnxin bāng wǒ dǎbāo, ránhòu mǎidān. Yígòng duōshao qián?',
        ipaStrict:
          '/ljɑŋ˥˩ tɕjɛ˨˩ | ʈʂɤ˥˩ ljɑŋ˨˩ kə tjɛn˨˩ ɕin pɑŋ˥ wo˨˩ ta˨˩ pɑu̯˥ | ɻan˧˥ xou̯˥˩ mai̯˨˩ tan˥ | i˧˥ kʊŋ˥˩ two˥ ʂɑu̯ tɕʰjɛn˧˥/',
        translationIt:
          'Scusi, questi due dim sum me li può incartare da portare via, e poi il conto? Quant’è in totale?',
        contextNoteIt:
          'Chiedere 打包 per il cibo non toccato o avanzato è buona educazione in tutta Shenzhen; i contenitori da asporto costano di solito 1–2 kuài a scatola (打包盒费).',
        lexicalItemIds: [
          'core-liang',
          'core-ge',
          'food-dabao',
          'food-maidan',
          'core-yi',
          'core-duoshao',
          'core-qian',
        ],
      },
      {
        id: 'dlg-food-03-l5',
        speaker: '靓姐 (Liàngjiě)',
        roleIt: 'Cameriera cantonese di sala',
        simplified: '一共一百一十块。微信付款就可以，前台扫码开票。',
        pinyin:
          'Yígòng yìbǎi yīshí kuài. Wēixìn fùkuǎn jiù kěyǐ, qiántái sǎomǎ kāipiào.',
        ipaStrict:
          '/i˧˥ kʊŋ˥˩ i˥˩ pai̯˨˩ i˥ ʂʅ˧˥ kʰwai̯˥˩ | wei̯˥ ɕin˥˩ fu˥˩ kʰwan˨˩ tɕjou̯˥˩ kʰɤ˧˥ i˨˩ | tɕʰjɛn˧˥ tʰai̯˧˥ sɑu̯˨˩ ma˨˩ kʰai̯˥ pʰjɑu̯˥˩/',
        translationIt:
          'In totale centodieci yuan. Può pagare con WeChat, e alla cassa c’è il QR code per emettere la fattura fiscale.',
        contextNoteIt:
          'Attenzione a "一百一十" (110): sopra il centinaio si esplicita "一十" (o nel parlato rapido "一百一" = 110). Per ottenere la fāpiào digitale a Shenzhen basta inquadrare lo scontrino alla cassa (前台扫码开票) con i dati fiscali aziendali salvati in WeChat.',
        lexicalItemIds: [
          'core-yi',
          'core-bai',
          'core-shi-num',
          'core-kuai',
          'biz-fukuan',
          'core-keyi',
          'biz-kaipiao',
        ],
      },
    ],
  },

  {
    id: 'dlg-food-04-kitchen-supply-b2b',
    domain: 'food',
    difficulty: 2,
    register: 'standard',
    titleIt: 'Verifica forniture e stock ingredienti per la cucina',
    locationIt: 'Nanshan / Mercato agroalimentare Haijixing (海吉星) — Fornitura Ho.Re.Ca.',
    summaryIt:
      'Il responsabile cucina di un bistrot a Nanshan contatta il fornitore alimentare locale per verificare disponibilità immediata (现货), prezzo al lotto (批) di manzo e pesce fresco, consegna in mattinata e fatturazione.',
    localPracticeNoteIt:
      'Chi opera nella ristorazione a Shenzhen riceve le consegne fresche all’alba tramite furgoni refrigerati dal polo logistico Haijixing (Longgang) o dai mercati di Nanshan, gestendo ordini giornalieri e bolle su gruppi WeChat dedicati.',
    lexicalItemIds: [
      'food-niurou',
      'food-haixian',
      'core-you',
      'biz-xianhuo',
      'core-ma',
      'core-mei',
      'core-yi',
      'core-pi',
      'biz-danjia',
      'core-shi',
      'core-duoshao',
      'core-shi-num',
      'core-kuai',
      'core-yao',
      'core-liang',
      'core-jian',
      'biz-fahuo',
      'biz-kaipiao',
      'core-keyi',
    ],
    lines: [
      {
        id: 'dlg-food-04-l1',
        speaker: 'Chef Luca',
        roleIt: 'Responsabile cucina bistrot a Nanshan',
        simplified: '李老板，今天新鲜牛肉和海鲜有现货吗？',
        pinyin: 'Lǐ lǎobǎn, jīntiān xīnxiān niúròu hé hǎixiān yǒu xiànhuò ma?',
        ipaStrict:
          '/li˧˥ lɑu̯˧˥ pan˨˩ | tɕin˥ tʰjɛn˥ ɕin˥ ɕjɛn˥ njou̯˧˥ ɻou̯˥˩ xɤ˧˥ xai̯˨˩ ɕjɛn˥ jou̯˨˩ ɕjɛn˥˩ xwo˥˩ ma/',
        translationIt:
          'Signor Li, oggi avete disponibilità pronta di manzo fresco e frutti di mare?',
        contextNoteIt:
          'Nota la catena di tre terzi toni "李老板" (Lǐ lǎobǎn): i primi due salgono a 2° tono in superficie (/li˧˥ lɑu̯˧˥ pan˨˩/). Chiamare il grossista "[Cognome] + 老板" è lo standard professionale nei mercati di Shenzhen.',
        lexicalItemIds: [
          'food-niurou',
          'food-haixian',
          'core-you',
          'biz-xianhuo',
          'core-ma',
        ],
      },
      {
        id: 'dlg-food-04-l2',
        speaker: '李老板 (Lǐ lǎobǎn)',
        roleIt: 'Grossista alimentare',
        simplified: '牛肉有新到的一批现货，大虾今天没货了。',
        pinyin: 'Niúròu yǒu xīn dào de yì pī xiànhuò, dàxiā jīntiān méi huò le.',
        ipaStrict:
          '/njou̯˧˥ ɻou̯˥˩ jou̯˨˩ ɕin˥ tɑu̯˥˩ tə i˥˩ pʰi˥ ɕjɛn˥˩ xwo˥˩ | ta˥˩ ɕja˥ tɕin˥ tʰjɛn˥ mei̯˧˥ xwo˥˩ lə/',
        translationIt:
          'Di manzo c’è un lotto appena arrivato disponibile subito, mentre i gamberoni oggi sono esauriti.',
        contextNoteIt:
          '"没货了" (méi huò le) indica che lo stock del giorno è già terminato; nota l’uso obbligatorio di 没 (e mai 不) per l’assenza di disponibilità.',
        lexicalItemIds: [
          'food-niurou',
          'core-you',
          'core-yi',
          'core-pi',
          'biz-xianhuo',
          'core-mei',
        ],
      },
      {
        id: 'dlg-food-04-l3',
        speaker: 'Chef Luca',
        roleIt: 'Responsabile cucina bistrot a Nanshan',
        simplified: '这批牛肉单价是多少？我们要两件，十点前能发货吗？',
        pinyin:
          'Zhè pī niúròu dānjià shì duōshao? Wǒmen yào liǎng jiàn, shí diǎn qián néng fāhuò ma?',
        ipaStrict:
          '/ʈʂɤ˥˩ pʰi˥ njou̯˧˥ ɻou̯˥˩ tan˥ tɕja˥˩ ʂʅ˥˩ two˥ ʂɑu̯ | wo˨˩ mən jɑu̯˥˩ ljɑŋ˨˩ tɕjɛn˥˩ | ʂʅ˧˥ tjɛn˨˩ tɕʰjɛn˧˥ nəŋ˧˥ fa˥ xwo˥˩ ma/',
        translationIt:
          'Qual è il prezzo unitario di questo lotto di manzo? Ce ne servono due cartoni: riuscite a spedire entro le dieci?',
        contextNoteIt:
          'Nell’ingrosso alimentare 件 (jiàn) indica spesso il collo/cartone intero (箱 xiāng), mentre 单价 può riferirsi al mezzo chilo o alla confezione sigillata.',
        lexicalItemIds: [
          'core-pi',
          'food-niurou',
          'biz-danjia',
          'core-shi',
          'core-duoshao',
          'core-yao',
          'core-liang',
          'core-jian',
          'core-shi-num',
          'biz-fahuo',
          'core-ma',
        ],
      },
      {
        id: 'dlg-food-04-l4',
        speaker: '李老板 (Lǐ lǎobǎn)',
        roleIt: 'Grossista alimentare',
        simplified: '一斤五十八块，十点前送到你们南山厨房，月底统一开票可以吗？',
        pinyin:
          'Yì jīn wǔshíbā kuài, shí diǎn qián sòng dào nǐmen Nánshān chúfáng, yuèdǐ tǒngyī kāipiào kěyǐ ma?',
        ipaStrict:
          '/i˥˩ tɕin˥ u˨˩ ʂʅ˧˥ pa˥ kʰwai̯˥˩ | ʂʅ˧˥ tjɛn˨˩ tɕʰjɛn˧˥ sʊŋ˥˩ tɑu̯˥˩ ni˨˩ mən nan˧˥ ʂan˥ ʈʂʰu˧˥ fɑŋ˧˥ | ɥɛ˥˩ ti˨˩ tʰʊŋ˨˩ i˥ kʰai̯˥ pʰjɑu̯˥˩ kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Cinquantotto yuan al mezzo chilo, consegnato nella vostra cucina a Nanshan entro le dieci; va bene se emettiamo un’unica fattura cumulativa a fine mese?',
        contextNoteIt:
          'Tra ristoranti e fornitori abituali di Shenzhen è prassi consolidata il regolamento mensile ("月结" yuèjié) con un’unica fāpiào riepilogativa a fine mese ("月底统一开票").',
        lexicalItemIds: [
          'core-yi',
          'core-shi-num',
          'core-kuai',
          'biz-kaipiao',
          'core-keyi',
          'core-ma',
        ],
      },
    ],
  },

  /* ================================================================== */
  /* SETTORE 2 — BUSINESS, COMPRAVENDITA & SOURCING (4 scenari)         */
  /* ================================================================== */
  {
    id: 'dlg-biz-01-first-quote-tax',
    domain: 'business',
    difficulty: 1,
    register: 'standard',
    titleIt: 'Primo preventivo: prezzo unitario, IVA (hánshuì) e fāpiào',
    locationIt: 'Bao’an (宝安国际会展中心) — Stand fieristico di un produttore conto terzi',
    summaryIt:
      'Un buyer alle prime armi chiede la quotazione di un articolo in fiera, chiarisce subito se il prezzo indicato sia comprensivo di IVA e fattura fiscale per l’esportazione e verifica la presenza di stock immediato.',
    localPracticeNoteIt:
      'In fiera a Shenzhen il primo prezzo detto a voce è quasi sempre EXW (出厂价, franco fabbrica) e 不含税 (IVA esclusa). Chiarire nei primi trenta secondi la differenza tra prezzo netto e prezzo 含税 con fattura IVA al 13% evita ricalcoli spiacevoli a trattativa avanzata.',
    lexicalItemIds: [
      'core-ge',
      'biz-baojia',
      'core-shi',
      'core-duoshao',
      'biz-danjia',
      'core-shi-num',
      'core-kuai',
      'core-bu',
      'biz-hanshui',
      'core-yao',
      'biz-kaipiao',
      'core-keyi',
      'core-you',
      'biz-xianhuo',
    ],
    lines: [
      {
        id: 'dlg-biz-01-l1',
        speaker: 'Chiara',
        roleIt: 'Buyer italiana',
        simplified: '你好，请问这个产品的报价是多少？',
        pinyin: 'Nǐ hǎo, qǐngwèn zhège chǎnpǐn de bàojià shì duōshao?',
        ipaStrict:
          '/ni˧˥ xɑu̯˨˩ | tɕʰiŋ˨˩ wən˥˩ ʈʂɤ˥˩ kə ʈʂʰan˧˥ pʰin˨˩ tə pɑu̯˥˩ tɕja˥˩ ʂʅ˥˩ two˥ ʂɑu̯/',
        translationIt:
          'Buongiorno, scusi, qual è la quotazione di questo prodotto?',
        contextNoteIt:
          'Formula d’apertura universale, semplice e professionale per qualunque stand fieristico o showroom aziendale a Shenzhen.',
        lexicalItemIds: ['core-ge', 'biz-baojia', 'core-shi', 'core-duoshao'],
      },
      {
        id: 'dlg-biz-01-l2',
        speaker: '张经理 (Zhāng jīnglǐ)',
        roleIt: 'Responsabile commerciale fabbrica',
        simplified: '这款单价是四十块，不含税。',
        pinyin: 'Zhè kuǎn dānjià shì sìshí kuài, bù hánshuì.',
        ipaStrict:
          '/ʈʂɤ˥˩ kʰwan˨˩ tan˥ tɕja˥˩ ʂʅ˥˩ sɿ˥˩ ʂʅ˧˥ kʰwai̯˥˩ | pu˥˩ xan˧˥ ʂwei̯˥˩/',
        translationIt:
          'Il prezzo unitario di questo modello è quaranta yuan, IVA esclusa.',
        contextNoteIt:
          'Ascolta con grande attenzione l’alternanza dentale/retroflessa e tonale in "四十" (sìshí /sɿ˥˩ ʂʅ˧˥/, 40) rispetto a "十四" (shísì /ʂʅ˧˥ sɿ˥˩/, 14). Qui 不 precede un 2° tono (hán) quindi resta 4° tono pieno (/pu˥˩/).',
        lexicalItemIds: [
          'biz-danjia',
          'core-shi',
          'core-shi-num',
          'core-kuai',
          'core-bu',
          'biz-hanshui',
        ],
      },
      {
        id: 'dlg-biz-01-l3',
        speaker: 'Chiara',
        roleIt: 'Buyer italiana',
        simplified: '我们要出口，需要开票。含税单价是多少？',
        pinyin: 'Wǒmen yào chūkǒu, xūyào kāipiào. Hánshuì dānjià shì duōshao?',
        ipaStrict:
          '/wo˨˩ mən jɑu̯˥˩ ʈʂʰu˥ kʰou̯˨˩ | ɕy˥ jɑu̯˥˩ kʰai̯˥ pʰjɑu̯˥˩ | xan˧˥ ʂwei̯˥˩ tan˥ tɕja˥˩ ʂʅ˥˩ two˥ ʂɑu̯/',
        translationIt:
          'Noi dobbiamo esportare, ci occorre la fattura fiscale. Quant’è il prezzo unitario IVA inclusa?',
        contextNoteIt:
          'Chi esporta tramite trading company cinese o propria società locale necessita della 增值税专用发票 (fattura IVA speciale) per sbloccare la pratica doganale e il rimborso IVA all’export.',
        lexicalItemIds: [
          'core-yao',
          'biz-kaipiao',
          'biz-hanshui',
          'biz-danjia',
          'core-shi',
          'core-duoshao',
        ],
      },
      {
        id: 'dlg-biz-01-l4',
        speaker: '张经理 (Zhāng jīnglǐ)',
        roleIt: 'Responsabile commerciale fabbrica',
        simplified: '开票含税是四十四块。现在深圳仓库有现货。',
        pinyin: 'Kāipiào hánshuì shì sìshísì kuài. Xiànzài Shēnzhèn cāngkù yǒu xiànhuò.',
        ipaStrict:
          '/kʰai̯˥ pʰjɑu̯˥˩ xan˧˥ ʂwei̯˥˩ ʂʅ˥˩ sɿ˥˩ ʂʅ˧˥ sɿ˥˩ kʰwai̯˥˩ | ɕjɛn˥˩ tsai̯˥˩ ʂən˥ ʈʂən˥˩ tsʰɑŋ˥ kʰu˥˩ jou̯˨˩ ɕjɛn˥˩ xwo˥˩/',
        translationIt:
          'Con fattura e IVA inclusa viene quarantaquattro yuan. Al momento abbiamo stock pronto nel magazzino di Shenzhen.',
        contextNoteIt:
          'Un ricarico dell’8%–10% (qui da 40 a 44 RMB) per passare da 不含税 a 含税 è del tutto fisiologico nelle manifatture del Guangdong.',
        lexicalItemIds: [
          'biz-kaipiao',
          'biz-hanshui',
          'core-shi',
          'core-shi-num',
          'core-kuai',
          'core-you',
          'biz-xianhuo',
        ],
      },
      {
        id: 'dlg-biz-01-l5',
        speaker: 'Chiara',
        roleIt: 'Buyer italiana',
        simplified: '可以，请把正式报价单发到我微信。',
        pinyin: 'Kěyǐ, qǐng bǎ zhèngshì bàojiàdān fā dào wǒ Wēixìn.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩ | tɕʰiŋ˧˥ pa˨˩ ʈʂəŋ˥˩ ʂʅ˥˩ pɑu̯˥˩ tɕja˥˩ tan˥ fa˥ tɑu̯˥˩ wo˨˩ wei̯˥ ɕin˥˩/',
        translationIt:
          'Perfetto, invii pure il preventivo formale sul mio WeChat.',
        contextNoteIt:
          'A Shenzhen lo scambio dei contatti in fiera avviene scansionando WeChat sul posto e inviando subito il documento o il foglio Excel della 报价单 nella chat appena aperta.',
        lexicalItemIds: ['core-keyi', 'biz-baojia'],
      },
    ],
  },

  {
    id: 'dlg-biz-02-moq-discount',
    domain: 'business',
    difficulty: 2,
    register: 'standard',
    titleIt: 'Trattare MOQ, ordine pilota e scontistica a scaglioni',
    locationIt: 'Longgang (龙岗) — Ufficio commerciale di una fabbrica di accessori smart',
    summaryIt:
      'Il fornitore richiede un MOQ standard da mille pezzi; il compratore propone un primo lotto di prova più contenuto e negozia il prezzo a scaglioni usando correttamente il sistema cinese degli sconti (折扣).',
    localPracticeNoteIt:
      'Le fabbriche di Shenzhen sono molto pragmatiche sugli ordini di prova (试单 shìdān): se accetti il packaging neutro esistente evitando personalizzazioni grafiche sul primo lotto, l’MOQ scende spesso della metà o più.',
    lexicalItemIds: [
      'biz-moq',
      'core-shi',
      'core-duoshao',
      'core-yao',
      'core-yi',
      'core-liang',
      'core-bai',
      'core-jian',
      'core-pi',
      'core-keyi',
      'core-ma',
      'core-bu',
      'biz-danjia',
      'core-kuai',
      'core-you',
      'biz-zhekou',
      'biz-pianyi',
    ],
    lines: [
      {
        id: 'dlg-biz-02-l1',
        speaker: 'Matteo',
        roleIt: 'Imprenditore e-commerce',
        simplified: '刘经理，这款产品的最低订货量是多少？',
        pinyin: 'Liú jīnglǐ, zhè kuǎn chǎnpǐn de zuìdī dìnghuòliàng shì duōshao?',
        ipaStrict:
          '/ljou̯˧˥ tɕiŋ˥ li˨˩ | ʈʂɤ˥˩ kʰwan˨˩ ʈʂʰan˧˥ pʰin˨˩ tə tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩ ʂʅ˥˩ two˥ ʂɑu̯/',
        translationIt:
          'Direttore Liu, qual è il quantitativo minimo d’ordine (MOQ) per questo prodotto?',
        contextNoteIt:
          'In riunione formale "最低订货量" è limpido e inequivocabile; nei messaggi rapidi su WeChat lo troverai abbreviato anche come "起订量" o "MOQ".',
        lexicalItemIds: ['biz-moq', 'core-shi', 'core-duoshao'],
      },
      {
        id: 'dlg-biz-02-l2',
        speaker: '刘经理 (Liú jīnglǐ)',
        roleIt: 'Sales Manager fabbrica',
        simplified: '标准包装最低订货量是五百件，定制LOGO要一千件。',
        pinyin:
          'Biāozhǔn bāozhuāng zuìdī dìnghuòliàng shì wǔbǎi jiàn, dìngzhì LOGO yào yìqiān jiàn.',
        ipaStrict:
          '/pjɑu̯˥ ʈʂwən˨˩ pɑu̯˥ ʈʂwɑŋ˥ tswei̯˥˩ ti˥ tiŋ˥˩ xwo˥˩ ljɑŋ˥˩ ʂʅ˥˩ u˧˥ pai̯˨˩ tɕjɛn˥˩ | tiŋ˥˩ ʈʂʅ˥˩ lou̯kou̯ jɑu̯˥˩ i˥˩ tɕʰjɛn˥ tɕjɛn˥˩/',
        translationIt:
          'Con confezione standard l’MOQ è cinquecento pezzi, mentre con logo personalizzato occorrono mille pezzi.',
        contextNoteIt:
          'Nota il sandhi 3°+3° in 五百 (wǔbǎi -> /u˧˥ pai̯˨˩/) e il sandhi di 一 davanti a 1° tono in 一千 (yìqiān -> /i˥˩ tɕʰjɛn˥/). Separare MOQ prodotto e MOQ packaging è una leva classica di negoziazione a Shenzhen.',
        lexicalItemIds: [
          'biz-moq',
          'core-shi',
          'core-bai',
          'core-jian',
          'core-yao',
          'core-yi',
        ],
      },
      {
        id: 'dlg-biz-02-l3',
        speaker: 'Matteo',
        roleIt: 'Imprenditore e-commerce',
        simplified: '第一批我们先订两百件试一下市场，不要LOGO，可以吗？',
        pinyin:
          'Dì-yī pī wǒmen xiān dìng liǎngbǎi jiàn shì yíxià shìchǎng, bú yào LOGO, kěyǐ ma?',
        ipaStrict:
          '/ti˥˩ i˥ pʰi˥ wo˨˩ mən ɕjɛn˥ tiŋ˥˩ ljɑŋ˧˥ pai̯˨˩ tɕjɛn˥˩ ʂʅ˥˩ i˧˥ ɕja˥˩ ʂʅ˥˩ ʈʂʰɑŋ˨˩ | pu˧˥ jɑu̯˥˩ lou̯kou̯ | kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Per il primo lotto possiamo ordinare intanto duecento pezzi per testare il mercato, senza logo?',
        contextNoteIt:
          'Nei numeri ordinali con 第 (dì-yī, "primo") il carattere 一 mantiene sempre il 1° tono invariato (/ti˥˩ i˥/), mentre in 一下 diventa 2° tono (/i˧˥ ɕja˥˩/).',
        lexicalItemIds: [
          'core-yi',
          'core-pi',
          'core-liang',
          'core-bai',
          'core-jian',
          'core-bu',
          'core-yao',
          'core-keyi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-biz-02-l4',
        speaker: '刘经理 (Liú jīnglǐ)',
        roleIt: 'Sales Manager fabbrica',
        simplified: '两百件可以做，不过单价要加两块。以后量大有折扣。',
        pinyin:
          'Liǎngbǎi jiàn kěyǐ zuò, búguò dānjià yào jiā liǎng kuài. Yǐhòu liàng dà yǒu zhékòu.',
        ipaStrict:
          '/ljɑŋ˧˥ pai̯˨˩ tɕjɛn˥˩ kʰɤ˧˥ i˨˩ tswo˥˩ | pu˧˥ kwo˥˩ tan˥ tɕja˥˩ jɑu̯˥˩ tɕja˥ ljɑŋ˨˩ kʰwai̯˥˩ | i˨˩ xou̯˥˩ ljɑŋ˥˩ ta˥˩ jou̯˨˩ ʈʂɤ˧˥ kʰou̯˥˩/',
        translationIt:
          'Duecento pezzi si possono fare, però sul prezzo unitario vanno aggiunti due yuan. In seguito, su volumi grandi, ci sarà uno sconto.',
        contextNoteIt:
          'Accettare un piccolo sovrapprezzo unitario sul lotto pilota sblocca la collaborazione senza immobilizzare capitale in magazzino.',
        lexicalItemIds: [
          'core-liang',
          'core-bai',
          'core-jian',
          'core-keyi',
          'biz-danjia',
          'core-yao',
          'core-kuai',
          'core-you',
          'biz-zhekou',
        ],
      },
      {
        id: 'dlg-biz-02-l5',
        speaker: 'Matteo',
        roleIt: 'Imprenditore e-commerce',
        simplified: '好！那下一批订一千件的话，能打九折便宜一点吗？',
        pinyin:
          'Hǎo! Nà xià yì pī dìng yìqiān jiàn de huà, néng dǎ jiǔzhé piányi yìdiǎn ma?',
        ipaStrict:
          '/xɑu̯˨˩˦ | na˥˩ ɕja˥˩ i˥˩ pʰi˥ tiŋ˥˩ i˥˩ tɕʰjɛn˥ tɕjɛn˥˩ tə xwa˥˩ | nəŋ˧˥ ta˧˥ tɕjou̯˨˩ ʈʂɤ˧˥ pʰjɛn˧˥ i i˥˩ tjɛn˨˩ ma/',
        translationIt:
          'Affare fatto! E se col prossimo lotto ordiniamo mille pezzi, potrete applicare il 10% di sconto (jiǔzhé) limando un po’ il prezzo?',
        contextNoteIt:
          'Ricorda sempre la proporzione cinese: 打九折 = pagare 9/10 del prezzo, ossia ottenere il 10% di sconto. Fissare già oggi lo scaglione del secondo ordine protegge il margine futuro.',
        lexicalItemIds: [
          'core-yi',
          'core-pi',
          'core-jian',
          'biz-zhekou',
          'biz-pianyi',
          'core-ma',
        ],
      },
    ],
  },

  {
    id: 'dlg-biz-03-samples-evaluation',
    domain: 'business',
    difficulty: 1,
    register: 'standard',
    titleIt: 'Richiedere campioni (yàngpǐn), pagamento e spedizione',
    locationIt: 'Futian (福田) — Contatto operativo con fornitore per invio campioni in ufficio',
    summaryIt:
      'Prima di confermare un ordine all’ingrosso, il buyer richiede due campioni fisici da testare, verifica se il costo della campionatura venga scalato dall’ordine successivo, paga immediatamente e chiede la spedizione in giornata.',
    localPracticeNoteIt:
      'All’interno di Shenzhen o del Pearl River Delta (Dongguan, Huizhou, Guangzhou) i campioni spediti con SF Express (顺丰快递) arrivano in poche ore o la mattina seguente; chiedere che il costo del campione sia detraibile dall’ordine (下单退样品费) è prassi standard.',
    lexicalItemIds: [
      'core-yao',
      'core-liang',
      'core-ge',
      'biz-yangpin',
      'core-keyi',
      'core-ma',
      'core-yi',
      'core-bai',
      'core-kuai',
      'core-qian',
      'biz-fukuan',
      'biz-fahuo',
    ],
    lines: [
      {
        id: 'dlg-biz-03-l1',
        speaker: 'Sofia',
        roleIt: 'Product Manager',
        simplified: '林小姐，下单前我想先要两个样品看一下，可以吗？',
        pinyin:
          'Lín xiǎojiě, xiàdān qián wǒ xiǎng xiān yào liǎng ge yàngpǐn kàn yíxià, kěyǐ ma?',
        ipaStrict:
          '/lin˧˥ ɕjɑu̯˧˥ tɕjɛ˨˩ | ɕja˥˩ tan˥ tɕʰjɛn˧˥ wo˧˥ ɕjɑŋ˨˩ ɕjɛn˥ jɑu̯˥˩ ljɑŋ˨˩ kə jɑŋ˥˩ pʰin˨˩ kʰan˥˩ i˧˥ ɕja˥˩ | kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Signorina Lin, prima di piazzare l’ordine vorrei ricevere due campioni per esaminarli, è possibile?',
        contextNoteIt:
          'Chiedere due unità ("两个样品") invece di una sola permette di tenerne una intatta come riferimento (golden sample) e smontare o sottoporre a stress test la seconda.',
        lexicalItemIds: [
          'core-yao',
          'core-liang',
          'core-ge',
          'biz-yangpin',
          'core-yi',
          'core-keyi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-biz-03-l2',
        speaker: '林小姐 (Lín xiǎojiě)',
        roleIt: 'Account commerciale fornitore',
        simplified: '可以！样品一个一百块，两个一共两百块。',
        pinyin: 'Kěyǐ! Yàngpǐn yí ge yìbǎi kuài, liǎng ge yígòng liǎngbǎi kuài.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩˦ | jɑŋ˥˩ pʰin˨˩ i˧˥ kə i˥˩ pai̯˨˩ kʰwai̯˥˩ | ljɑŋ˨˩ kə i˧˥ kʊŋ˥˩ ljɑŋ˧˥ pai̯˨˩ kʰwai̯˥˩/',
        translationIt:
          'Certamente! I campioni vengono cento yuan l’uno, due fanno duecento yuan in totale.',
        contextNoteIt:
          'Il prezzo del singolo 样品 è normalmente superiore al 单价 di produzione per coprire preparazione manuale e gestione fuori linea.',
        lexicalItemIds: [
          'core-keyi',
          'biz-yangpin',
          'core-yi',
          'core-ge',
          'core-bai',
          'core-kuai',
          'core-liang',
        ],
      },
      {
        id: 'dlg-biz-03-l3',
        speaker: 'Sofia',
        roleIt: 'Product Manager',
        simplified: '样品的钱以后大货订单可以退吗？',
        pinyin: 'Yàngpǐn de qián yǐhòu dàhuò dìngdān kěyǐ tuì ma?',
        ipaStrict:
          '/jɑŋ˥˩ pʰin˨˩ tə tɕʰjɛn˧˥ i˨˩ xou̯˥˩ ta˥˩ xwo˥˩ tiŋ˥˩ tan˥ kʰɤ˧˥ i˨˩ tʰwei̯˥˩ ma/',
        translationIt:
          'Il costo dei campioni potrà poi essere rimborsato sull’ordine di produzione?',
        contextNoteIt:
          '"大货" (dàhuò, merce di produzione completa) si oppone costantemente a "样品" (campione) nel lessico quotidiano degli uffici acquisti di Shenzhen.',
        lexicalItemIds: ['biz-yangpin', 'core-qian', 'core-keyi', 'core-ma'],
      },
      {
        id: 'dlg-biz-03-l4',
        speaker: '林小姐 (Lín xiǎojiě)',
        roleIt: 'Account commerciale fornitore',
        simplified: '可以退！您现在付款，我们下午就安排顺丰发货。',
        pinyin:
          'Kěyǐ tuì! Nín xiànzài fùkuǎn, wǒmen xiàwǔ jiù ānpái Shùnfēng fāhuò.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩ tʰwei̯˥˩ | nin˧˥ ɕjɛn˥˩ tsai̯˥˩ fu˥˩ kʰwan˨˩ | wo˨˩ mən ɕja˥˩ u˨˩ tɕjou̯˥˩ an˥ pʰai̯˧˥ ʂwən˥˩ fəŋ˥ fa˥ xwo˥˩/',
        translationIt:
          'Sì, è rimborsabile! Se effettua ora il pagamento, già oggi pomeriggio spediamo con SF Express.',
        contextNoteIt:
          'Per piccole somme di campionatura tra aziende in Cina il pagamento istantaneo tramite WeChat/Alipay aziendale accelera di giorni la spedizione rispetto a un bonifico internazionale.',
        lexicalItemIds: ['core-keyi', 'biz-fukuan', 'biz-fahuo'],
      },
    ],
  },

  {
    id: 'dlg-biz-04-leadtime-deposit-contract',
    domain: 'business',
    difficulty: 3,
    register: 'standard',
    titleIt: 'Tempi di consegna, caparra (dìngjīn) e contratto timbrato',
    locationIt: 'Guangming / Bao’an (光明 / 宝安) — Chiusura accordo in fabbrica',
    summaryIt:
      'Approvato il campione, compratore e fabbrica definiscono i tempi di consegna (交货期), la ripartizione 30% caparra (定金) / 70% saldo dopo il controllo qualità e l’inserimento delle clausole nel contratto ufficiale.',
    localPracticeNoteIt:
      'Nei contratti manifatturieri di Shenzhen verifica sempre due dettagli: 1) che la scritta sia 定金 (caparra vincolante) o 订金 (acconto) secondo ciò che intendi pattuire; 2) che il saldo del 70% (尾款 wěikuǎn) sia subordinato al superamento del controllo qualità (质检合格后) e non semplicemente alla fine della produzione.',
    lexicalItemIds: [
      'biz-yangpin',
      'core-mei',
      'core-pi',
      'biz-jiaohuoqi',
      'core-shi',
      'core-duoshao',
      'biz-dingjin',
      'core-bai',
      'core-shi-num',
      'biz-fahuo',
      'tech-zhijian',
      'biz-fukuan',
      'core-keyi',
      'core-ma',
      'biz-hetong',
    ],
    lines: [
      {
        id: 'dlg-biz-04-l1',
        speaker: 'Andrea',
        roleIt: 'Direttore Operativo',
        simplified: '周总，样品测试没问题。这批货的交货期是多少天？',
        pinyin:
          'Zhōu zǒng, yàngpǐn cèshì méi wèntí. Zhè pī huò de jiāohuòqī shì duōshao tiān?',
        ipaStrict:
          '/ʈʂou̯˥ tsʊŋ˨˩ | jɑŋ˥˩ pʰin˨˩ tsʰɤ˥˩ ʂʅ˥˩ mei̯˧˥ wən˥˩ tʰi˧˥ | ʈʂɤ˥˩ pʰi˥ xwo˥˩ tə tɕjɑu̯˥ xwo˥˩ tɕʰi˥ ʂʅ˥˩ two˥ ʂɑu̯ tʰjɛn˥/',
        translationIt:
          'Direttore Generale Zhou, i test sul campione non hanno evidenziato problemi. Quanti giorni è il tempo di consegna per questo lotto?',
        contextNoteIt:
          'L’appellativo "[Cognome] + 总" (zǒng, abbreviazione di 总经理 zǒngjīnglǐ, direttore generale) è il titolo standard per rivolgersi a titolari e dirigenti d’azienda a Shenzhen.',
        lexicalItemIds: [
          'biz-yangpin',
          'core-mei',
          'core-pi',
          'biz-jiaohuoqi',
          'core-shi',
          'core-duoshao',
        ],
      },
      {
        id: 'dlg-biz-04-l2',
        speaker: '周总 (Zhōu zǒng)',
        roleIt: 'Titolare della fabbrica',
        simplified: '收到百分之三十定金以后，交货期是十五天。',
        pinyin: 'Shōudào bǎifēnzhī sānshí dìngjīn yǐhòu, jiāohuòqī shì shíwǔ tiān.',
        ipaStrict:
          '/ʂou̯˥ tɑu̯˥˩ pai̯˨˩ fən˥ ʈʂʅ˥ san˥ ʂʅ˧˥ tiŋ˥˩ tɕin˥ i˨˩ xou̯˥˩ | tɕjɑu̯˥ xwo˥˩ tɕʰi˥ ʂʅ˥˩ ʂʅ˧˥ u˨˩ tʰjɛn˥/',
        translationIt:
          'Dal ricevimento della caparra del trenta per cento, il tempo di consegna è di quindici giorni.',
        contextNoteIt:
          'In cinese le percentuali si esprimono con "百分之 + numero" ("parti su cento"): 百分之三十 = 30%. Il conteggio del 交货期 parte sempre dall’accredito effettivo della 定金, non dalla data di firma.',
        lexicalItemIds: [
          'core-bai',
          'core-shi-num',
          'biz-dingjin',
          'biz-jiaohuoqi',
          'core-shi',
        ],
      },
      {
        id: 'dlg-biz-04-l3',
        speaker: 'Andrea',
        roleIt: 'Direttore Operativo',
        simplified: '发货前我们先做质检，合格以后再付清尾款，可以吗？',
        pinyin:
          'Fāhuò qián wǒmen xiān zuò zhìjiǎn, hégé yǐhòu zài fùqīng wěikuǎn, kěyǐ ma?',
        ipaStrict:
          '/fa˥ xwo˥˩ tɕʰjɛn˧˥ wo˨˩ mən ɕjɛn˥ tswo˥˩ ʈʂʅ˥˩ tɕjɛn˨˩ | xɤ˧˥ kɤ˧˥ i˨˩ xou̯˥˩ tsai̯˥˩ fu˥˩ tɕʰiŋ˥ wei̯˧˥ kʰwan˨˩ | kʰɤ˧˥ i˨˩˦ ma/',
        translationIt:
          'Prima della spedizione effettuiamo il controllo qualità e, una volta superato, saldiamo il restante importo: va bene?',
        contextNoteIt:
          'Condizione standard "30/70 dopo QC": legare il pagamento finale (付款 / 付清尾款) all’esito positivo del 质检 mantiene massima l’attenzione qualitativa della fabbrica.',
        lexicalItemIds: [
          'biz-fahuo',
          'tech-zhijian',
          'biz-fukuan',
          'core-keyi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-biz-04-l4',
        speaker: '周总 (Zhōu zǒng)',
        roleIt: 'Titolare della fabbrica',
        simplified: '可以！我们把交货期和付款方式都写进合同里，今天盖章。',
        pinyin:
          'Kěyǐ! Wǒmen bǎ jiāohuòqī hé fùkuǎn fāngshì dōu xiějìn hétong lǐ, jīntiān gàizhāng.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩˦ | wo˨˩ mən pa˨˩ tɕjɑu̯˥ xwo˥˩ tɕʰi˥ xɤ˧˥ fu˥˩ kʰwan˨˩ fɑŋ˥ ʂʅ˥˩ tou̯˥ ɕjɛ˨˩ tɕin˥˩ xɤ˧˥ tʰʊŋ li˨˩ | tɕin˥ tʰjɛn˥ kai̯˥˩ ʈʂɑŋ˥/',
        translationIt:
          'D’accordo! Inseriamo sia i tempi di consegna sia le modalità di pagamento nel contratto e oggi stesso apponiamo il timbro ufficiale.',
        contextNoteIt:
          '"盖章" (gàizhāng, apporre il sigillo rosso aziendale) è l’atto formale che perfeziona giuridicamente il 合同 in Cina.',
        lexicalItemIds: [
          'core-keyi',
          'biz-jiaohuoqi',
          'biz-fukuan',
          'biz-hetong',
        ],
      },
    ],
  },

  /* ================================================================== */
  /* SETTORE 3 — TECH, HARDWARE & HUAQIANGBEI (4 scenari)               */
  /* ================================================================== */
  {
    id: 'dlg-tech-01-huaqiangbei-specs-bom',
    domain: 'tech',
    difficulty: 2,
    register: 'tech-hybrid',
    titleIt: 'Specifiche IC, autenticità e BOM kitting a Huaqiangbei',
    locationIt: 'Huaqiangbei (华强北, Futian) — Banco circuiti integrati all’HQB Electronic World',
    summaryIt:
      'Un progettista hardware cerca un microcontrollore e un sensore al mercato elettronico di Huaqiangbei, verifica che siano originali nuovi da stock reale (现货) e richiede un preventivo completo di BOM kitting (配单).',
    localPracticeNoteIt:
      'Nei mercati dei componenti di Huaqiangbei è fondamentale distinguere tra "全新原装" (nuovo originale di fabbrica in reel/tray sigillato) e "散新 / 翻新" (sfuso o ricondizionato). Il servizio di 一站式配单 consente di far raccogliere l’intera lista BOM da un unico banco specializzato.',
    lexicalItemIds: [
      'tech-xinpian',
      'tech-chuanganqi',
      'core-you',
      'biz-xianhuo',
      'core-ma',
      'core-shi',
      'core-pi',
      'core-yi',
      'core-bai',
      'biz-danjia',
      'core-duoshao',
      'core-shi-num',
      'core-kuai',
      'tech-peidan',
      'biz-baojia',
      'core-keyi',
    ],
    lines: [
      {
        id: 'dlg-tech-01-l1',
        speaker: 'Ing. Lorenzo',
        roleIt: 'Hardware Engineer',
        simplified: '老板，这颗主控芯片和温湿度传感器有现货吗？',
        pinyin:
          'Lǎobǎn, zhè kē zhǔkòng xīnpiàn hé wēnshīdù chuángǎnqì yǒu xiànhuò ma?',
        ipaStrict:
          '/lɑu̯˧˥ pan˨˩ | ʈʂɤ˥˩ kʰɤ˥ ʈʂu˨˩ kʰʊŋ˥˩ ɕin˥ pʰjɛn˥˩ xɤ˧˥ wən˥ ʂʅ˥ tu˥˩ ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ jou̯˨˩ ɕjɛn˥˩ xwo˥˩ ma/',
        translationIt:
          'Titolare, questo chip microcontrollore e il sensore di temperatura-umidità sono disponibili subito a magazzino?',
        contextNoteIt:
          'Ai banchi di Huaqiangbei i chip singoli si contano con il classificatore 颗 (kē, "granello/die") o 片 (piàn), mostrando direttamente la sigla alfanumerica (Part Number) sullo schermo del telefono.',
        lexicalItemIds: [
          'tech-xinpian',
          'tech-chuanganqi',
          'core-you',
          'biz-xianhuo',
          'core-ma',
        ],
      },
      {
        id: 'dlg-tech-01-l2',
        speaker: '陈老板 (Chén lǎobǎn)',
        roleIt: 'Distributore componenti Huaqiangbei',
        simplified: '都有深圳本地现货！芯片是今年新批号，全新原装。',
        pinyin:
          'Dōu yǒu Shēnzhèn běndì xiànhuò! Xīnpiàn shì jīnnián xīn pīhào, quánxīn yuánzhuāng.',
        ipaStrict:
          '/tou̯˥ jou̯˨˩ ʂən˥ ʈʂən˥˩ pən˧˥ ti˥˩ ɕjɛn˥˩ xwo˥˩ | ɕin˥ pʰjɛn˥˩ ʂʅ˥˩ tɕin˥ njɛn˧˥ ɕin˥ pʰi˥ xɑu̯˥˩ | tɕʰɥɛn˧˥ ɕin˥ ɥɛn˧˥ ʈʂwɑŋ˥/',
        translationIt:
          'Entrambi disponibili qui a Shenzhen! I chip hanno Date Code recente di quest’anno, nuovi e 100% originali.',
        contextNoteIt:
          '"批号" (pīhào, Date Code / Lot Number, es. 26+ per anno 2026) garantisce che i componenti non si siano ossidati in magazzini umidi per anni, evitando difetti di saldatura in forno reflow.',
        lexicalItemIds: [
          'core-you',
          'biz-xianhuo',
          'tech-xinpian',
          'core-shi',
          'core-pi',
        ],
      },
      {
        id: 'dlg-tech-01-l3',
        speaker: 'Ing. Lorenzo',
        roleIt: 'Hardware Engineer',
        simplified: '太好了。五百颗的话，传感器单价是多少？',
        pinyin: 'Tài hǎo le. Wǔbǎi kē de huà, chuángǎnqì dānjià shì duōshao?',
        ipaStrict:
          '/tʰai̯˥˩ xɑu̯˨˩ lə | u˧˥ pai̯˨˩ kʰɤ˥ tə xwa˥˩ | ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ tan˥ tɕja˥˩ ʂʅ˥˩ two˥ ʂɑu̯/',
        translationIt:
          'Ottimo. Su cinquecento pezzi, qual è il prezzo unitario del sensore?',
        contextNoteIt:
          'Nei componenti elettronici il prezzo cambia drasticamente tra "拆包 / 散料" (nastro tagliato sotto le 500 unità) e "整盘" (bobina intera da 2.000–3.000 pezzi).',
        lexicalItemIds: [
          'core-bai',
          'tech-chuanganqi',
          'biz-danjia',
          'core-shi',
          'core-duoshao',
        ],
      },
      {
        id: 'dlg-tech-01-l4',
        speaker: '陈老板 (Chén lǎobǎn)',
        roleIt: 'Distributore componenti Huaqiangbei',
        simplified: '五百颗单价十二块。你们整份BOM表也可以发给我一站式配单。',
        pinyin:
          'Wǔbǎi kē dānjià shí’èr kuài. Nǐmen zhěng fèn BOM biǎo yě kěyǐ fā gěi wǒ yízhànshì pèidān.',
        ipaStrict:
          '/u˧˥ pai̯˨˩ kʰɤ˥ tan˥ tɕja˥˩ ʂʅ˧˥ ɚ˥˩ kʰwai̯˥˩ | ni˨˩ mən ʈʂəŋ˨˩ fən˥˩ pi ou̯ ɛm pjɑu̯˨˩ jɛ˧˥ kʰɤ˧˥ i˨˩ fa˥ kei̯˧˥ wo˨˩ i˧˥ ʈʂan˥˩ ʂʅ˥˩ pʰei̯˥˩ tan˥/',
        translationIt:
          'Per cinquecento pezzi il prezzo unitario è dodici yuan. Potete mandarmi anche l’intera distinta BOM per il kitting completo one-stop.',
        contextNoteIt:
          'L’espressione ibrida "BOM表" + "一站式配单" è il cuore operativo di Huaqiangbei: riduce decine di micro-acquisti a un’unica fornitura verificata.',
        lexicalItemIds: [
          'core-bai',
          'biz-danjia',
          'core-shi-num',
          'core-kuai',
          'core-keyi',
          'core-yi',
          'tech-peidan',
        ],
      },
      {
        id: 'dlg-tech-01-l5',
        speaker: 'Ing. Lorenzo',
        roleIt: 'Hardware Engineer',
        simplified: '可以，我现在发BOM表给你，下午给我配单报价。',
        pinyin:
          'Kěyǐ, wǒ xiànzài fā BOM biǎo gěi nǐ, xiàwǔ gěi wǒ pèidān bàojià.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩ | wo˨˩ ɕjɛn˥˩ tsai̯˥˩ fa˥ pi ou̯ ɛm pjɑu̯˨˩ kei̯˧˥ ni˨˩ | ɕja˥˩ u˨˩ kei̯˧˥ wo˨˩ pʰei̯˥˩ tan˥ pɑu̯˥˩ tɕja˥˩/',
        translationIt:
          'Perfetto, ti mando subito il file BOM così oggi pomeriggio mi mandi il preventivo del kit completo.',
        contextNoteIt:
          'I tempi di risposta a Huaqiangbei sono rapidissimi: una BOM da 40–60 righe viene normalmente quotata nell’arco di due o tre ore.',
        lexicalItemIds: ['core-keyi', 'tech-peidan', 'biz-baojia'],
      },
    ],
  },

  {
    id: 'dlg-tech-02-compatibility-battery-port',
    domain: 'tech',
    difficulty: 2,
    register: 'tech-hybrid',
    titleIt: 'Compatibilità tra scheda madre, batteria al litio e interfacce',
    locationIt: 'Nanshan Science Park (南山科技园) — Revisione tecnica in laboratorio R&D',
    summaryIt:
      'Durante il controllo di integrazione di un dispositivo portatile a Nanshan, il cliente verifica con l’ingegnere elettronico le porte sulla scheda madre (主板), la tensione e protezione della batteria al litio (锂电) e i requisiti di certificazione per la spedizione.',
    localPracticeNoteIt:
      'A Nanshan gli ingegneri vengono sempre chiamati "[Cognome] + 工" (gōng, abbreviazione di 工程师 gōngchéngshī). Nel parlato tecnico quotidiano sigle come Type-C, I2C, BMS e 3.7V si inseriscono direttamente nella frase cinese.',
    lexicalItemIds: [
      'core-kuai',
      'tech-zhuban',
      'tech-jiekou',
      'core-shi',
      'core-ma',
      'core-you',
      'core-liang',
      'core-ge',
      'tech-chuanganqi',
      'tech-lidian',
      'tech-dianchi',
      'core-mei',
      'core-keyi',
    ],
    lines: [
      {
        id: 'dlg-tech-02-l1',
        speaker: 'Giulia',
        roleIt: 'Product Engineer',
        simplified: '陈工，这块主板的充电接口是Type-C的吗？',
        pinyin: 'Chén gōng, zhè kuài zhǔbǎn de chōngdiàn jiēkǒu shì Type-C de ma?',
        ipaStrict:
          '/ʈʂʰən˧˥ kʊŋ˥ | ʈʂɤ˥˩ kʰwai̯˥˩ ʈʂu˧˥ pan˨˩ tə ʈʂʰʊŋ˥ tjɛn˥˩ tɕjɛ˥ kʰou̯˨˩ ʂʅ˥˩ tʰai̯pʰ sɿ tə ma/',
        translationIt:
          'Ingegner Chen, la porta di ricarica di questa scheda madre è di tipo USB Type-C?',
        contextNoteIt:
          'Nota l’uso di 块 (kuài) come classificatore tecnico naturale per schede PCB (这块主板) e il sandhi 3°+3° su 主板 (/ʈʂu˧˥ pan˨˩/).',
        lexicalItemIds: [
          'core-kuai',
          'tech-zhuban',
          'tech-jiekou',
          'core-shi',
          'core-ma',
        ],
      },
      {
        id: 'dlg-tech-02-l2',
        speaker: '陈工 (Chén gōng)',
        roleIt: 'Ingegnere progettista PCBA',
        simplified: '是的，支持快充。主板上还有两个传感器接口，可以直接连I2C。',
        pinyin:
          'Shì de, zhīchí kuàichōng. Zhǔbǎn shàng hái yǒu liǎng ge chuángǎnqì jiēkǒu, kěyǐ zhíjiē lián I2C.',
        ipaStrict:
          '/ʂʅ˥˩ tə | ʈʂʅ˥ ʈʂʰʅ˧˥ kʰwai̯˥˩ ʈʂʰʊŋ˥ | ʈʂu˧˥ pan˨˩ ʂɑŋ˥˩ xai̯˧˥ jou̯˨˩ ljɑŋ˨˩ kə ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ tɕjɛ˥ kʰou̯˨˩ | kʰɤ˧˥ i˨˩ ʈʂʅ˧˥ tɕjɛ˥ ljɛn˧˥ ai̯ tʰu sɿ/',
        translationIt:
          'Esatto, supporta la ricarica rapida. Sulla scheda madre ci sono anche due connettori per sensori collegabili direttamente via bus I2C.',
        contextNoteIt:
          '接口 copre sia il connettore fisico scheda-scheda o a cavo piatto flessibile sia il protocollo elettrico di comunicazione sulla scheda.',
        lexicalItemIds: [
          'core-shi',
          'tech-zhuban',
          'core-you',
          'core-liang',
          'core-ge',
          'tech-chuanganqi',
          'tech-jiekou',
          'core-keyi',
        ],
      },
      {
        id: 'dlg-tech-02-l3',
        speaker: 'Giulia',
        roleIt: 'Product Engineer',
        simplified: '好。配套的锂电带保护板吗？跟主板接口匹配吗？',
        pinyin:
          'Hǎo. Pèitào de lǐdiàn dài bǎohùbǎn ma? Gēn zhǔbǎn jiēkǒu pǐpèi ma?',
        ipaStrict:
          '/xɑu̯˨˩˦ | pʰei̯˥˩ tʰɑu̯˥˩ tə li˨˩ tjɛn˥˩ tai̯˥˩ pɑu̯˨˩ xu˥˩ pan˨˩ ma | kən˥ ʈʂu˧˥ pan˨˩ tɕjɛ˥ kʰou̯˨˩ pʰi˨˩ pʰei̯˥˩ ma/',
        translationIt:
          'Bene. La batteria al litio abbinata integra il circuito di protezione (BMS)? Ed è compatibile col connettore della scheda madre?',
        contextNoteIt:
          '"匹配" (pǐpèi, compatibile/accoppiato per passo dei pin, polarità e tensione) è il verbo tecnico chiave per evitare inversioni di polarità (+/–) frequenti nei connettori a due poli delle batterie campione.',
        lexicalItemIds: [
          'tech-lidian',
          'core-ma',
          'tech-zhuban',
          'tech-jiekou',
        ],
      },
      {
        id: 'dlg-tech-02-l4',
        speaker: '陈工 (Chén gōng)',
        roleIt: 'Ingegnere progettista PCBA',
        simplified: '完全匹配！这块电池自带过充保护，而且有UN38.3报告，空运没问题。',
        pinyin:
          'Wánquán pǐpèi! Zhè kuài diànchí zìdài guòchōng bǎohù, érqiě yǒu UN38.3 bàogào, kōngyùn méi wèntí.',
        ipaStrict:
          '/wan˧˥ tɕʰɥɛn˧˥ pʰi˨˩ pʰei̯˥˩ | ʈʂɤ˥˩ kʰwai̯˥˩ tjɛn˥˩ ʈʂʰʅ˧˥ tsɿ˥˩ tai̯˥˩ kwo˥˩ ʈʂʰʊŋ˥ pɑu̯˨˩ xu˥˩ | ɚ˧˥ tɕʰjɛ˨˩ jou̯˨˩ ju ɛn san pa tjɛn san pɑu̯˥˩ kɑu̯˥˩ | kʰʊŋ˥ yn˥˩ mei̯˧˥ wən˥˩ tʰi˧˥/',
        translationIt:
          'Pienamente compatibile! Questa batteria integra la protezione da sovraccarico e dispone già del certificato UN38.3, quindi nessun problema per il trasporto aereo.',
        contextNoteIt:
          'Senza certificato UN38.3 e MSDS validi nessun corriere da Shenzhen o Hong Kong può imbarcare per via aerea prototipi contenenti 电池 al litio.',
        lexicalItemIds: [
          'core-kuai',
          'tech-dianchi',
          'core-you',
          'core-mei',
        ],
      },
    ],
  },

  {
    id: 'dlg-tech-03-prototyping-smt-tooling',
    domain: 'tech',
    difficulty: 3,
    register: 'tech-hybrid',
    titleIt: 'Prototipazione rapida (dǎyàng), montaggio SMT e apertura stampo',
    locationIt: 'Bao’an (宝安西乡/沙井) — Stabilimento assemblaggio PCBA e stampaggio plastico',
    summaryIt:
      'Il team pianifica con la fabbrica di Bao’an venti schede prototipo (打样) assemblate su linea SMT (贴片), verifica la qualità della saldatura (焊接) dei connettori e fissa la sequenza verso apertura stampo (开模) e produzione di massa (量产).',
    localPracticeNoteIt:
      'Nello sviluppo hardware a Shenzhen non si avvia mai l’apertura dello stampo a iniezione (开模, investimento pesante e modifiche lente) finché il prototipo elettronico 打样 della 主板 non ha validato ingombri meccanici, dissipazione e posizione esatta degli 接口.',
    lexicalItemIds: [
      'core-yao',
      'core-shi-num',
      'core-kuai',
      'tech-zhuban',
      'tech-dayang',
      'tech-tiepian',
      'biz-jiaohuoqi',
      'core-duoshao',
      'tech-jiekou',
      'tech-hanjie',
      'biz-yangpin',
      'biz-fahuo',
      'core-mei',
      'core-pi',
      'core-ge',
      'tech-kaimo',
      'tech-liangchan',
      'core-keyi',
      'core-ma',
    ],
    lines: [
      {
        id: 'dlg-tech-03-l1',
        speaker: 'Paolo',
        roleIt: 'Hardware Project Lead',
        simplified: '王工，我们要先做二十块主板打样，包含SMT贴片。交货期要多少天？',
        pinyin:
          'Wáng gōng, wǒmen yào xiān zuò èrshí kuài zhǔbǎn dǎyàng, bāohán SMT tiēpiàn. Jiāohuòqī yào duōshao tiān?',
        ipaStrict:
          '/wɑŋ˧˥ kʊŋ˥ | wo˨˩ mən jɑu̯˥˩ ɕjɛn˥ tswo˥˩ ɚ˥˩ ʂʅ˧˥ kʰwai̯˥˩ ʈʂu˧˥ pan˨˩ ta˨˩ jɑŋ˥˩ | pɑu̯˥ xan˧˥ ɛs ɛm tʰi tʰjɛ˥ pʰjɛn˥˩ | tɕjɑu̯˥ xwo˥˩ tɕʰi˥ jɑu̯˥˩ two˥ ʂɑu̯ tʰjɛn˥/',
        translationIt:
          'Ingegner Wang, vogliamo realizzare prima una campionatura prototipale di venti schede madri comprensiva di montaggio SMT. Quanti giorni richiede la consegna?',
        contextNoteIt:
          'Specificare "包含SMT贴片" chiarisce che non si richiede solo il circuito stampato nudo (裸板), ma la scheda completa popolata e passata nel forno di rifusione.',
        lexicalItemIds: [
          'core-yao',
          'core-shi-num',
          'core-kuai',
          'tech-zhuban',
          'tech-dayang',
          'tech-tiepian',
          'biz-jiaohuoqi',
          'core-duoshao',
        ],
      },
      {
        id: 'dlg-tech-03-l2',
        speaker: '王工 (Wáng gōng)',
        roleIt: 'Responsabile linea SMT',
        simplified: '物料齐的话，PCB打样加贴片三天就可以发货。',
        pinyin:
          'Wùliào qí de huà, PCB dǎyàng jiā tiēpiàn sān tiān jiù kěyǐ fāhuò.',
        ipaStrict:
          '/u˥˩ ljɑu̯˥˩ tɕʰi˧˥ tə xwa˥˩ | pʰi sɿ pi ta˨˩ jɑŋ˥˩ tɕja˥ tʰjɛ˥ pʰjɛn˥˩ san˥ tʰjɛn˥ tɕjou̯˥˩ kʰɤ˧˥ i˨˩ fa˥ xwo˥˩/',
        translationIt:
          'Se tutti i componenti sono pronti, tra prototipazione PCB e montaggio SMT in tre giorni possiamo spedire.',
        contextNoteIt:
          '"物料齐" (wùliào qí = kit materiali completo) è la condizione decisiva: a Shenzhen tre giorni per PCB + SMT sono lo standard reale della "Shenzhen Speed".',
        lexicalItemIds: [
          'tech-dayang',
          'tech-tiepian',
          'core-keyi',
          'biz-fahuo',
        ],
      },
      {
        id: 'dlg-tech-03-l3',
        speaker: 'Paolo',
        roleIt: 'Hardware Project Lead',
        simplified: '太快了！注意接口位置的焊接要牢固，上次样品有点虚焊。',
        pinyin:
          'Tài kuài le! Zhùyì jiēkǒu wèizhi de hànjiē yào láogù, shàng cì yàngpǐn yǒudiǎn xūhàn.',
        ipaStrict:
          '/tʰai̯˥˩ kʰwai̯˥˩ lə | ʈʂu˥˩ i˥˩ tɕjɛ˥ kʰou̯˨˩ wei̯˥˩ ʈʂʅ tə xan˥˩ tɕjɛ˥ jɑu̯˥˩ lɑu̯˧˥ ku˥˩ | ʂɑŋ˥˩ tsʰɿ˥˩ jɑŋ˥˩ pʰin˨˩ jou̯˧˥ tjɛn˨˩ ɕy˥ xan˥˩/',
        translationIt:
          'Velocissimi! Fate attenzione che la saldatura nella zona del connettore sia ben solida: sul campione scorso c’era qualche saldatura fredda.',
        contextNoteIt:
          '"虚焊" (xūhàn, saldatura fredda o giunto meccanicamente debole sui piedini della presa Type-C) è una delle segnalazioni tecniche più utili da dare prima dell’avvio linea.',
        lexicalItemIds: [
          'tech-jiekou',
          'tech-hanjie',
          'core-yao',
          'biz-yangpin',
        ],
      },
      {
        id: 'dlg-tech-03-l4',
        speaker: '王工 (Wáng gōng)',
        roleIt: 'Responsabile linea SMT',
        simplified: '放心，这次我们会加强焊接检测。主板测试没问题就可以外壳开模吗？',
        pinyin:
          'Fàngxīn, zhè cì wǒmen huì jiāqiáng hànjiē jiǎncè. Zhǔbǎn cèshì méi wèntí jiù kěyǐ wàiké kāimú ma?',
        ipaStrict:
          '/fɑŋ˥˩ ɕin˥ | ʈʂɤ˥˩ tsʰɿ˥˩ wo˨˩ mən xwei̯˥˩ tɕja˥ tɕʰjɑŋ˧˥ xan˥˩ tɕjɛ˥ tɕjɛn˨˩ tsʰɤ˥˩ | ʈʂu˧˥ pan˨˩ tsʰɤ˥˩ ʂʅ˥˩ mei̯˧˥ wən˥˩ tʰi˧˥ tɕjou̯˥˩ kʰɤ˧˥ i˨˩ wai̯˥˩ kʰɤ˧˥ kʰai̯˥ mu˧˥ ma/',
        translationIt:
          'Stia tranquillo, stavolta rinforzeremo l’ispezione sulle saldature. Se i test sulla scheda madre vanno bene, potremo avviare lo stampo della scocca?',
        contextNoteIt:
          '"外壳开模" indica l’apertura dello stampo d’acciaio per l’involucro plastico esterno del prodotto.',
        lexicalItemIds: [
          'tech-hanjie',
          'tech-zhuban',
          'core-mei',
          'core-keyi',
          'tech-kaimo',
          'core-ma',
        ],
      },
      {
        id: 'dlg-tech-03-l5',
        speaker: 'Paolo',
        roleIt: 'Hardware Project Lead',
        simplified: '对，这批打样确认以后马上开模，下个月准备量产。',
        pinyin:
          'Duì, zhè pī dǎyàng quèrèn yǐhòu mǎshàng kāimú, xià ge yuè zhǔnbèi liàngchǎn.',
        ipaStrict:
          '/twei̯˥˩ | ʈʂɤ˥˩ pʰi˥ ta˨˩ jɑŋ˥˩ tɕʰɥɛ˥˩ ɻən˥˩ i˨˩ xou̯˥˩ ma˨˩ ʂɑŋ˥˩ kʰai̯˥ mu˧˥ | ɕja˥˩ kə ɥɛ˥˩ ʈʂwən˨˩ pei̯˥˩ ljɑŋ˥˩ ʈʂʰan˨˩˦/',
        translationIt:
          'Esatto: appena validato questo lotto di prototipi apriamo subito lo stampo e il mese prossimo prepariamo la produzione di massa.',
        contextNoteIt:
          'La progressione 打样 -> 开模 -> 量产 sintetizza l’intera roadmap industriale dal prototipo al mercato nelle fabbriche di Shenzhen.',
        lexicalItemIds: [
          'core-pi',
          'tech-dayang',
          'tech-kaimo',
          'core-ge',
          'tech-liangchan',
        ],
      },
    ],
  },

  {
    id: 'dlg-tech-04-qc-defects-rework',
    domain: 'tech',
    difficulty: 3,
    register: 'standard',
    titleIt: 'Controllo qualità (zhìjiǎn) e gestione dei pezzi difettosi (NG)',
    locationIt: 'Longhua (龙华) — Reparto ispezione finale prima della spedizione',
    summaryIt:
      'Durante l’ispezione pre-spedizione su un lotto di cinquecento dispositivi a Longhua emergono quattordici unità non conformi (不良品); il buyer chiede l’analisi della causa radice, la rilavorazione completa e un secondo controllo prima di autorizzare spedizione e saldo.',
    localPracticeNoteIt:
      'Nelle fabbriche di Longhua e Bao’an non si contesta mai un difetto in modo emotivo: si citano i numeri esatti del report 质检, si confronta il pezzo col 样品 firmato (封样) e si chiede "返工" (fǎngōng, rework) o sostituzione 1:1 prima del rilascio del lotto.',
    lexicalItemIds: [
      'core-pi',
      'core-bai',
      'core-jian',
      'tech-zhijian',
      'core-you',
      'core-mei',
      'tech-buliangpin',
      'core-ma',
      'core-yi',
      'core-shi-num',
      'core-ge',
      'core-shi',
      'tech-xinpian',
      'tech-hanjie',
      'tech-chuanganqi',
      'biz-yangpin',
      'core-bu',
      'biz-fahuo',
      'biz-fukuan',
      'core-keyi',
    ],
    lines: [
      {
        id: 'dlg-tech-04-l1',
        speaker: 'Federico',
        roleIt: 'Quality & Sourcing Manager',
        simplified: '赵主管，这批五百件产品质检做完了吗？有没有不良品？',
        pinyin:
          'Zhào zhǔguǎn, zhè pī wǔbǎi jiàn chǎnpǐn zhìjiǎn zuòwán le ma? Yǒu méiyǒu bùliángpǐn?',
        ipaStrict:
          '/ʈʂɑu̯˥˩ ʈʂu˧˥ kwan˨˩ | ʈʂɤ˥˩ pʰi˥ u˧˥ pai̯˨˩ tɕjɛn˥˩ ʈʂʰan˧˥ pʰin˨˩ ʈʂʅ˥˩ tɕjɛn˨˩ tswo˥˩ wan˧˥ lə ma | jou̯˨˩ mei̯˧˥ jou̯˨˩ pu˥˩ ljɑŋ˧˥ pʰin˨˩˦/',
        translationIt:
          'Responsabile Zhao, è terminato il controllo qualità su questo lotto da cinquecento pezzi? Ci sono unità difettose?',
        contextNoteIt:
          'La forma interrogativa affermativo-negativa "有没有…？" (yǒu méiyǒu, "c’è o non c’è?") equivale a "有…吗？" ed è frequentissima nelle verifiche tecniche in reparto.',
        lexicalItemIds: [
          'core-pi',
          'core-bai',
          'core-jian',
          'tech-zhijian',
          'core-ma',
          'core-you',
          'core-mei',
          'tech-buliangpin',
        ],
      },
      {
        id: 'dlg-tech-04-l2',
        speaker: '赵主管 (Zhào zhǔguǎn)',
        roleIt: 'Supervisore controllo qualità (QC)',
        simplified: '全检做完了，发现了十四个不良品。主要是芯片引脚焊接不良。',
        pinyin:
          'Quánjiǎn zuòwán le, fāxiànle shísì ge bùliángpǐn. Zhǔyào shì xīnpiàn yǐnjiǎo hànjiē bùliáng.',
        ipaStrict:
          '/tɕʰɥɛn˧˥ tɕjɛn˨˩ tswo˥˩ wan˧˥ lə | fa˥ ɕjɛn˥˩ lə ʂʅ˧˥ sɿ˥˩ kə pu˥˩ ljɑŋ˧˥ pʰin˨˩ | ʈʂu˨˩ jɑu̯˥˩ ʂʅ˥˩ ɕin˥ pʰjɛn˥˩ in˧˥ tɕjɑu̯˨˩ xan˥˩ tɕjɛ˥ pu˥˩ ljɑŋ˧˥/',
        translationIt:
          'L’ispezione al 100% è conclusa: abbiamo riscontrato quattordici pezzi difettosi. Si tratta soprattutto di saldature difettose sui pin del chip.',
        contextNoteIt:
          '"全检" (quánjiǎn, controllo integrale su ogni singolo pezzo) offre garanzie molto superiori al semplice campionamento statistico (抽检) sui primi lotti industriali.',
        lexicalItemIds: [
          'core-shi-num',
          'core-ge',
          'tech-buliangpin',
          'core-shi',
          'tech-xinpian',
          'tech-hanjie',
          'core-bu',
        ],
      },
      {
        id: 'dlg-tech-04-l3',
        speaker: 'Federico',
        roleIt: 'Quality & Sourcing Manager',
        simplified: '传感器的数据也跟确认的样品不一样。这十四个不良品不能发货。',
        pinyin:
          'Chuángǎnqì de shùjù yě gēn quèrèn de yàngpǐn bù yíyàng. Zhè shísì ge bùliángpǐn bù néng fāhuò.',
        ipaStrict:
          '/ʈʂʰwan˧˥ kan˨˩ tɕʰi˥˩ tə ʂu˥˩ tɕy˥˩ jɛ˨˩ kən˥ tɕʰɥɛ˥˩ ɻən˥˩ tə jɑŋ˥˩ pʰin˨˩ pu˥˩ i˧˥ jɑŋ˥˩ | ʈʂɤ˥˩ ʂʅ˧˥ sɿ˥˩ kə pu˥˩ ljɑŋ˧˥ pʰin˨˩ pu˥˩ nəŋ˧˥ fa˥ xwo˥˩/',
        translationIt:
          'Anche le letture del sensore differiscono dal campione approvato. Questi quattordici pezzi non conformi non possono essere spediti.',
        contextNoteIt:
          'Richiamare la difformità rispetto al "确认的样品" (campione approvato di riferimento) fornisce una base oggettiva immediata per pretendere la correzione gratuita.',
        lexicalItemIds: [
          'tech-chuanganqi',
          'biz-yangpin',
          'core-bu',
          'core-yi',
          'core-shi-num',
          'core-ge',
          'tech-buliangpin',
          'biz-fahuo',
        ],
      },
      {
        id: 'dlg-tech-04-l4',
        speaker: '赵主管 (Zhào zhǔguǎn)',
        roleIt: 'Supervisore controllo qualità (QC)',
        simplified: '明白！我们今天重新焊接返工，明天再做一次质检。',
        pinyin:
          'Míngbai! Wǒmen jīntiān chóngxīn hànjiē fǎngōng, míngtiān zài zuò yí cì zhìjiǎn.',
        ipaStrict:
          '/miŋ˧˥ pai̯ | wo˨˩ mən tɕin˥ tʰjɛn˥ ʈʂʰʊŋ˧˥ ɕin˥ xan˥˩ tɕjɛ˥ fan˨˩ kʊŋ˥ | miŋ˧˥ tʰjɛn˥ tsai̯˥˩ tswo˥˩ i˧˥ tsʰɿ˥˩ ʈʂʅ˥˩ tɕjɛn˨˩˦/',
        translationIt:
          'Chiarissimo! Oggi stesso rifacciamo la saldatura e la rilavorazione, e domani eseguiamo una nuova ispezione qualità.',
        contextNoteIt:
          '"返工" (fǎngōng, rilavorazione in linea) seguito da re-inspection (复检 / 再做一次质检) è la procedura corretta per riportare il lotto al 100% di conformità.',
        lexicalItemIds: ['tech-hanjie', 'core-yi', 'tech-zhijian'],
      },
      {
        id: 'dlg-tech-04-l5',
        speaker: 'Federico',
        roleIt: 'Quality & Sourcing Manager',
        simplified: '可以。明天质检全部合格以后，我们马上付款发货。',
        pinyin:
          'Kěyǐ. Míngtiān zhìjiǎn quánbù hégé yǐhòu, wǒmen mǎshàng fùkuǎn fāhuò.',
        ipaStrict:
          '/kʰɤ˧˥ i˨˩˦ | miŋ˧˥ tʰjɛn˥ ʈʂʅ˥˩ tɕjɛn˨˩ tɕʰɥɛn˧˥ pu˥˩ xɤ˧˥ kɤ˧˥ i˨˩ xou̯˥˩ | wo˨˩ mən ma˨˩ ʂɑŋ˥˩ fu˥˩ kʰwan˨˩ fa˥ xwo˥˩/',
        translationIt:
          'Va bene. Domani, non appena il controllo qualità sarà interamente conforme, procederemo subito al pagamento e alla spedizione.',
        contextNoteIt:
          'Chiudere confermando la prontezza del pagamento immediato (马上付款) appena risolte le non conformità mantiene il rapporto collaborativo e velocizza la rilavorazione.',
        lexicalItemIds: [
          'core-keyi',
          'tech-zhijian',
          'biz-fukuan',
          'biz-fahuo',
        ],
      },
    ],
  },
];

/** Dialoghi filtrati per il settore Ristorazione & Alimentare (`food`). */
export const foodDialogues: readonly DialogueScenario[] = dialogues.filter(
  (scenario) => scenario.domain === 'food',
);

/** Dialoghi filtrati per il settore Compravendita & Sourcing (`business`). */
export const businessDialogues: readonly DialogueScenario[] = dialogues.filter(
  (scenario) => scenario.domain === 'business',
);

/** Dialoghi filtrati per il settore Tech, Hardware & Huaqiangbei (`tech`). */
export const techDialogues: readonly DialogueScenario[] = dialogues.filter(
  (scenario) => scenario.domain === 'tech',
);

/** Selettore per ottenere gli scenari dialogici di uno specifico settore. */
export function getDialoguesBySector(
  sector: DialogueSector,
): readonly DialogueScenario[] {
  return dialogues.filter((scenario) => scenario.domain === sector);
}

export const DIALOGUES = dialogues;
export default dialogues;
