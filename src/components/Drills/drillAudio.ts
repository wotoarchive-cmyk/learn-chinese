import { useCallback } from 'react';
import { useSpeech, type SpeechRate, type SpeechStatus } from '../../hooks/useSpeech';

export type DrillSpeechRate = SpeechRate;
export type DrillSpeechStatus = SpeechStatus;

/**
 * Audio dei drill attivi: adattatore sulla sintesi vocale condivisa
 * (`zh-CN`, 0.7× e 1.0×) con l'API a "tag" usata dai componenti Drills.
 */
export function useDrillSpeech() {
  const { speak: speakShared, stop, status, speakingKey } = useSpeech();

  const speak = useCallback(
    (text: string, rate: DrillSpeechRate = 1, tag: string = 'default') => speakShared(text, rate, tag),
    [speakShared],
  );

  return { speak, stop, status, speakingTag: speakingKey };
}
