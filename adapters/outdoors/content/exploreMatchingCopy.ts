/** Participation matching UPL — outdoors adapter pack (REF-8). */
import { deployMatchingListSurfaceTitle, deployMatchingTabLabel } from '../../../src/content/deployShellCopy';

export const exploreMatchingCopy = {
  loadingLabel: (): string => 'Loading people…',
  searchPlaceholder: (): string => 'Search members, guides, hosts…',
  searchFeedSectionAria: (): string => 'People matches',
  searchPeopleScopeDescription: (): string =>
    'Members, guides, and hosts — demand signals, outings, and open profiles (Pro unlocks more)',
  mapButtonAriaSuffix: (): string => 'Browse members open to get outside',
  guestMapButtonSuffix: (crewCount: number): string => {
    if (crewCount > 0) return `${crewCount} people open on outings`;
    return 'Join free to meet people going outside';
  },
  kindsFallback: (): string => 'getting outside',
  memberPersonAttendedLine: (count: number): string =>
    count === 1 ? '1 outing attended' : `${count} outings attended`,
  matchingBrowseDefaultSessionLabel: (): string => 'an outing',
  searchOpenPlaceholder: (): string => 'Activities, places, people…',
  personSignalLaneParticipantSubtitle: (): string =>
    `Show up in ${deployMatchingListSurfaceTitle()} as open to join outings`,
  discoverOnTripsTitle: (): string => 'On outings',
  availabilityEmpty: (): string => 'No open demand signals for these dates.',
  friendsGoingEmpty: (): string => 'No friends yet — send a friend request from a member profile.',
  connectEmpty: (): string => 'No public profiles match right now.',
  emptyMapSignals: (): string =>
    'No fixed-time demand signals here — try another filter or post an open signal.',
  friendNoOutingForFilter: (): string => 'No outing on the map for these dates',
  matchingPeopleEmpty: (): string =>
    'No one matched yet — widen dates or area, or post an open demand signal.',
  browseListSearchPlaceholderTrips: (): string => 'Search hikes, camps, hosts…',
  browseListSearchPlaceholderPlaces: (): string => 'Search trails, camps, venues…',
  browseListSectionOthers: (): string => 'Discover people',
  peopleHubEmptyNetworkBody: (): string =>
    `Meet people on outings — or browse ${deployMatchingListSurfaceTitle()} in Discover.`,
  peopleHubCommunitiesOffBody: (): string =>
    `Browse ${deployMatchingListSurfaceTitle()} when this feature is enabled.`,
  intro: (): string =>
    'Find members on live outings or browse public profiles — add friends, message, or plan something together.',
  emptyDiscover: (): string =>
    'No one matches right now — try another day on the map filter or check back when more outings are live.',
  emptyAll: (): string =>
    'No friends or follows yet — connect on outings or follow hosts you like.',
  emptyFollowed: (): string =>
    'You are not following anyone yet — follow hosts and members from their profile.',
  emptyFollowedPlaces: (): string =>
    'No followed places yet — follow a trail or camp on the map for outing alerts.',
  emptyFollowedHosts: (): string =>
    'No followed hosts or operators yet — follow from their profile or a shop on the map.',
  followedSegmentEvents: (): string => 'Hosts & operators',
  discoverHostsGoingTitle: (): string => 'Hosts',
  createOpenIntentHint: (): string =>
    `Days, region, and activities — discover in ${deployMatchingListSurfaceTitle()}`,
  availabilitySlotGuideFilterHint: (): string =>
    `Optional — show on ${deployMatchingListSurfaceTitle()} when others filter by Guides (intent signal, not a pro directory profile).`,
  hostPublishAvailabilitySessionNoun: (): string => 'outing',
  hostPublishAvailabilityNoticeLine(count: number): string {
    const surface = deployMatchingListSurfaceTitle();
    const noun = this.hostPublishAvailabilitySessionNoun();
    const suffix = `(${surface}). They may get a nudge about your ${noun}.`;
    if (count === 1) return `Published — 1 member posted a demand signal that day ${suffix}`;
    return `Published — ${count} members posted demand signals that day ${suffix}`;
  },
  actionHostOuting: (): string => 'Host an outing',
  discoverCommunitiesSubtitle: (): string =>
    `Discover clubs in ${deployMatchingListSurfaceTitle()}`,
  searchScopePeopleLabel: (): string => deployMatchingTabLabel(),
} as const;