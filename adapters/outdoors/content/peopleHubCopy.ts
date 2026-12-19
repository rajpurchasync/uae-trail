/** People hub body copy — outdoors adapter pack (REF-8). */
import { deployMatchingListSurfaceTitle } from '../../../src/content/deployShellCopy';

export const peopleHubCopy = {
  friends: {
    emptyTitle: (): string => 'No friends yet',
    emptyBody: (): string =>
      `Meet people on outings — or browse ${deployMatchingListSurfaceTitle()} in Discover.`,
  },
  following: {
    emptyTitle: (): string => 'Not following anyone yet',
    emptyBody: (): string => 'Follow hosts from their profile to catch new outings.',
  },
} as const;