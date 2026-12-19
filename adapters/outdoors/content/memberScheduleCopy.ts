/** Member schedule / calendar — outdoors adapter pack (REF-8). */
export const memberScheduleCopy = {
  member: {
    screenTitle: (): string => 'My Outing Calendar',
    metaTitle: (): string => 'My Outing Calendar — your outings on UAE Trail',
    metaDescription: (): string =>
      'Month view of your demand signals and outings you host, join, or are waiting on.',
    availabilityEditLabel: (): string => 'Edit on calendar',
  },
  guest: {
    shellTitle: (): string => 'Calendar',
    intro: (): string =>
      'Upcoming outings on UAE Trail. Sign in to add your own plans, saved places, and when you\'re free.',
    metaTitle: (): string => 'Calendar — outings on UAE Trail',
    metaDescription: (): string => 'Browse upcoming hikes, camps, and group outings by day.',
    loadError: (): string => 'Could not load the outing calendar.',
    personalizeHint: (): string => 'to personalise this calendar with your plans and availability.',
  },
} as const;