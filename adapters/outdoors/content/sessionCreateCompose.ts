/**
 * Outdoors adapter — session intake step orders for UAE Trail-specific kinds only.
 * UAE Trail extension intakes only — not NPS skeleton (template deploy: `activity` intake).
 */

export const OUTDOORS_SESSION_CREATE_STEP_ORDER = {
  rideshare: [
    'title',
    'when',
    'meeting',
    'to',
    'audience',
    'spots',
    'price',
    'instructions',
    'transportation',
    'publish',
  ],
  hiking: [
    'title',
    'when',
    'destination',
    'meeting_point',
    'audience',
    'spots',
    'price',
    'difficulty',
    'about_trail',
    'join_kit',
    'transportation',
    'meeting',
    'itinerary',
    'publish',
  ],
  camping: [
    'title',
    'when',
    'meeting',
    'audience',
    'spots',
    'price',
    'destination',
    'about_trail',
    'meeting_point',
    'join_kit',
    'transportation',
    'itinerary',
    'publish',
  ],
} as const;