import type { ConsonantManner, ConsonantPlace } from '../../types/curriculum';

/** Etichette italiane per luogo e modo di articolazione. */
export const PLACE_IT: Record<ConsonantPlace, string> = {
  bilabial: 'bilabiale',
  labiodental: 'labiodentale',
  'dental-alveolar': 'dentale-alveolare',
  retroflex: 'retroflessa',
  'alveolo-palatal': 'alveolo-palatale',
  velar: 'velare',
  none: 'nessuna',
};

export const MANNER_IT: Record<ConsonantManner, string> = {
  plosive: 'occlusiva',
  affricate: 'affricata',
  fricative: 'fricativa',
  nasal: 'nasale',
  'lateral-approximant': 'laterale',
  approximant: 'approssimante',
  none: '',
};
