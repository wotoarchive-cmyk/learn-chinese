import { useCallback, useEffect, useState } from 'react';

/**
 * Sintesi vocale condivisa da tutta l'app (Laboratorio, Dizionario, Esercizi).
 * Voce `zh-CN`, due sole velocità: 0.7× (studio) e 1.0× (naturale).
 */
export type SpeechRate = 0.7 | 1;

export const SPEECH_RATES: readonly { rate: SpeechRate; label: string; nameIt: string }[] = [
  { rate: 0.7, label: '0.7×', nameIt: 'lenta' },
  { rate: 1, label: '1.0×', nameIt: 'normale' },
];

/** `no-voice`: API presente ma nessuna voce cinese installata (il browser userà la predefinita). */
export type SpeechStatus = 'ready' | 'no-voice' | 'unsupported';

export interface SpeechApi {
  /** `false` se il browser non espone la Web Speech API. */
  supported: boolean;
  status: SpeechStatus;
  /** Voce cinese scelta, `null` se il sistema non ne ha. */
  voice: SpeechSynthesisVoice | null;
  /** Chiave dell'audio in riproduzione (per evidenziare il pulsante). */
  speakingKey: string | null;
  speak: (text: string, rate: SpeechRate, key?: string) => void;
  stop: () => void;
}

const hasSpeechApi =
  typeof window !== 'undefined' &&
  'speechSynthesis' in window &&
  typeof SpeechSynthesisUtterance !== 'undefined';

/** Preferisce zh-CN locale, poi zh-CN, poi altro mandarino (mai cantonese). */
export function pickChineseVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const norm = (l: string) => l.toLowerCase().replace('_', '-');
  const mandarin = (l: string) => l.startsWith('zh') && !l.includes('hk') && !l.includes('yue');
  return (
    voices.find((v) => norm(v.lang) === 'zh-cn' && v.localService) ??
    voices.find((v) => norm(v.lang) === 'zh-cn') ??
    voices.find((v) => mandarin(norm(v.lang))) ??
    null
  );
}

/** Attesa massima della lista voci prima di dichiarare che quella cinese manca. */
export const VOICES_TIMEOUT_MS = 2000;

export interface VoiceSource {
  getVoices(): SpeechSynthesisVoice[];
  addEventListener(type: 'voiceschanged', listener: () => void): void;
  removeEventListener(type: 'voiceschanged', listener: () => void): void;
}

/**
 * Cerca la voce cinese e segue gli aggiornamenti della lista. Le voci arrivano
 * in modo asincrono: finché la lista è vuota non si conclude nulla, ma se resta
 * vuota la voce va considerata assente. Restituisce la funzione di pulizia.
 */
export function watchVoices(
  synth: VoiceSource,
  onChange: (voice: SpeechSynthesisVoice | null, status: 'ready' | 'no-voice') => void,
): () => void {
  const report = () => {
    const picked = pickChineseVoice(synth.getVoices());
    onChange(picked, picked ? 'ready' : 'no-voice');
  };
  const update = () => {
    if (synth.getVoices().length > 0) report();
  };
  const timer = setTimeout(report, VOICES_TIMEOUT_MS);
  update();
  synth.addEventListener('voiceschanged', update);
  return () => {
    clearTimeout(timer);
    synth.removeEventListener('voiceschanged', update);
  };
}

/** Dopo quanto, senza `onstart`, si interroga direttamente il motore vocale. */
export const START_FALLBACK_MS = 1500;
/** Dopo quanto si rinuncia a un audio che resta in coda senza partire. */
export const GIVE_UP_MS = 10_000;
const POLL_MS = 250;

type Listener<E> = ((event: E) => unknown) | null;

/**
 * Segue una frase dal `speak()` alla fine. `onStart` scatta solo quando la voce
 * parte davvero; `onDone` alla fine, per errore o per abbandono. Alcuni browser
 * non emettono `onstart` o `onend`: in quel caso fa fede lo stato di `synth`.
 * Restituisce una funzione che stacca il tutto senza chiamare più nulla.
 */
export function trackUtterance<S, N, R>(
  synth: { readonly speaking: boolean; readonly pending: boolean },
  utterance: { onstart: Listener<S>; onend: Listener<N>; onerror: Listener<R> },
  { onStart, onDone }: { onStart: () => void; onDone: () => void },
): () => void {
  let started = false;
  let closed = false;
  let waited = START_FALLBACK_MS;
  let timer: ReturnType<typeof setTimeout>;

  const release = () => {
    closed = true;
    clearTimeout(timer);
    utterance.onstart = utterance.onend = utterance.onerror = null;
  };
  const start = () => {
    if (closed || started) return;
    started = true;
    onStart();
  };
  const done = () => {
    if (closed) return;
    release();
    onDone();
  };
  const check = () => {
    const idle = !synth.speaking && !synth.pending;
    if (idle || (!started && waited >= GIVE_UP_MS)) return done();
    if (synth.speaking && !synth.pending) start();
    waited += POLL_MS;
    timer = setTimeout(check, POLL_MS);
  };

  utterance.onstart = start;
  utterance.onend = done;
  utterance.onerror = done;
  timer = setTimeout(check, START_FALLBACK_MS);
  return release;
}

/**
 * Il motore vocale è uno solo per tutta la pagina: chiudere qui la frase
 * precedente spegne il suo pulsante anche se appartiene a un altro componente.
 */
let finishCurrent: (() => void) | null = null;

export function useSpeech(): SpeechApi {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [status, setStatus] = useState<SpeechStatus>(hasSpeechApi ? 'ready' : 'unsupported');
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  useEffect(() => {
    if (!hasSpeechApi) return;
    const synth = window.speechSynthesis;
    const unwatch = watchVoices(synth, (picked, next) => {
      setVoice(picked);
      setStatus(next);
    });
    return () => {
      unwatch();
      finishCurrent?.();
      synth.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (!hasSpeechApi) return;
    finishCurrent?.();
    window.speechSynthesis.cancel();
  }, []);

  const speak = useCallback(
    (text: string, rate: SpeechRate, key?: string) => {
      if (!hasSpeechApi || !text.trim()) return;
      const synth = window.speechSynthesis;
      finishCurrent?.();
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = rate;
      if (voice) u.voice = voice;
      const k = key ?? `${text}@${rate}`;
      const clear = () => {
        finishCurrent = null;
        setSpeakingKey((cur) => (cur === k ? null : cur));
      };
      const release = trackUtterance(synth, u, {
        onStart: () => setSpeakingKey(k),
        onDone: clear,
      });
      finishCurrent = () => {
        release();
        clear();
      };
      synth.speak(u);
    },
    [voice],
  );

  return { supported: hasSpeechApi, status, voice, speakingKey, speak, stop };
}
