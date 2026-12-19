/** Activity map peek — outdoors adapter pack (REF-8). */
import { UPL_MY_HOST_PROFILE } from '../../../src/content/upl-glossary';

export const activityPeekCopy = {
  sectionHost: (): string => 'Host',
  sectionSpots: (): string => 'Spots',
  fullCapacityLabel: (): string => 'Full capacity',
  pendingInviteChipLabel: (count: number): string =>
    count === 1 ? '1 invited' : `${count} invited`,
  myHostProfileSubtitle: (): string => UPL_MY_HOST_PROFILE,
  tripMetaAriaLabel: (): string => 'Outing time and place',
  policyChipsAriaLabel: (): string => 'Outing rules and audience',
  placeLogisticsAriaLabel: (): string => 'Trail access',
  transportSectionAriaLabel: (): string => 'Transport',
  mapPeekShareLabel: (): string => 'Share outing',
  viewDetailOnPeek: (): string => 'View details',
  viewFullDetail: (): string => 'View full details',
  requestJoinLabel: (): string => 'Join',
  messageHostCompactLabel: (): string => 'Message',
  linkRideshareActionLabel: (): string => 'Link rideshare',
} as const;