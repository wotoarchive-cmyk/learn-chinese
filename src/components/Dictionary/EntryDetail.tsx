import { useState } from 'react';
import type { LexicalItem } from '../../types/curriculum';
import { AudioButtons } from './AudioButtons';
import { DOMAINS } from './Seal';
import { ToneText, formatIpa } from './ToneText';
import type { SpeechApi } from '../../hooks/useSpeech';

const REGISTERS: Record<LexicalItem['register'], string> = {
  standard: 'Mandarino standard',
  'shenzhen-colloquial': 'Colloquiale di Shenzhen',
  'tech-hybrid': 'Gergo tech ibrido',
};

interface EntryDetailProps {
  item: LexicalItem;
  readingMode: boolean;
  onReadingModeChange: (value: boolean) => void;
  onRadical: (radical: string) => void;
  speech: SpeechApi;
}

export function EntryDetail({
  item,
  readingMode,
  onReadingModeChange,
  onRadical,
  speech,
}: EntryDetailProps) {
  const [revealed, setRevealed] = useState<ReadonlySet<number>>(new Set());
  const domain = DOMAINS.find((entry) => entry.id === item.domain);

  const toggleReading = (value: boolean) => {
    setRevealed(new Set());
    onReadingModeChange(value);
  };

  return (
    <div className="detail">
      <div className="detail-head">
        <div className="grid-row" lang="zh-CN">
          {Array.from(item.simplified).map((char, i) => (
            <span key={i} className="rice-grid">
              {char}
            </span>
          ))}
        </div>
        <div className="detail-sound">
          <p className="detail-pinyin">
            <ToneText pinyin={item.pinyin} numeric={item.pinyinNumeric} />
          </p>
          <p className="ipa">{formatIpa(item.ipaStrict)}</p>
          <AudioButtons text={item.simplified} speech={speech} />
          {(!speech.supported || !speech.voice) && (
            <p className="hint" role="status">
              {!speech.supported
                ? 'Questo browser non supporta la sintesi vocale.'
                : 'Nessuna voce cinese installata: aggiungila dalle impostazioni vocali del dispositivo.'}
            </p>
          )}
        </div>
      </div>

      <p className="detail-meta">
        {domain?.label}, {REGISTERS[item.register]}. Numerico <code>{item.pinyinNumeric}</code>
      </p>

      <section>
        <h3>Carattere per carattere</h3>
        <ul className="parts">
          {item.breakdown.map((part, i) => (
            <li key={`${part.char}-${i}`} className="part">
              <span className="part-char" lang="zh-CN">
                {part.char}
              </span>
              <div>
                <p>
                  <strong>
                    <ToneText pinyin={part.pinyin} />
                  </strong>{' '}
                  <span className="ipa">{formatIpa(part.ipa)}</span>
                </p>
                <dl className="part-facts">
                  <div>
                    <dt>Radicale</dt>
                    <dd>
                      <button
                        type="button"
                        className="radical-link"
                        onClick={() => onRadical(part.radical)}
                        title={`Cerca le parole con il radicale ${part.radical}`}
                      >
                        <span lang="zh-CN">{part.radical}</span>
                      </button>{' '}
                      {part.radicalMeaningIt}
                    </dd>
                  </div>
                  <div>
                    <dt>Tratti</dt>
                    <dd>{part.strokeCount}</dd>
                  </div>
                  {part.phoneticComponent && (
                    <div>
                      <dt>Componente fonetica</dt>
                      <dd lang="zh-CN">{part.phoneticComponent}</dd>
                    </div>
                  )}
                </dl>
                <p className="part-note">{part.semanticNoteIt}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {item.usageNoteIt && (
        <section>
          <h3>Nell'uso a Shenzhen</h3>
          <p className="usage">{item.usageNoteIt}</p>
        </section>
      )}

      {item.examples.length > 0 && (
        <section>
          <div className="section-head">
            <h3>Frasi d'esempio</h3>
            <label className="switch">
              <input
                type="checkbox"
                role="switch"
                checked={readingMode}
                onChange={(event) => toggleReading(event.target.checked)}
              />
              <span aria-hidden="true" />
              Modalità lettura
            </label>
          </div>
          <ul className="examples">
            {item.examples.map((example, i) => {
              const hidden = readingMode && !revealed.has(i);
              return (
                <li key={i}>
                  <p className="example-zh" lang="zh-CN">
                    {example.zh}
                  </p>
                  {hidden ? (
                    <button
                      type="button"
                      className="reveal"
                      onClick={() => setRevealed((current) => new Set(current).add(i))}
                    >
                      Mostra pronuncia
                    </button>
                  ) : (
                    <>
                      <p className="example-pinyin" lang="zh-Latn-pinyin">
                        {example.pinyin}
                      </p>
                      <p className="ipa">{formatIpa(example.ipa)}</p>
                    </>
                  )}
                  <p className="example-it">{example.it}</p>
                  <AudioButtons text={example.zh} speech={speech} />
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
