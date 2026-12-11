# Hànyǔ Lab

Web app mobile-first per imparare il cinese mandarino partendo da zero, in italiano.
Il lessico è orientato a chi vive o lavora a Shenzhen: cibo (`food`), compravendita
(`business`), elettronica e hardware (`tech`), più un nucleo di base (`core`).

## Obiettivi

- **Pronuncia prima di tutto:** ogni parola ha Pinyin e IPA stretta, con i sandhi tonali resi espliciti.
- **Caratteri spiegati:** scomposizione per radicali, numero di tratti e nota semantica.
- **Contesto reale:** note d'uso ed esempi legati a situazioni di Shenzhen.
- **Studio ovunque:** installabile come app e utilizzabile senza rete.

L'interfaccia usa una palette essenziale: carta `#FAF8F5`, inchiostro `#18181B`, rosso `#C83E37`.

## Requisiti

- Node.js `^22.12.0`, `^24.0.0` oppure `26` e successive
- npm

## Avvio

```bash
git clone https://github.com/wotoarchive-cmyk/learn-chinese.git
cd learn-chinese
npm install
npm run dev
```

Il server di sviluppo stampa l'indirizzo locale (di norma `http://localhost:5173`).

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Server di sviluppo Vite |
| `npm run build` | Controllo dei tipi (`tsc -b`) e build in `dist/` |
| `npm run preview` | Serve la build di `dist/` |
| `npm run typecheck` | Controllo dei tipi senza produrre file |
| `npm test` | Suite di test (Vitest) |

Il `tsconfig.json` in radice contiene solo riferimenti. Per controllare il solo codice
dell'app:

```bash
npx tsc -p tsconfig.app.json --noEmit
```

Il Service Worker è registrato solo nella build di produzione: per provare l'uso offline
servono `npm run build` e `npm run preview`.

## Sezioni dell'app

La navigazione è basata sull'hash dell'indirizzo, quindi il tasto Indietro funziona.

### Dizionario (`#/dizionario`)

Ricerca in stile Jisho su 63 voci:

- carattere, Pinyin (con toni, senza toni o numerico), significato in italiano o in inglese;
- radicale, scrivendone il segno o il significato, oppure scegliendolo dall'elenco;
- filtro per dominio e scheda di dettaglio con audio, scomposizione, nota d'uso ed esempi.

### Laboratorio fonetico (`#/fonetica`)

- **Sandhi:** simulatore che mostra come cambiano i toni in una frase.
- **Sibilanti:** affricate e fricative a confronto per luogo di articolazione, coppie con e senza aspirazione.
- **Griglia:** tabella iniziali × finali del mandarino con trascrizione IPA.

### Esercizi (`#/esercizi`)

- **Coppie Minime Audio:** riconoscimento di toni e consonanti.
- **Costruttore di Radicali:** composizione dei caratteri.
- **Matrice Sintattica Operativa:** schemi di frase d'uso quotidiano.
- **Ripetizione spaziata (SRS):** algoritmo SM-2 adattato, con coda di ripasso giornaliera.
- **Backup:** esportazione e importazione dei progressi in un file JSON.

## Architettura

React, TypeScript, Vite, Tailwind CSS e Vitest. Nessun backend: tutti i contenuti sono
inclusi nell'app.

```text
src/
  App.tsx           navigazione tra le sezioni
  components/
    Dictionary/     ricerca, radicali, schede delle voci
    PhoneticsLab/   sandhi, sibilanti, griglia
    Drills/         esercizi e ripasso
  hooks/
    useSpeech.ts    sintesi vocale condivisa
    useSRS.ts       ripetizione spaziata e backup
  data/             lessico, fonemi, lezioni, dialoghi
  types/            contratti dei dati
public/             sw.js, manifest, icona
build/precache.ts   elenco dei file da salvare per l'offline
```

Il Dizionario fa parte del bundle principale. Laboratorio ed Esercizi sono caricati alla
prima apertura.

`src/data/dialogues.ts` contiene 12 mini-dialoghi di Shenzhen (56 battute) che coprono
tutte le voci del lessico. Per ora sono solo dati: nessuna schermata li mostra.

### Audio

L'audio usa la Web Speech API del browser con voce `zh-CN` a due velocità, `0.7×` e
`1.0×`. Il pulsante resta evidenziato finché la voce parla; se il browser non segnala
l'inizio o la fine, l'app interroga direttamente il motore vocale.

### Uso offline

All'installazione il Service Worker salva l'intera build, comprese le sezioni non ancora
aperte. L'elenco dei file viene scritto in `sw.js` a ogni `npm run build`, con una
versione legata al contenuto.

## Limiti noti

- **Voce cinese:** dipende dal dispositivo. Senza una voce `zh-CN` installata la pronuncia
  può essere sbagliata o l'audio può mancare. Alcune voci sono disponibili solo online.
- **Caratteri polifoni:** la sintesi vocale può scegliere una lettura diversa da quella
  indicata (per esempio per 炸, 便 o 模). Fa fede il Pinyin scritto.
- **Font:** i font di Google vengono salvati solo man mano che servono. Offline, un
  carattere mai visualizzato può apparire con il font di sistema.
- **Progressi:** restano nel `localStorage` di quel browser (`hanyu-lab:srs:v1`). Non c'è
  sincronizzazione: cancellare i dati del sito li elimina, salvo backup JSON.
- **Aggiornamenti:** una nuova versione subentra dopo che tutte le finestre dell'app sono
  state chiuse.
- **Icona su iOS:** `apple-touch-icon` è un SVG, che iOS non usa; serve un PNG.
- **Contenuti:** radicali, numero di tratti, IPA e dialoghi non sono stati verificati
  contro una fonte esterna (per esempio Unihan) o da un madrelingua.
- **Pronuncia di chi studia:** l'app non ascolta e non valuta la voce.
