import { splitSyllables, toneOf } from './pinyin';

/** Pinyin colorato per tono. Il diacritico resta il segnale principale. */
export function ToneText({ pinyin, numeric }: { pinyin: string; numeric?: string }) {
  const syllables = numeric ? splitSyllables(pinyin, numeric) : null;

  if (!syllables) {
    const single = !/\s/.test(pinyin.trim()) && !numeric;
    return (
      <span className={single ? `tone-${toneOf(pinyin)}` : undefined} lang="zh-Latn-pinyin">
        {pinyin}
      </span>
    );
  }

  return (
    <span className="syllables" lang="zh-Latn-pinyin">
      {syllables.map((syllable, i) => (
        <span key={i} className={`tone-${syllable.tone}`}>
          {syllable.text}
        </span>
      ))}
    </span>
  );
}

/** Aggiunge le barre solo se la trascrizione non ha già i delimitatori. */
export function formatIpa(ipa: string): string {
  const text = ipa.trim();
  return /^[/[]/.test(text) ? text : `/${text}/`;
}
