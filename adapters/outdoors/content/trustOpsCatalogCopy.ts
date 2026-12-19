/**
 * Admin catalog grids — outdoors adapter pack (REF-8).
 */
import type { PlaceDTO } from '@uaetrail/shared-types/compat';
import type {
  TrustOpsCatalogSegment,
  PlaceOutdoorKind,
} from '../../../src/content/platformTrustOpsCatalogCopy';

const PLACE_OUTDOOR_TAB_LABEL: Record<PlaceOutdoorKind, string> = {
  hiking: 'Hiking',
  camping: 'Camping',
  event: 'Events',
};

const PLACE_OUTDOOR_TAB_EMOJI: Record<PlaceOutdoorKind, string> = {
  hiking: '🥾 ',
  camping: '⛺ ',
  event: '🏃 ',
};

const PLACE_OUTDOOR_PICKER_TITLE: Record<PlaceOutdoorKind, string> = {
  hiking: 'Hiking Trail',
  camping: 'Camping place',
  event: 'Event venue',
};

const PLACE_OUTDOOR_PICKER_BLURB: Record<PlaceOutdoorKind, string> = {
  hiking: 'Trails, mountains, walks',
  camping: 'Campsites, outdoor stays',
  event: 'Trail runs, triathlons, races',
};

export const trustOpsCatalogCopy = {
  place: {
    workspaceTitle(segment: TrustOpsCatalogSegment): string {
      if (segment === 'facility') return 'Admin · Facilities';
      return 'Admin Dashboard';
    },
    gridIntro(): string {
      return 'Curated explore pins can be corrected here — open Edit, move the map pin, and update name, region, and description. Saves refresh the map and are kept when the JSON catalog is re-imported.';
    },
    submissionsBanner(): string {
      return 'Review member map suggestions in Inbox → Submissions';
    },
    addButton(segment: TrustOpsCatalogSegment): string {
      if (segment === 'facility') return '+ Add facility';
      return '+ Add Place';
    },
    outdoorTabLabel(kind: PlaceOutdoorKind): string {
      return PLACE_OUTDOOR_TAB_LABEL[kind];
    },
    outdoorTabPrefix(kind: PlaceOutdoorKind): string {
      return PLACE_OUTDOOR_TAB_EMOJI[kind];
    },
    typeLabel(type: PlaceDTO['activityType']): string {
      if (type === 'hiking') return '🥾 Hiking';
      if (type === 'event') return '🏃 Event';
      if (type === 'shop') return '🛍️ Shop (community pin)';
      return '⛺ Camping';
    },
    wizardTitle(editing: boolean, activityType?: PlaceDTO['activityType']): string {
      if (editing) return 'Edit place';
      if (activityType === 'hiking') return 'Add hiking trail';
      if (activityType === 'event') return 'Add event venue';
      if (activityType === 'camping') return 'Add camping place';
      return 'Add place';
    },
    approveBlockedMessage(): string {
      return 'Complete difficulty (hikes), parking link or map pin before approving.';
    },
    outdoorPickerTitle(kind: PlaceOutdoorKind): string {
      return PLACE_OUTDOOR_PICKER_TITLE[kind];
    },
    outdoorPickerBlurb(kind: PlaceOutdoorKind): string {
      return PLACE_OUTDOOR_PICKER_BLURB[kind];
    },
    confirmApproveHint(): string {
      return 'Approving makes it public. Ensure difficulty (hikes), child/pet tags, and parking are complete.';
    },
    filterRegionsLink(): string {
      return 'All hub places';
    },
  },
  hubPlaceLink: {
    fieldLabel(): string {
      return 'Hub place';
    },
    placeholder(): string {
      return 'Link to Hatta, Jebel Jais, …';
    },
    draftLinkWarning(): string {
      return 'This place is linked to a hub that is not published yet. Approving the place will also publish that hub on discover.';
    },
    inheritHint(): string {
      return 'Hosting picks inherit this hub when hosts choose this place from the registry.';
    },
    sameHubParentHint(): string {
      return 'Group this route under a hub place in the same destination hub.';
    },
    pickHubFirstHint(): string {
      return 'Pick a hub place first';
    },
    parentHubFootnote(): string {
      return 'Leave empty to group by hub label only.';
    },
  },
  region: {
    workspaceTitle(): string {
      return 'Hub places';
    },
    heading(): string {
      return 'Destination hubs';
    },
    gridIntro(): string {
      return 'Hubs like Hatta or Jebel Jais group trails and venues on discover and power /destination/:slug pages.';
    },
    blurbLead(): string {
      return 'Hubs like Hatta or Jebel Jais power discover filters, /destination/:slug pages, and place linking. Add country and region first, then summary and hero image. Link places from';
    },
    nameFieldLabel(): string {
      return 'Hub name';
    },
    addButton(): string {
      return '+ Add hub place';
    },
    wizardTitle(editing: boolean): string {
      if (editing) return 'Edit hub place';
      return 'Add hub place';
    },
    summaryPlaceholder(): string {
      return 'What makes this hub special for outings?';
    },
    tableColumnHub(): string {
      return 'Hub place';
    },
    publishedStatusLabel(): string {
      return 'Published (hub page & discover filter)';
    },
    emptyCatalog(): string {
      return 'No hub places yet — add your first.';
    },
    emptyFilters(): string {
      return 'No hub places match these filters.';
    },
    centerPinRequired(): string {
      return 'Drop a map pin for the hub center.';
    },
    loadError(): string {
      return 'Could not load hub places.';
    },
    saveError(): string {
      return 'Could not save hub place.';
    },
    deleteError(): string {
      return 'Could not delete hub place.';
    },
    deleteBlurb(): string {
      return 'Places keep their IDs but lose this hub link until you assign another. This cannot be undone.';
    },
  },
} as const;