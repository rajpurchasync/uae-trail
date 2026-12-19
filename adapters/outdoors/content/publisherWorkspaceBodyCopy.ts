/**
 * Operator desk body copy — outdoors / UAE Trail adapter pack (REF-8).
 */
import type { ActivityForm } from '@uaetrail/shared-types/compat';

export const publisherWorkspaceBodyCopy = {
  deskBookingSessionFieldLabel: (): string => 'Outing',
  manualRosterHint: (): string =>
    'Add a member to an outing roster without them joining in the app — counts toward capacity.',
  selectSessionPlaceholder: (): string => 'Select outing…',
  openSessionChatLabel: (): string => 'Open outing chat',
  openSessionChatError: (): string => 'Could not open outing chat',
  messagesInboxEmpty: (): string =>
    'No outing crew chats yet. When someone joins a published plan, its crew wall appears here.',
  activityFormLabel(form: ActivityForm): string {
    if (form === 'event') return 'Plans';
    if (form === 'package') return 'Packages';
    return 'Campaigns';
  },
  activitiesSearchPlaceholder: (): string => 'Search activities, hosts, guides…',
  activitiesSearchAria: (): string => 'Search activities',
  activitiesColTitle: (): string => 'Activity',
  activitiesColHosts: (): string => 'Hosts & guides',
  activitiesEmptySearch: (): string => 'No activities match your search.',
  activitiesEmptyList(form: ActivityForm): string {
    const label = this.activityFormLabel(form).toLowerCase();
    return `No ${label} yet. Create your first listing.`;
  },
  activitiesFabLabel: (): string => 'Add activity',
  overviewCreateCta: (): string => 'Create outing',
  overviewSearchPlaceholder: (): string => 'Search outings you host…',
  overviewSearchAria: (): string => 'Search hosted outings',
  overviewCountsAria: (): string => 'Hosted outings overview counts',
  overviewEmptySearch: (): string => 'No hosted outings match your search in this window.',
  overviewEmptyCreate: (): string => 'Create new outing',
  overviewPastEmpty(input: { searchActive: boolean; hasHistory: boolean }): string {
    if (input.searchActive) {
      return 'No past trips match your search.';
    }
    return input.hasHistory
      ? 'Open full history for check-ins and past outing details.'
      : 'Past hosted outings will show up here.';
  },
  messagesInboxIntro: (): string =>
    'Crew walls for outings you publish on this desk. Personal and team chats stay in member Chat.',
  messagesInboxNoWorkspace: (): string =>
    'Choose Acting as in the header to see outing chats for that publishing identity.',
  messagesInboxLoadError: (): string => 'Could not load outing chats',
  messagesFullInboxCta: (): string => 'Open member Chat',
  guestsIntro: (): string =>
    'Members who joined or requested your outings, plus off-platform walk-ins you add here. Private notes stay on this desk — never on public profiles.',
  guestsEmptyDefault: (): string =>
    'No guests yet — they appear when someone joins or requests an outing, or when you add an off-platform walk-in.',
  guestsColSessionCount: (): string => 'Outings',
  guestsColLastSession: (): string => 'Last outing',
  overviewHostedActivitiesLoadError: (): string => 'Failed to load hosted outings',
  publicProfileVisitorModeHint: (): string =>
    'Switch to visitor to explore the map and join outings.',
  programFormActivityTypeLabel: (): string => 'Outing type',
  programCreatePackageIntro: (): string =>
    'One joinable combo on your catalog — meals, stay, transport, guided outings, with a single indicative price.',
  programCreateCampaignIntro: (): string =>
    'Bundle multi-part programs. Guests join each linked plan or package — not the campaign row itself.',
  programCreateCampaignLinkHint: (): string =>
    'Publish trip plans or packages first, then link them here. You can edit links anytime from the campaign row menu.',
  campaignBundleIntro: (title: string): string =>
    `Multi-part programs (e.g. hotel stay + hikes + camping) link published plans and packages under ${title}. Guests request or RSVP on each child outing — not on the campaign row. Add headline inclusions from Edit what's included on this campaign.`,
  personalPublishingPublicProfileTrustHint: (publicLabel: string): string =>
    `Your ${publicLabel} is what people see when you host or guide — including the Message button on your member profile (same inbox as Bookings → Messages on this desk). Keep photos, bio, and credentials current so people trust your outings.`,
  publisherWorkspaceHubCatalogPricingHint: (): string =>
    'Set outing or package price and payment terms on each catalog item; use pricing mode (free / shared / paid) in the activity editor. Operator coupon codes and checkout discounts are planned with in-app payments (M7).',
  publisherWorkspaceHubPageTitle: (): string => 'Workspace',
  publisherWorkspaceHubNoActingAsHint: (): string =>
    'Choose Acting as in the header to manage this publishing workspace.',
  publisherWorkspaceGuestsPrivateNoteVisibility: (): string =>
    'Only your team on this desk can see this note. It is not shown on the member profile.',
  guestsManualWalkInIntro: (): string =>
    'For guests who are not on UAE Trail yet — bookings you track off-platform or at the desk.',
  publisherWorkspaceHubCurrencyListingPrefix: (): string => 'Listing prices on UAE Trail use',
  programIndicativePricingHint: (): string =>
    'Indicative pricing only — no checkout on UAE Trail. You settle with guests offline.',
  publisherWorkspaceHubStatActivities: (): string => 'Activities',
  publisherWorkspaceHubUpNextAllLink: (): string => 'All activities',
  publisherWorkspaceHubEmptyFirstTitle: (): string => 'Host your first activity',
  publisherWorkspaceHubEmptyFirstSub: (): string => 'Publish a hike or camp for others to join',
  publisherWorkspaceHubToolsSectionTitle: (): string => 'Host tools',
  placesSubmitTitle: (): string => 'Submit a place',
  placesSubmitIntro: (): string =>
    'Add a trail, camp, or outdoor place to the catalog. This is separate from scheduling an activity — once a place is approved, you can pick it when you create an activity under Activities.',
  placesSubmissionsEmpty: (): string => 'No places submitted yet.',
  placesShareText: (region: string, activityType: string): string =>
    `${region} · ${activityType} on UAE Trails`,
  offeringsTitle: (): string => 'Services',
  offeringsIntro: (): string =>
    'List guided or professional services guests can enquire about. Submit for review; once approved they appear on your public profile.',
  offeringsEmpty: (): string => 'No services yet — add your first listing.',
  supplyTaxonomyLabel: (): string => 'Catalog tags',
  supplyTaxonomyHint: (): string =>
    'Optional tags for discover filters. Curated in admin → Taxonomy.',
  supplyTaxonomyEmpty: (): string => 'No tags are published for this deploy yet.',
  supplyTaxonomyLoading: (): string => 'Loading tags…',
  catalogSupplyTabSessions: (): string => 'Plans',
  catalogSupplyTabServices: (): string => 'Services',
  inventoryCatalogTitle: (): string => 'Inventory',
  inventoryCatalogSubtitle: (): string =>
    'Courts, rooms, and other bookable assets — schedules and draft slots for your venues.',
  inventoryCatalogDisabledBody: (): string =>
    'Resource and schedule inventory is gated by deploy profile. This outdoors instance keeps inventory desk routes off until the platform enables them for this vertical.',
  inventoryResourceLoadingLabel: (): string => 'Loading resources',
  inventoryResourceColTitle: (): string => 'Title',
  inventoryResourceColStatus: (): string => 'Status',
  inventoryResourceColPlace: (): string => 'Place',
  inventoryResourcePlaceLinked: (): string => 'Linked',
  inventoryResourcePlaceUnset: (): string => '—',
  inventoryResourceEmpty: (): string => 'No resources yet. Add a court, lane, or room to get started.',
  inventoryResourceEditLabel: (): string => 'Edit',
  inventoryResourceSchedulesLabel: (): string => 'Schedules',
  inventoryResourceFabLabel: (): string => 'Add resource',
  inventoryResourceNoWorkspace: (): string => 'Choose who you are publishing as in the header first.',
  inventoryResourceCreateTitle: (): string => 'Add resource',
  inventoryResourceCreateIntro: (): string =>
    'Bookable assets such as courts or lanes. Link a catalog place before materializing slots.',
  inventoryResourceNameLabel: (): string => 'Name',
  inventoryResourceNamePlaceholder: (): string => 'Court 1',
  inventoryResourceNameError: (): string => 'Enter a resource name (e.g. Court 1).',
  inventoryResourcePlaceLabel: (): string => 'Catalog place (optional)',
  inventoryResourcePlacePlaceholder: (): string => 'Link venue place for slots…',
  inventoryResourceAddPlaceLabel: (): string => 'Add a place',
  inventoryResourceCreateLabel: (): string => 'Create resource',
  inventoryResourceCreateSavingLabel: (): string => 'Saving…',
  inventoryResourceCreateError: (): string => 'Could not create resource.',
  inventoryResourceEditTitle: (): string => 'Edit resource',
  inventoryResourceEditSaveLabel: (): string => 'Save changes',
  inventoryResourceEditSavingLabel: (): string => 'Saving…',
  inventoryResourceEditError: (): string => 'Could not save resource.',
  inventoryResourceStatusLabel: (): string => 'Status',
  inventoryResourceStatusDraft: (): string => 'Draft',
  inventoryResourceStatusActive: (): string => 'Active',
  inventoryResourceBackLabel: (): string => 'Back',
  inventoryScheduleSheetTitle: (resourceTitle: string): string => `Schedules · ${resourceTitle}`,
  inventoryScheduleSheetTitleFallback: (): string => 'Schedules',
  inventorySchedulePlaceRequiredHint: (): string =>
    'Link a catalog place on this resource before materializing bookable slots.',
  inventoryScheduleLoadingLabel: (): string => 'Loading schedules',
  inventoryScheduleNewSectionTitle: (): string => 'New schedule',
  inventoryScheduleNewPlaceholder: (): string => 'Weekday block',
  inventoryScheduleAddLabel: (): string => 'Add schedule',
  inventoryScheduleRecurrenceSectionTitle: (): string => 'Slot recurrence',
  inventoryScheduleRecurrenceKindLabel: (): string => 'Repeat',
  inventoryScheduleRecurrenceKindWeekly: (): string => 'Weekly',
  inventoryScheduleRecurrenceKindBiweekly: (): string => 'Every two weeks',
  inventoryScheduleRecurrenceAnchorLabel: (): string => 'First date',
  inventoryScheduleRecurrenceUntilLabel: (): string => 'Until (optional)',
  inventoryScheduleRecurrenceStartLabel: (): string => 'Start time',
  inventoryScheduleRecurrenceEndLabel: (): string => 'End time',
  inventoryScheduleRecurrenceTimezoneLabel: (): string => 'Timezone',
  inventoryScheduleRecurrenceCapLabel: (): string => 'Max slots',
  inventoryScheduleSaveRecurrenceLabel: (): string => 'Save recurrence rule',
  inventoryScheduleMaterializeBulkLabel: (): string => 'Materialize slots',
  inventoryScheduleMaterializeBulkSuccess: (count: number): string =>
    `${count} draft slot${count === 1 ? '' : 's'} created.`,
  inventoryScheduleSingleSectionTitle: (): string => 'Single slot',
  inventoryScheduleDateLabel: (): string => 'Date',
  inventoryScheduleStartLabel: (): string => 'Start',
  inventoryScheduleEndLabel: (): string => 'End',
  inventoryScheduleCapacityLabel: (): string => 'Capacity',
  inventoryScheduleMaterializeSingleLabel: (): string => 'Create draft slot',
  inventoryScheduleMaterializeSingleSuccess: (): string => 'Draft slot created.',
  inventoryScheduleOpenOccurrencesLabel: (): string => 'Open activities',
  inventoryScheduleSelectScheduleError: (): string => 'Add a schedule, then select it.',
  inventoryScheduleCreateError: (): string => 'Could not create schedule.',
  inventoryScheduleMaterializeError: (): string => 'Could not materialize slot.',
  inventoryScheduleRecurrenceSaveError: (): string => 'Could not save recurrence rule.',
  inventoryScheduleBulkError: (): string => 'Could not materialize slots.',
  inventoryScheduleRecurrenceRequiredError: (): string => 'Save a recurrence rule on this schedule first.',
  inventoryScheduleCapacityError: (): string => 'Capacity must be at least 1.',
  inventoryScheduleSlotInstancesSectionTitle: (): string => 'Bookable slots',
  inventoryScheduleSlotInstancesLoadingLabel: (): string => 'Loading slots',
  inventoryScheduleSlotInstancesEmpty: (): string => 'No draft slots for this schedule yet.',
  inventoryScheduleSlotInstancePublishLabel: (): string => 'Publish',
  inventoryScheduleSlotInstancePublishSuccess: (): string => 'Slot published.',
  inventoryScheduleSlotInstancePublishError: (): string => 'Could not publish slot.',
  inventoryScheduleSlotInstanceStatusDraft: (): string => 'Draft',
  inventoryScheduleSlotInstanceStatusPublished: (): string => 'Published',
  inventoryScheduleSlotInstanceStatusSuspended: (): string => 'Suspended',
  inventoryScheduleSlotInstanceSuspendLabel: (): string => 'Pause slot',
  inventoryScheduleSlotInstanceResumeLabel: (): string => 'Resume slot',
  inventoryScheduleSlotInstanceSuspendError: (): string => 'Could not pause slot.',
  inventoryScheduleSlotInstanceResumeError: (): string => 'Could not resume slot.',
  occurrenceTaxonomyMenuLabel: (): string => 'Catalog tags',
  occurrenceTaxonomySheetTitle: (): string => 'Session tags',
  occurrenceTaxonomyIntro: (): string =>
    'Optional tags for discover filters. This does not change the outing type guests see.',
  occurrenceTaxonomySaveLabel: (): string => 'Save tags',
  occurrenceTaxonomySavingLabel: (): string => 'Saving…',
  occurrenceTaxonomySaveError: (): string => 'Could not save tags.',
  compositionTaxonomyMenuLabel: (): string => 'Tags',
  compositionTaxonomySheetTitle: (): string => 'Composition tags',
  compositionTaxonomyIntro: (): string =>
    'Optional tags for discover filters on this package or campaign.',
  compositionTaxonomySaveLabel: (): string => 'Save tags',
  compositionTaxonomySavingLabel: (): string => 'Saving…',
  compositionTaxonomySaveError: (): string => 'Could not save tags.',
  placeTaxonomyMenuLabel: (): string => 'Catalog tags',
  placeTaxonomySheetTitle: (): string => 'Place tags',
  placeTaxonomyIntro: (): string =>
    'Optional tags for discover filters on this place submission.',
  placeTaxonomySaveLabel: (): string => 'Save tags',
  placeTaxonomySavingLabel: (): string => 'Saving…',
  placeTaxonomySaveError: (): string => 'Could not save tags.',
  placeSupplyVisibilityMenuLabel: (): string => 'Visibility',
  placeCatalogVisibilitySheetTitle: (): string => 'Place discover visibility',
  facilityCatalogVisibilitySheetTitle: (): string => 'Amenity discover visibility',
  placeSupplyVisibilityIntro: (): string =>
    'Public trails appear on the map for everyone. Members only needs a sign-in. Private is for your crew until you open it up.',
  placeSupplyVisibilitySubmitLabel: (): string => 'Discover visibility',
  placeSupplyVisibilitySubmitHint: (): string =>
    'Who can see this spot on the map after platform approval?',
  placeSupplyVisibilitySaveLabel: (): string => 'Save visibility',
  placeSupplyVisibilitySavingLabel: (): string => 'Saving…',
  placeSupplyVisibilitySaveError: (): string => 'Could not save visibility.',
  placeSupplyVisibilityLabel: (value: 'public' | 'restricted' | 'private'): string => {
    if (value === 'private') return 'Private';
    if (value === 'restricted') return 'Members only';
    return 'Public';
  },
  facilitiesSubmissionsTitle: (): string => 'Your amenities',
  facilitiesSubmissionsEmpty: (): string => 'No operator-managed amenities yet.',
  facilityGraphAddIntro: (): string =>
    'Submit a trail unit, camp spot, toilet, shop visit pin, or other amenity under a site — same flow as Add on the map, scoped to your operator profile.',
  facilityGraphAddCta: (): string => 'Add amenity / unit',
  facilityTaxonomyMenuLabel: (): string => 'Catalog tags',
  facilityTaxonomySheetTitle: (): string => 'Amenity tags',
  facilityTaxonomyIntro: (): string =>
    'Optional tags for discover filters on this amenity submission.',
  facilityTaxonomySaveLabel: (): string => 'Save tags',
  facilityTaxonomySavingLabel: (): string => 'Saving…',
  facilityTaxonomySaveError: (): string => 'Could not save tags.',
  placeGraphAddIntro: (): string =>
    'Add a trail, camp, amenity, or spot — choose a destination on the map flow or name a new area for review.',
  destinationSubmitHubOnlyTitle: (): string => 'Destination hub only',
  destinationSubmitHubOnlyIntro: (): string =>
    'Proposing a whole region without a specific place? Use this after you have a geo ladder node id.',
  destinationSubmitTitle: (): string => 'Propose a destination hub',
  destinationSubmitIntro: (): string =>
    'Submit a curated region for review. When approved it shows on the map and destination pages.',
  destinationSubmitNameLabel: (): string => 'Name',
  destinationSubmitSlugLabel: (): string => 'URL slug',
  destinationSubmitRegionLabel: (): string => 'Region',
  destinationSubmitRegionPlaceholder: (): string => 'Choose region…',
  destinationSubmitMapLabel: (): string => 'Map center',
  destinationSubmitSummaryLabel: (): string => 'Short summary (optional)',
  destinationSubmitGeoNodeLabel: (): string => 'Geo ladder node id',
  destinationSubmitGeoNodePlaceholder: (): string => 'e.g. geo-area-ae-abu-dhabi-al-ain',
  destinationSubmitHeroLabel: (): string => 'Hero image (optional)',
  destinationSubmitCta: (): string => 'Submit for review',
  destinationSubmitSavingLabel: (): string => 'Submitting…',
  destinationSubmitSuccess: (): string => 'Submitted — admins will review your destination hub.',
  destinationSubmitError: (): string => 'Could not submit destination.',
  destinationSubmitRequiredFields: (): string => 'Name, slug, region, and geo ladder node are required.',
  destinationSubmitGeoNodeRequired: (): string => 'Enter the geo ladder node id for this hub (area or locality).',
  destinationSubmitPinRequired: (): string => 'Pin the destination center on the map.',
  destinationsSubmissionsTitle: (): string => 'Your destination proposals',
  destinationsSubmissionsEmpty: (): string => 'No destination proposals yet.',
  destinationStatusPendingReview: (): string => 'Pending review',
  destinationStatusPublished: (): string => 'Published',
  destinationStatusDraft: (): string => 'Draft',
  occurrenceItineraryMenuLabel: (): string => 'Itinerary',
  occurrenceItinerarySheetTitle: (): string => 'Edit itinerary',
  occurrenceItineraryIntro: (): string =>
    'Timed stops joiners see on the activity page. Link catalog places when a stop is at a venue.',
  occurrenceItinerarySaveLabel: (): string => 'Save itinerary',
  occurrenceItinerarySavingLabel: (): string => 'Saving…',
  occurrenceItinerarySaveError: (): string => 'Could not save itinerary.',
  occurrenceItineraryEmptyHint: (): string =>
    'No steps yet. Add stops with optional place links.',
  occurrenceItineraryAddStepLabel: (): string => 'Add step',
  occurrenceItineraryTitleLabel: (): string => 'Title',
  occurrenceItineraryKindLabel: (): string => 'Step kind',
  occurrenceItineraryTimeLabel: (): string => 'Time label',
  occurrenceItineraryNoteLabel: (): string => 'Note',
  occurrenceItineraryLinkedPlaceLabel: (): string => 'Linked place',
  occurrenceItineraryLinkedPlaceHint: (): string =>
    'Joiners can open the linked place from activity detail.',
  occurrenceItineraryLinkedFacilityLabel: (): string => 'Linked facility',
  occurrenceItineraryFacilityPlaceholder: (): string => 'Optional amenity on this place',
  occurrenceItineraryFacilityHint: (): string =>
    'Optional amenity along the linked place (toilets, trailhead unit, etc.).',
  occurrenceItineraryFacilityEmptyHint: (): string =>
    'No catalog facilities are linked to this place yet.',
  occurrenceItineraryPlacePlaceholder: (): string => 'Optional catalog place',
  occurrenceItineraryTitlePlaceholder: (): string => 'e.g. Meet at trailhead',
  occurrenceItineraryNotePlaceholder: (): string => 'Optional detail for joiners',
  occurrenceItineraryTimePlaceholder: (): string => '7:00 AM',
  occurrenceItineraryStepHeading: (index: number): string => `Step ${index + 1}`,
  occurrenceItineraryRemoveStepAria: (index: number): string => `Remove step ${index + 1}`,
  workspaceTeamRosterInviteLead: (): string => 'Add guides and admins by email.',
  workspaceTeamRosterMemberSignupHint: (): string =>
    'They must already be signed up on UAE Trail — ask them to create an account first if they have not.',
  occurrenceItineraryStepKindLabel: (kind: string): string => {
    switch (kind) {
      case 'meet':
        return 'Meet';
      case 'start':
        return 'Start';
      case 'break':
        return 'Break';
      case 'summit':
        return 'Summit';
      case 'camp':
        return 'Camp';
      case 'end':
        return 'End';
      default:
        return kind;
    }
  },
} as const;