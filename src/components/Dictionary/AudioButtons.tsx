import { Volume2 } from 'lucide-react';
import { SPEECH_RATES, type SpeechApi } from '../../hooks/useSpeech';

interface AudioButtonsProps {
  text: string;
  speech: SpeechApi;
}

export function AudioButtons({ text, speech }: AudioButtonsProps) {
  return (
    <div className="audio">
      <Volume2 className="audio-icon" aria-hidden="true" />
      {SPEECH_RATES.map(({ rate, label, nameIt }) => {
        const key = `${text}@${rate}`;
        return (
          <button
            key={rate}
            type="button"
            className="audio-rate"
            disabled={!speech.supported}
            aria-pressed={speech.speakingKey === key}
            onClick={() => speech.speak(text, rate, key)}
            aria-label={`Ascolta ${text} a velocità ${nameIt}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
