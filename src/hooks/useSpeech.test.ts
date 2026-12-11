import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GIVE_UP_MS, START_FALLBACK_MS, VOICES_TIMEOUT_MS, trackUtterance, watchVoices } from './useSpeech';

const voice = (lang: string) => ({ lang, localService: true }) as SpeechSynthesisVoice;

function fakeSynth(initial: SpeechSynthesisVoice[] = []) {
  const listeners = new Set<() => void>();
  const synth = {
    voices: initial,
    listeners,
    getVoices: () => synth.voices,
    addEventListener: (_: 'voiceschanged', fn: () => void) => void listeners.add(fn),
    removeEventListener: (_: 'voiceschanged', fn: () => void) => void listeners.delete(fn),
    /** Simula l'arrivo asincrono della lista. */
    load(voices: SpeechSynthesisVoice[]) {
      synth.voices = voices;
      listeners.forEach((fn) => fn());
    },
  };
  return synth;
}

describe('watchVoices', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('riporta subito la voce cinese già caricata', () => {
    const zh = voice('zh-CN');
    const onChange = vi.fn();
    watchVoices(fakeSynth([zh]), onChange);
    expect(onChange).toHaveBeenLastCalledWith(zh, 'ready');
  });

  it('non dichiara "nessuna voce" mentre la lista sta ancora arrivando', () => {
    const synth = fakeSynth();
    const onChange = vi.fn();
    watchVoices(synth, onChange);
    vi.advanceTimersByTime(VOICES_TIMEOUT_MS - 1);
    expect(onChange).not.toHaveBeenCalled();
    synth.load([voice('zh-CN')]);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 'ready');
  });

  it('se la lista resta vuota, dopo l’attesa segnala che la voce manca', () => {
    const onChange = vi.fn();
    watchVoices(fakeSynth(), onChange);
    vi.advanceTimersByTime(VOICES_TIMEOUT_MS);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(null, 'no-voice');
  });

  it('con sole voci non mandarine segnala che la voce manca', () => {
    const onChange = vi.fn();
    watchVoices(fakeSynth([voice('it-IT'), voice('zh-HK')]), onChange);
    expect(onChange).toHaveBeenLastCalledWith(null, 'no-voice');
  });

  it('trova la voce anche se il browser non emette voiceschanged', () => {
    const synth = fakeSynth();
    const onChange = vi.fn();
    watchVoices(synth, onChange);
    synth.voices = [voice('zh-CN')];
    vi.advanceTimersByTime(VOICES_TIMEOUT_MS);
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), 'ready');
  });

  it('allo smontaggio stacca listener e timer', () => {
    const synth = fakeSynth();
    const onChange = vi.fn();
    watchVoices(synth, onChange)();
    vi.advanceTimersByTime(VOICES_TIMEOUT_MS);
    expect(synth.listeners.size).toBe(0);
    expect(onChange).not.toHaveBeenCalled();
  });
});

function setup() {
  const synth = { speaking: false, pending: true };
  const utterance: {
    onstart: (() => void) | null;
    onend: (() => void) | null;
    onerror: (() => void) | null;
  } = { onstart: null, onend: null, onerror: null };
  const onStart = vi.fn();
  const onDone = vi.fn();
  const release = trackUtterance(synth, utterance, { onStart, onDone });
  return { synth, utterance, onStart, onDone, release };
}

describe('trackUtterance', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('non segnala nulla prima che la voce parta', () => {
    const { onStart } = setup();
    vi.advanceTimersByTime(START_FALLBACK_MS - 1);
    expect(onStart).not.toHaveBeenCalled();
  });

  it('segnala l’avvio su onstart e la fine su onend', () => {
    const { synth, utterance, onStart, onDone } = setup();
    synth.speaking = true;
    synth.pending = false;
    utterance.onstart?.();
    expect(onStart).toHaveBeenCalledTimes(1);
    utterance.onend?.();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('chiude su onerror senza aver mai acceso il pulsante', () => {
    const { utterance, onStart, onDone } = setup();
    utterance.onerror?.();
    expect(onStart).not.toHaveBeenCalled();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('se onstart non arriva ma il motore sta parlando, accende dopo l’attesa', () => {
    const { synth, onStart, onDone } = setup();
    synth.speaking = true;
    synth.pending = false;
    vi.advanceTimersByTime(START_FALLBACK_MS);
    expect(onStart).toHaveBeenCalledTimes(1);
    synth.speaking = false;
    vi.advanceTimersByTime(500);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('resta spento finché l’audio è in coda su un dispositivo lento', () => {
    const { synth, utterance, onStart, onDone } = setup();
    vi.advanceTimersByTime(START_FALLBACK_MS + 1000);
    expect(onStart).not.toHaveBeenCalled();
    expect(onDone).not.toHaveBeenCalled();
    synth.speaking = true;
    synth.pending = false;
    utterance.onstart?.();
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('rinuncia se il motore non fa nulla', () => {
    const { synth, onStart, onDone } = setup();
    synth.pending = false;
    vi.advanceTimersByTime(START_FALLBACK_MS);
    expect(onStart).not.toHaveBeenCalled();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('rinuncia se l’audio resta in coda troppo a lungo', () => {
    const { onStart, onDone } = setup();
    vi.advanceTimersByTime(GIVE_UP_MS + 500);
    expect(onStart).not.toHaveBeenCalled();
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('spegne il pulsante se onend non arriva mai', () => {
    const { synth, utterance, onDone } = setup();
    synth.speaking = true;
    synth.pending = false;
    utterance.onstart?.();
    vi.advanceTimersByTime(2000);
    expect(onDone).not.toHaveBeenCalled();
    synth.speaking = false;
    vi.advanceTimersByTime(500);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('dopo il rilascio ignora eventi tardivi e timer', () => {
    const { synth, utterance, onStart, onDone, release } = setup();
    release();
    synth.speaking = true;
    utterance.onstart?.();
    utterance.onend?.();
    vi.advanceTimersByTime(GIVE_UP_MS * 2);
    expect(onStart).not.toHaveBeenCalled();
    expect(onDone).not.toHaveBeenCalled();
  });
});
