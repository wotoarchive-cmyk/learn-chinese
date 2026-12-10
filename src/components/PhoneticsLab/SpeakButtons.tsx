import { Snail, Volume2 } from 'lucide-react';
import type { SpeechApi, SpeechRate } from './useSpeech';

interface SpeakButtonsProps {
  speech: SpeechApi;
  text: string;
  /** Nome accessibile di ciò che viene pronunciato, es. "zhī". */
  label: string;
  size?: 'sm' | 'md';
}

const RATES: { rate: SpeechRate; icon: typeof Snail; text: string; aria: string }[] = [
  { rate: 0.7, icon: Snail, text: '0.7×', aria: 'lento' },
  { rate: 1, icon: Volume2, text: '1.0×', aria: 'velocità normale' },
];

/** Coppia di pulsanti di ascolto: lento (0.7×) e normale (1.0×). */
export function SpeakButtons({ speech, text, label, size = 'md' }: SpeakButtonsProps) {
  if (!speech.supported) return null;
  const pad = size === 'sm' ? 'h-8 px-2 text-xs gap-1' : 'h-10 px-3 text-sm gap-1.5';
  return (
    <div className="inline-flex shrink-0 overflow-hidden rounded-full border border-line bg-surface">
      {RATES.map(({ rate, icon: Icon, text: t, aria }, i) => {
        const key = `${text}@${rate}`;
        const active = speech.speakingKey === key;
        return (
          <button
            key={rate}
            type="button"
            onClick={() => speech.speak(text, rate, key)}
            aria-label={`Ascolta ${label}, ${aria}`}
            className={`inline-flex items-center ${pad} font-bold transition-colors ${
              i > 0 ? 'border-l border-line' : ''
            } ${active ? 'bg-accent text-surface' : 'text-ink hover:bg-accent-soft'}`}
          >
            <Icon aria-hidden size={size === 'sm' ? 14 : 16} />
            {t}
          </button>
        );
      })}
    </div>
  );
}
