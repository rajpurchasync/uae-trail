/** Place detail — outdoors adapter pack (REF-8). */
export const placeDetailCopy = {
  sessionsAtPlaceTitle: (): string => 'Outings here',
  ridesAtPlaceTitle: (): string => 'Rides here',
  untitledPlanFallback: (): string => 'Outdoor plan',
  carpoolBadge: (): string => 'Carpool',
  trailShareSuffix: (): string => 'hiking trail on UAE Trails',
  campShareSuffix: (): string => 'camping spot on UAE Trails',
  eventVenueShareSuffix: (venueLabel: string): string => `${venueLabel} venue on UAE Trails`,
  placeCardTrailLine: (region: string, distance: number): string =>
    `${region} · ${distance} km trail on UAE Trails`,
  placeCardCampLine: (region: string): string => `${region} · camping on UAE Trails`,
  placeCardEventLine: (region: string): string => `${region} · event venue on UAE Trails`,
  kmTrailSubtitle: (region: string, distance: number): string =>
    `${region} · ${distance} km trail on UAE Trails`,
} as const;