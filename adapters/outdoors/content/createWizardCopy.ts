/** Session create wizard — outdoors adapter pack (REF-8). */
import type {
  CreateWizardKind,
  CreateFlowStepId,
  CreateFlowStepTitleOptions,
} from '../../../src/discovery/discoveryPortExploreCreateWizard';
import type {
  DeployCreateWizardTopicOption,
  DeployVehicleAccessOption,
} from '../../../src/content/platformCreateWizardCopy';

export const createWizardCopy = {
  editTitle: (): string => 'Edit outing',
  hostRootTitle: (): string => 'Host an outing',
  wideDetailsTitle: (): string => 'Outing details',
  communityHostTitlePlaceholder: (): string =>
    'Run, jog, trail run — whatever gets you outside.',
  titleValidationMessage: (): string => 'Give your outing a title.',
  hikingTrailDifficultyValidationMessage: (): string => 'Choose trail difficulty.',
  flowStepTitle: (
    step: CreateFlowStepId,
    kind: CreateWizardKind,
    options: CreateFlowStepTitleOptions = {}
  ): string | null => {
    const { communityHostFlow = false } = options;
    const hikingHost = kind === 'hiking' && !communityHostFlow;
    const campingHost = kind === 'camping' && !communityHostFlow;
    const eventHost = kind === 'event' && !communityHostFlow;
    const rideshareHost = kind === 'rideshare' && !communityHostFlow;
    const structuredHost =
      hikingHost || campingHost || eventHost;
    const activityHost = kind === 'activity' && !communityHostFlow;

    if (step === 'route') return 'From & to';
    if (step === 'activity_type') return 'Activity type';
    if (step === 'title') {
      if (communityHostFlow) return 'What do you want to do?';
      if (structuredHost || rideshareHost || activityHost) return 'Give it a title';
      if (kind === 'event') return 'Event title';
      if (kind === 'rideshare') return 'Give it a title';
      return 'Activity title';
    }
    if (step === 'when') {
      if (communityHostFlow) return 'When';
      if (structuredHost || rideshareHost || activityHost) return 'When are you going?';
      return 'Activity date & time';
    }
    if (step === 'meeting') {
      if (hikingHost) return 'Where do you start?';
      if (activityHost) return 'Going from';
      if (eventHost) return 'Meeting point';
      if (rideshareHost) return 'Going from';
      return kind === 'rideshare' ? 'Going from' : 'Where are you going from?';
    }
    if (step === 'to') return rideshareHost || kind === 'rideshare' ? 'Destination' : 'To location';
    if (step === 'audience') {
      if (communityHostFlow) return 'Who can join?';
      if (structuredHost || rideshareHost || activityHost) return 'Who can join?';
      return 'Who can attend?';
    }
    if (step === 'destination' && campingHost) return 'Where are you camping?';
    if (step === 'destination' && hikingHost) return 'Where are you going?';
    if (step === 'destination' && eventHost) return 'Where is it happening?';
    if (step === 'difficulty' && hikingHost) return 'How difficult is the hike?';
    if (step === 'difficulty') return 'Difficulty';
    if (step === 'about_trail' && campingHost) return 'About this camp';
    if (step === 'about_trail' && hikingHost) return 'About the trail';
    if (step === 'about_trail' && eventHost) return 'About this event';
    if (step === 'meeting_point') {
      if (activityHost) return 'Where (meeting)';
      return 'Meeting point';
    }
    if (step === 'join_kit') {
      if (hikingHost || eventHost) return 'What to bring';
      return 'What joiners should bring or know';
    }
    if (step === 'spots' && (structuredHost || activityHost)) return 'Participants';
    if (step === 'spots' && rideshareHost) return 'Seats';
    if (step === 'price') return 'Price';
    if (step === 'package_inclusions') return "What's included";
    if (step === 'information') return kind === 'hiking' ? 'Information & rules' : 'Information';
    if (step === 'rideshare') return 'Rideshare';
    if (step === 'transportation') return 'Transportation';
    if (step === 'where') return kind === 'camping' ? 'Camp location' : 'Where are you going from?';
    if (step === 'instructions') {
      if (rideshareHost) return 'What riders should know';
      if (activityHost) return 'Instructions';
      return structuredHost || kind === 'rideshare' ? 'Instructions' : 'Before they join';
    }
    if (step === 'spots') return kind === 'rideshare' ? 'Seats' : 'Spots';
    if ((structuredHost || activityHost) && step === 'publish') return 'Preview and publish';
    return 'Preview & publish';
  },
  createIntroPrompt: (): string | null => null,
  profileIncompleteCta: (): string => 'Complete your profile first',
  publishButtonLabel: (): string => 'Publish',
  publishReadyBlurb: (): string =>
    'Publishing adds your activity to the explore map at the pin you chose. You can manage it from Plan.',
  publishPrivateBlurb: (): string =>
    'Private activities are not shown on the public explore map. Share the activity link with your group after publishing.',
  publishPendingPlaceBlurb: (): string =>
    'This spot isn’t in the registry yet. We’ll send it for admin review — your outing goes live on the map and in search once it’s approved.',
  publishSuccessTitle: (pendingVenue: boolean): string =>
    pendingVenue ? 'Submitted for review' : 'Activity published',
  publishSuccessBody: (input: {
    joinModePrivate: boolean;
    kind: CreateWizardKind;
    pendingVenue: boolean;
    ridesharePendingDestination: boolean;
  }): string => {
    if (input.joinModePrivate) {
      return 'Share the link with your group. They sign in to view and join — this activity will not appear on the public map.';
    }
    if (input.kind === 'rideshare' && input.ridesharePendingDestination) {
      return 'Your ride is saved. It appears on discover when the destination place is approved.';
    }
    if (input.kind === 'rideshare') {
      return 'Your ride is published. Share it or link it to another session from the detail page.';
    }
    if (input.pendingVenue) {
      return 'Your activity and the new place are pending admin review. Nothing is on the map or in search until they are approved.';
    }
    return 'Your activity is on the map. Share it or open it from Plan.';
  },
  publishViewCta: (): string => 'View activity',
  createTopicIntro: (): string | null => 'What kind of plan are you putting on the map?',
  createTopicOptions: (): DeployCreateWizardTopicOption[] => [
    { value: 'run', title: 'Run / jog', subtitle: 'Trail run, park run, group jog' },
    { value: 'climb', title: 'Climb', subtitle: 'Bouldering, crag, indoor-outdoor' },
    { value: 'yoga', title: 'Yoga & wellness', subtitle: 'Outdoor stretch, breathwork' },
    { value: 'social', title: 'Social outing', subtitle: 'Beach walk, picnic, easy meetup' },
    { value: 'workshop', title: 'Workshop', subtitle: 'Skills, cleanup, learn together' },
    { value: 'other', title: 'Other', subtitle: 'Anything that gets people outside' },
  ],
  chooseTypeValidationMessage: (): string | null => null,
  createTitlePlaceholder: (
    kind: CreateWizardKind,
    options: CreateFlowStepTitleOptions = {}
  ): string => {
    if (options.communityHostFlow) {
      return 'Run, jog, trail run — whatever gets you outside.';
    }
    switch (kind) {
      case 'hiking':
        return 'e.g. Sunrise hike at Wadi Shawka';
      case 'camping':
        return 'e.g. Weekend camp at Al Qudra';
      case 'event':
        return 'e.g. Trail run at Kite Beach';
      case 'activity':
        return 'e.g. Sunrise yoga at the beach';
      case 'rideshare':
        return 'e.g. Ride to Hatta Friday morning';
      default:
        return 'Describe your plan in a few words';
    }
  },
  defaultDescription: (kind: CreateWizardKind): string => {
    if (kind === 'rideshare') {
      return 'Shared ride on the map. Connect with travelers heading the same way across the UAE.';
    }
    if (kind === 'camping') {
      return 'Camping meetup pinned on the map. Bring your gear and join other outdoor lovers in the UAE.';
    }
    if (kind === 'event') {
      return 'Outdoor event pinned on the map. Open to travelers who want to join and explore together.';
    }
    if (kind === 'activity') {
      return 'Group activity on the map — find your crew and get outside together.';
    }
    return 'Hiking outing pinned on the map. Lace up and join fellow trail lovers for a day outdoors in the UAE.';
  },
  destinationFindPlaceholder: (): string => 'e.g. Wadi Shawka, Hatta, Shawka loop',
  hikingDestinationCustomNamePlaceholder: (): string => 'e.g. Wadi Shawka loop',
  campingDestinationCustomNamePlaceholder: (): string => 'e.g. Al Qudra lakes overnight',
  eventDestinationCustomNamePlaceholder: (): string => 'e.g. Kite beach community run',
  vehicleAccessOptions: (): DeployVehicleAccessOption[] => [
    {
      value: 'sedan',
      title: 'Reachable by sedan',
      subtitle: 'Standard car access to the camp area',
    },
    { value: '4x4', title: '4x4 required', subtitle: 'Off-road or sand access needs a 4x4' },
  ],
  transportationStepHint: (input: {
    activityFlow?: boolean;
    campingFlow?: boolean;
    hikingFlow?: boolean;
  }): string | undefined => {
    if (input.activityFlow) return 'How can people reach the meeting spot?';
    if (input.campingFlow) return undefined;
    if (input.hikingFlow) return 'How can people reach the trailhead?';
    return 'How can people reach the event?';
  },
  hikingDestinationCustomNameLabel: (): string => 'Trail or area',
  hikingDifficultyStepIntro: (): string =>
    'Set difficulty and trail stats for this outing — registry trails prefill when you pick one.',
  hikingAboutTrailPlaceholder: (): string =>
    'Distance, terrain, pace, what makes this hike special…',
  hikingAboutTrailAriaLabel: (): string => 'About the trail',
  campingAboutTrailPlaceholder: (): string =>
    'Access, facilities, pace, and what joiners should know about this camp…',
  destinationLeafSelectPlaceholder: (placeType: 'hiking' | 'camping' | 'event' | string): string => {
    if (placeType === 'camping') return 'Select camp spot…';
    if (placeType === 'event') return 'Select venue…';
    return 'Select trail…';
  },
  customPlaceNameRequirementLine: (kind: CreateWizardKind, trailName: string): string | null => {
    const name = trailName.trim();
    if (!name) return null;
    if (kind === 'hiking') return `Trail: ${name}`;
    if (kind === 'camping') return `Camp: ${name}`;
    if (kind === 'event') return `Venue: ${name}`;
    return null;
  },
  campingDestinationCustomNameLabel: (): string => 'Camp or area name',
  campingAboutTrailAriaLabel: (): string => 'About this camp',
  catalogLeafUnlinkedDestinationWarning: (): string =>
    'This trail isn’t linked to a destination yet. Pick another listed trail, or add a new one.',
  destinationClearLeafSelectionLabel: (): string => 'Clear trail selection',
  locationPickerHint: (
    kind: CreateWizardKind,
    precision: 'general' | 'specific'
  ): string => {
    if (precision === 'general') {
      return "If you're not sure about the exact spot, use general area";
    }
    if (kind === 'camping') return 'Pinch or drag to zoom — place the camp spot on the map';
    if (kind === 'rideshare') return 'Pinch or drag to zoom — place the pin on the map';
    return 'Pinch or drag to zoom — place the pin on the map';
  },
  composeItineraryStepIntro: (): string =>
    'Optional stops along your plan. Joiners see these on the activity page — skip if you do not need a route.',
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