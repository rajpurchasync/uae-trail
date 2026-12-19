/**
 * Outdoors adapter — place site wizard step orders for UAE Trail-specific kinds only.
 * Not part of the neutral platform (NPS) skeleton — template deploy uses `outdoor_other`.
 */

export const OUTDOORS_PLACE_SITE_CREATE_STEP_ORDER = {
  hiking: [
    'title',
    'hubPlace',
    'image',
    'location',
    'trail_stats',
    'difficulty',
    'about',
    'transport',
    'review',
  ],
  camping: [
    'title',
    'hubPlace',
    'image',
    'location',
    'surface',
    'about',
    'transport',
    'review',
  ],
} as const;

/** Shop unit wizard steps — outdoors only (`place.facility.shop` / facility intake, not place add-menu). */
export const OUTDOORS_PLACE_SHOP_CREATE_STEP_ORDER = [
  'title',
  'hubPlace',
  'location',
  'about',
  'shop_keywords',
  'image',
  'shop_delivery',
  'shop_phone',
  'shop_email',
  'review',
] as const;