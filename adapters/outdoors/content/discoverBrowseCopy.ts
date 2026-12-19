/** Discover map + list browse chrome — outdoors adapter pack (REF-8). */
import type { ExploreMapFilterPillKey } from '../../../src/discovery/discoveryPortExploreCatalogFilters';
import type {
  PlaceMapTopicKey,
  TripMapTopicKey,
} from '../../../src/discovery/discoveryPortExploreOptionalFilters';
import type {
  ActivityListFilterKey,
  DesktopBrowseTab,
  ExplorePanel,
  VenueListFilterKey,
} from '../../../src/discovery/discoveryPortExploreRouting';

export const activitiesBrowseLensLabel = (): string => 'Activities';
export const servicesBrowseLensLabel = (): string => 'Services';
export const initiativesBrowseLensLabel = (): string => 'Initiatives';
export const compositionsBrowseLensLabel = (): string => 'Deals';

export const discoverBrowseCopy = {
  tripScopeRestingLabel: (): string => 'All activities',
  placeScopeRestingLabel: (): string => 'All kinds',
  tripTopicOptions: (): ReadonlyArray<{ key: TripMapTopicKey; label: string }> => [
    { key: 'hiking', label: 'Hiking' },
    { key: 'camping', label: 'Camping' },
    { key: 'rideshare', label: 'Rideshare' },
    { key: 'others', label: 'Others' },
  ],
  placeTopicOptions: (): ReadonlyArray<{ key: PlaceMapTopicKey; label: string }> => [
    { key: 'hiking', label: 'Hiking trail' },
    { key: 'camping', label: 'Camping spots' },
    { key: 'others', label: 'Hubs' },
  ],
  mapFilterPills: (): ReadonlyArray<{ key: ExploreMapFilterPillKey; label: string }> => [
    { key: 'activities', label: activitiesBrowseLensLabel() },
    { key: 'places', label: 'Places' },
  ],
  desktopBrowseTabs: (): ReadonlyArray<{ key: DesktopBrowseTab; label: string }> => [
    { key: 'activities', label: activitiesBrowseLensLabel() },
    { key: 'places', label: 'Places' },
  ],
  panelTabs: (): ReadonlyArray<{ key: ExplorePanel; label: string }> => [
    { key: 'activities', label: activitiesBrowseLensLabel() },
    { key: 'places', label: 'Places' },
  ],
  activityListFilters: (): ReadonlyArray<{ key: ActivityListFilterKey; label: string }> => [
    { key: 'all', label: 'All' },
    { key: 'hiking', label: 'Hiking' },
    { key: 'camping', label: 'Camping' },
    { key: 'rideshare', label: 'Rideshare' },
    { key: 'event', label: 'Events' },
  ],
  venueListFilters: (): ReadonlyArray<{ key: VenueListFilterKey; label: string }> => [
    { key: 'all', label: 'All' },
    { key: 'hiking', label: 'Trail' },
    { key: 'camping', label: 'Camping' },
    { key: 'facilities', label: 'Facilities' },
    { key: 'shop', label: 'Shopping' },
    { key: 'event', label: 'Other' },
  ],
  listQuickTripTopicPills(): ReadonlyArray<{ key: TripMapTopicKey; label: string }> {
    return this.tripTopicOptions();
  },
  listQuickVenueTopicPills(): ReadonlyArray<{ key: PlaceMapTopicKey; label: string }> {
    const rows = this.placeTopicOptions().filter((row) => row.key !== 'facilities');
    return rows.filter((row) => row.key === 'hiking' || row.key === 'camping' || row.key === 'others');
  },
  mapQuickVenueTopicPills(): ReadonlyArray<{ key: PlaceMapTopicKey; label: string }> {
    return this.placeTopicOptions().filter((row) => row.key === 'hiking' || row.key === 'camping');
  },
  activityListCountLine(activityFilter: ActivityListFilterKey, count: number): string {
    if (activityFilter === 'rideshare') return `${count} rideshare${count === 1 ? '' : 's'} in your area`;
    if (activityFilter === 'event') return `${count} event${count === 1 ? '' : 's'} in your area`;
    if (activityFilter === 'hiking') return `${count} hike${count === 1 ? '' : 's'} in your area`;
    if (activityFilter === 'camping') return `${count} camp${count === 1 ? '' : 's'} in your area`;
    return `${count} activit${count === 1 ? 'y' : 'ies'} in your area`;
  },
  browseWhenOptions: (): ReadonlyArray<{ key: 'any' | 'weekend'; label: string }> => [
    { key: 'any', label: 'Any time' },
    { key: 'weekend', label: 'Weekend outings' },
  ],
  placesHasScheduledSessionChip: (): string => 'Has trip',
  placesActiveSessionsFilterLabel: (): string => 'Active trips',
  discoverCatalogTaxonomyLegend: (): string => 'Topics',
  listDiscoverRailShopsLabel: (): string => 'Gear Shops',
  venueListCountLine(venueFilter: VenueListFilterKey, count: number): string {
    if (venueFilter === 'hiking') return `${count} trail${count === 1 ? '' : 's'}`;
    if (venueFilter === 'camping') return `${count} camp${count === 1 ? '' : 's'}`;
    if (venueFilter === 'facilities') return `${count} facilit${count === 1 ? 'y' : 'ies'}`;
    if (venueFilter === 'shop') return `${count} shop${count === 1 ? '' : 's'}`;
    if (venueFilter === 'event') return `${count} other place${count === 1 ? '' : 's'}`;
    return `${count} place${count === 1 ? '' : 's'}`;
  },
  exploreMapPageTitleDefault: (): string => 'Discover hiking, camping, events & shops',
  exploreMapPageDescriptionDefault: (): string =>
    'Find live hiking, camping, events, and shops on the map across the UAE.',
  exploreMapPageTitleMyPlan: (): string => 'Your plan on the map',
  exploreMapPageDescriptionMyPlan: (): string => 'See your upcoming outings on the UAE Trail map.',
} as const;