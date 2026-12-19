/** Plan hub — outdoors adapter pack (REF-8). */
import { deployPlanSurfaceTitle } from '../../../src/content/deployShellCopy';
import {
  PRODUCT_EXPLORE_CTA,
  PRODUCT_JOINED_UPCOMING_EMPTY_BODY,
  PRODUCT_JOINED_UPCOMING_EMPTY_TITLE,
} from '../../../src/content/productNorthStar';

export const planHubCopy = {
  hub: {
    surfaceTitle: (): string => deployPlanSurfaceTitle(),
    pageMetaTitle: (): string => `${deployPlanSurfaceTitle()} — your outings on UAE Trail`,
    pageMetaDescription: (): string =>
      'What you are planning next — joined outings, wishlist, and goals on UAE Trail.',
    exploreCtaLabel: (): string => PRODUCT_EXPLORE_CTA,
  },
  hosted: {
    emptyMessage: (): string => 'Host an outing and it will show up here.',
    emptyActionLabel: (): string => 'Host an outing',
    searchPlaceholder: (): string => 'Search hosted outings…',
    searchAriaLabel: (): string => 'Search hosted outings',
    actingAsIntro: (): string =>
      'Hosted outings follow Acting as — one identity at a time. Switch below or manage each org on your profile.',
  },
  navigation: {
    listViewAriaLabel: (): string => 'List view',
    calendarViewAriaLabel: (): string => 'Calendar view',
  },
  joined: {
    searchPlaceholder: (): string => 'Search joined outings…',
    searchEmptyMessage: (): string => 'No joined outings match your search.',
    upcomingEmptyTitle: (): string => PRODUCT_JOINED_UPCOMING_EMPTY_TITLE,
    upcomingEmptyBody: (): string => PRODUCT_JOINED_UPCOMING_EMPTY_BODY,
  },
  participationHistory: {
    pageMetaTitle: (): string => 'Outing history — UAE Trail',
  },
  journeyMap: {
    joinedDescription: (): string => 'Outings you join through UAE Trail.',
    hostedDescription: (): string => 'Outings you host.',
    defaultDescription: (): string => 'Pin a place or outing check-in to build your map.',
    pinSourceActivityLabel: (): string => 'UAE Trail',
    openOutingCta: (): string => 'Open UAE Trail outing',
  },
} as const;