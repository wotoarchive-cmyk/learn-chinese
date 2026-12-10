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

export function useSpeech(): SpeechApi {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [status, setStatus] = useState<SpeechStatus>(hasSpeechApi ? 'ready' : 'unsupported');
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);

  useEffect(() => {
    if (!hasSpeechApi) return;
    const synth = window.speechSynthesis;
    const update = () => {
      const voices = synth.getVoices();
      // Lista vuota = voci non ancora caricate: aspetta `voiceschanged`.
      if (voices.length === 0) return;
      const picked = pickChineseVoice(voices);
      setVoice(picked);
      setStatus(picked ? 'ready' : 'no-voice');
    };
    update();
    synth.addEventListener('voiceschanged', update);
    return () => {
      synth.removeEventListener('voiceschanged', update);
      synth.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (!hasSpeechApi) return;
    window.speechSynthesis.cancel();
    setSpeakingKey(null);
  }, []);

  const speak = useCallback(
    (text: string, rate: SpeechRate, key?: string) => {
      if (!hasSpeechApi || !text.trim()) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = rate;
      if (voice) u.voice = voice;
      const k = key ?? `${text}@${rate}`;
      const clear = () => setSpeakingKey((cur) => (cur === k ? null : cur));
      u.onend = clear;
      u.onerror = clear;
      setSpeakingKey(k);
      synth.speak(u);
    },
    [voice],
  );

  return { supported: hasSpeechApi, status, voice, speakingKey, speak, stop };
}
