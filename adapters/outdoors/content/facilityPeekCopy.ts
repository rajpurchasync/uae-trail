/** Facility peek footer — outdoors adapter pack (REF-8). */
import { LIST_FEED_CTA_VIEW_DETAILS } from '../../../src/discovery/discoveryPortListPeek';

export const facilityPeekCopy = {
  footerViewDetails: (): string => LIST_FEED_CTA_VIEW_DETAILS,
  footerUpdateCondition: (): string => 'Update condition',
} as const;