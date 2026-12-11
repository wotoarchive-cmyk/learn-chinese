import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { lexicon } from '../../data/lexicon';
import type { Domain } from '../../types/curriculum';
import { EntryDetail } from './EntryDetail';
import { DOMAINS, Seal } from './Seal';
import { ToneText, formatIpa } from './ToneText';
import { QUICK_RADICALS, hasRadical, listRadicals, matchRadicals, radicalKey } from './radicals';
import { buildIndex, searchEntries } from './search';
import { useSpeech } from '../../hooks/useSpeech';
import './dictionary.css';

const READING_KEY = 'dictionary.readingMode';
const EXAMPLES = ['报价', '钅', 'baojia', 'bao4jia4', 'bàojià', 'preventivo', 'sample'];

function loadReadingMode(): boolean {
  try {
    return localStorage.getItem(READING_KEY) === '1';
  } catch {
    return false; // Navigazione privata o archivio bloccato.
  }
}

export function Dictionary() {
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState<Domain | 'all'>('all');
  const [radical, setRadical] = useState<string | null>(null);
  const [radicalsOpen, setRadicalsOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [readingMode, setReadingMode] = useState(loadReadingMode);
  const speech = useSpeech();
  const input = useRef<HTMLInputElement>(null);
  const deferredQuery = useDeferredValue(query);

  const index = useMemo(() => buildIndex(lexicon), []);

  const radicals = useMemo(() => listRadicals(lexicon), []);
  const quickRadicals = QUICK_RADICALS.flatMap(
    (key) => radicals.find((family) => family.key === key) ?? [],
  );
  const activeRadical = radicals.find((family) => family.key === radical);
  // Il segno o il significato scritto nella ricerca: lo spieghiamo subito sotto.
  const radicalHits = matchRadicals(radicals, deferredQuery).filter((f) => f.key !== radical);

  const results = useMemo(
    () =>
      searchEntries(index, deferredQuery).filter(
        (item) =>
          (domain === 'all' || item.domain === domain) &&
          (radical === null || hasRadical(item, radical)),
      ),
    [index, deferredQuery, domain, radical],
  );

  // "/" porta il cursore nella ricerca, come su Jisho.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== '/' || target.closest('input, textarea, select, [contenteditable]')) return;
      if (!input.current?.offsetParent) return; // Tab del dizionario nascosto.
      event.preventDefault();
      input.current.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const changeReadingMode = (value: boolean) => {
    setReadingMode(value);
    try {
      localStorage.setItem(READING_KEY, value ? '1' : '0');
    } catch {
      // La preferenza vale solo per questa visita.
    }
  };

  const filterByRadical = (value: string) => {
    setQuery('');
    setDomain('all');
    setRadical(radicalKey(value));
    setOpenId(null);
    window.scrollTo({ top: 0 });
  };

  const toggleRadical = (key: string) => {
    setRadical(radical === key ? null : key);
    setRadicalsOpen(false);
  };

  const reset = () => {
    setQuery('');
    setDomain('all');
    setRadical(null);
  };

  return (
    <div className="dictionary">
      <h1>Dizionario</h1>

      <div className="search" role="search">
        <Search aria-hidden="true" />
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
          placeholder="汉字, pinyin, italiano, English"
          aria-label="Cerca per carattere, radicale, Pinyin o significato"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            aria-label="Cancella ricerca"
            onClick={() => {
              setQuery('');
              input.current?.focus();
            }}
          >
            <X aria-hidden="true" />
          </button>
        )}
      </div>

      {!query && (
        <p className="try">
          Prova
          {EXAMPLES.map((example) => (
            <button key={example} type="button" onClick={() => setQuery(example)}>
              {example}
            </button>
          ))}
        </p>
      )}

      {radicalHits.length > 0 && (
        <ul className="radical-hits" aria-label="Radicali riconosciuti">
          {radicalHits.map((family) => (
            <li key={family.key}>
              <span className="radical-glyph" lang="zh-CN">
                {family.forms.join(' ')}
              </span>
              <span>
                Radicale: <strong>{family.meaning}</strong>
              </span>
              <button type="button" onClick={() => filterByRadical(family.key)}>
                {family.count === 1 ? 'Mostra la voce' : `Mostra le ${family.count} voci`}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="filters" role="group" aria-label="Filtra per dominio">
        <button type="button" aria-pressed={domain === 'all'} onClick={() => setDomain('all')}>
          Tutti
        </button>
        {DOMAINS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={domain === entry.id}
            onClick={() => setDomain(entry.id)}
          >
            <span className="filter-seal" lang="zh-CN" aria-hidden="true">
              {entry.seal}
            </span>
            {entry.label}
          </button>
        ))}
      </div>

      {!query && (
        <div className="radical-quick" role="group" aria-label="Radicali più comuni">
          {quickRadicals.map((family) => (
            <button
              key={family.key}
              type="button"
              aria-pressed={radical === family.key}
              onClick={() => toggleRadical(family.key)}
            >
              <span className="radical-glyph" lang="zh-CN">
                {family.key}
              </span>
              <span className="radical-meaning">{family.meaning.split(' / ')[0]}</span>
            </button>
          ))}
        </div>
      )}

      <div className="radical-bar">
        <button
          type="button"
          className="radical-toggle"
          aria-expanded={radicalsOpen}
          aria-controls="radical-panel"
          onClick={() => setRadicalsOpen((open) => !open)}
        >
          Tutti i radicali ({radicals.length})
          <ChevronDown aria-hidden="true" />
        </button>
        {activeRadical && (
          <button type="button" className="radical-active" onClick={() => setRadical(null)}>
            <span lang="zh-CN">{activeRadical.forms.join(' ')}</span>
            {activeRadical.meaning}
            <X aria-label="Rimuovi filtro radicale" />
          </button>
        )}
      </div>

      {radicalsOpen && (
        <ul id="radical-panel" className="radicals">
          {radicals.map((family) => (
            <li key={family.key}>
              <button
                type="button"
                aria-pressed={radical === family.key}
                onClick={() => toggleRadical(family.key)}
              >
                <span className="radical-glyph" lang="zh-CN">
                  {family.forms.join(' ')}
                </span>
                <span className="radical-meaning">{family.meaning}</span>
                <span className="radical-count">{family.count}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="result-count" role="status">
        {results.length === 1 ? '1 voce' : `${results.length} voci`}
      </p>

      {results.length === 0 && radicalHits.length > 0 ? null : results.length === 0 ? (
        <div className="empty">
          <p>
            Nessuna voce{query && <> per «{query}»</>} con questi filtri.
          </p>
          <p>Prova il Pinyin senza toni, un solo carattere o un significato più breve.</p>
          <button type="button" onClick={reset}>
            Azzera ricerca e filtri
          </button>
        </div>
      ) : (
        <ul className="results">
          {results.map((item) => {
            const open = openId === item.id;
            const detailId = `entry-${item.id}`;
            return (
              <li key={item.id} className={open ? 'entry entry-open' : 'entry'}>
                <button
                  type="button"
                  className="entry-row"
                  aria-expanded={open}
                  aria-controls={open ? detailId : undefined}
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  <span className="entry-hanzi" lang="zh-CN">
                    {item.simplified}
                  </span>
                  <span className="entry-body">
                    <span className="entry-sound">
                      <ToneText pinyin={item.pinyin} numeric={item.pinyinNumeric} />
                      <span className="ipa">{formatIpa(item.ipaStrict)}</span>
                    </span>
                    <span className="entry-meaning">{item.meaningIt}</span>
                    <span className="entry-en" lang="en">
                      {item.meaningEn}
                    </span>
                  </span>
                  <Seal domain={item.domain} />
                </button>
                {open && (
                  <div id={detailId}>
                    <EntryDetail
                      item={item}
                      readingMode={readingMode}
                      onReadingModeChange={changeReadingMode}
                      onRadical={filterByRadical}
                      speech={speech}
                    />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
