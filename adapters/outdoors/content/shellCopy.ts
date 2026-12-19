/** Member shell titles — outdoors adapter pack (REF-8). */
import {
  PRODUCT_GROUPS_SURFACE_LABEL,
  PRODUCT_MATCHING_LIST_SURFACE_TITLE,
  PRODUCT_MATCHING_TAB_LABEL,
  PRODUCT_PEOPLE_HUB_COMMUNITY_TAB_LABEL,
  PRODUCT_PEOPLE_HUB_TITLE,
  PRODUCT_PLAN_SURFACE_TITLE,
} from '../../../src/content/productNorthStar';

export const shellCopy = {
  peopleHubTitle: (): string => PRODUCT_PEOPLE_HUB_TITLE,
  matchingListSurfaceTitle: (): string => PRODUCT_MATCHING_LIST_SURFACE_TITLE,
  matchingTabLabel: (): string => PRODUCT_MATCHING_TAB_LABEL,
  groupsSurfaceLabel: (): string => PRODUCT_GROUPS_SURFACE_LABEL,
  peopleHubCommunityTabLabel: (): string => PRODUCT_PEOPLE_HUB_COMMUNITY_TAB_LABEL,
  planSurfaceTitle: (): string => PRODUCT_PLAN_SURFACE_TITLE,
  messagesTabLabel: (): string => 'Chat',
  participationMatchingPageDescription: (): string =>
    'Find people, communities, and professionals to get outside with.',
  peopleHubTablistAriaLabel: (): string => 'People hub scope',
  coordinationHubLensAriaLabel: (): string => 'People coordination',
  composeMenuHostVerb: (): string => 'Host',
} as const;