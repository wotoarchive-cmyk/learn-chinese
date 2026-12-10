import type { ToneNumber } from '../../types/curriculum';

/** Lettere tonali di Chao → livello 1..5. */
const LEVEL: Record<string, number> = { '˥': 5, '˦': 4, '˧': 3, '˨': 2, '˩': 1 };

export function toneLettersToLevels(letters: string): number[] {
  return [...letters].map((c) => LEVEL[c]).filter((n): n is number => n !== undefined);
}

export const TONE_COLOR: Record<ToneNumber, string> = {
  1: 'var(--tone-1)',
  2: 'var(--tone-2)',
  3: 'var(--tone-3)',
  4: 'var(--tone-4)',
  5: 'var(--tone-5)',
};

interface ToneContourProps {
  /** Contorno realizzato (lettere di Chao, es. `˧˥`). */
  surface: string;
  surfaceTone: ToneNumber;
  /** Contorno lessicale da mostrare tratteggiato, se diverso. */
  underlying?: string | undefined;
  width?: number;
  height?: number;
  title: string;
}

const PAD = 6;

function toPoints(levels: number[], w: number, h: number): string {
  const y = (lvl: number) => PAD + ((5 - lvl) / 4) * (h - 2 * PAD);
  if (levels.length === 1) {
    const l = levels[0] ?? 3;
    return `${w * 0.38},${y(l)} ${w * 0.62},${y(l)}`;
  }
  return levels
    .map((lvl, i) => `${PAD + (i / (levels.length - 1)) * (w - 2 * PAD)},${y(lvl)}`)
    .join(' ');
}

/**
 * Pentagramma di Chao a 5 livelli: contorno di superficie (pieno) e,
 * se diverso, contorno lessicale (tratteggiato).
 */
export function ToneContour({ surface, surfaceTone, underlying, width = 72, height = 52, title }: ToneContourProps) {
  const s = toneLettersToLevels(surface);
  const u = underlying !== undefined && underlying !== surface ? toneLettersToLevels(underlying) : null;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={title}>
      <title>{title}</title>
      {[1, 2, 3, 4, 5].map((lvl) => {
        const y = PAD + ((5 - lvl) / 4) * (height - 2 * PAD);
        return <line key={lvl} x1={0} x2={width} y1={y} y2={y} stroke="var(--line)" strokeWidth={lvl === 3 ? 1 : 0.6} />;
      })}
      {u && u.length > 0 && (
        <polyline
          points={toPoints(u, width, height)}
          fill="none"
          stroke="var(--muted)"
          strokeWidth={1.5}
          strokeDasharray="3 3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {s.length > 0 && (
        <polyline
          points={toPoints(s, width, height)}
          fill="none"
          stroke={TONE_COLOR[surfaceTone]}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
