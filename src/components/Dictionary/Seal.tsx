import type { Domain } from '../../types/curriculum';

export const DOMAINS: { id: Domain; label: string; seal: string }[] = [
  { id: 'core', label: 'Base', seal: '基' },
  { id: 'food', label: 'Food & Cucina', seal: '食' },
  { id: 'business', label: 'Affari', seal: '商' },
  { id: 'tech', label: 'Tech & Hardware', seal: '科' },
];

/** Sigillo di dominio, come il timbro in cinabro su un rotolo. */
export function Seal({ domain }: { domain: Domain }) {
  const info = DOMAINS.find((entry) => entry.id === domain);
  if (!info) return null;
  return (
    <span className="seal" role="img" aria-label={info.label} title={info.label}>
      {info.seal}
    </span>
  );
}
