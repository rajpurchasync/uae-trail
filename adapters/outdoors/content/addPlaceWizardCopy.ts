/** Add-place / facility wizard — outdoors adapter pack (REF-8). */
import type { CreateWizardKind } from '../../../src/discovery/discoveryPortExploreCreateWizard';
import type {
  AddFlowStepId,
  AddPlaceKind,
  FacilityAddStepId,
} from '../../../src/discovery/discoveryPortExploreCreateFlow';
import type { DeployAddSubmitSuccessVariant } from '../../../src/content/platformAddPlaceWizardCopy';

export const addPlaceWizardCopy = {
  whereStepHint: (kind: CreateWizardKind | string): string => {
    if (kind === 'camping') {
      return 'Choose where campers will meet or set up.';
    }
    return 'Choose where you’ll start from.';
  },
  whereStepMapRowTitle: (kind: CreateWizardKind | string): string =>
    kind === 'camping' ? 'Camp location' : 'Location pin',
  sheetTitle: (): string => 'Add on map',
  wideTitle: (_kind: AddPlaceKind): string => '',
  profileIncompleteForPublish: (): string =>
    'Finish your profile first — then you can publish this plan on the map.',
  flowStepTitle: (step: AddFlowStepId, kind: AddPlaceKind): string | null => {
    switch (step) {
      case 'title':
        return 'Title';
      case 'hubPlace':
        return null;
      case 'location':
        if (kind === 'hiking') return 'Starting point';
        if (kind === 'camping') return 'Camp location';
        if (kind === 'shop') return 'Location pin';
        return 'Pin location';
      case 'image':
        return kind === 'hiking' || kind === 'camping' ? 'Photos' : kind === 'shop' ? 'Image' : 'Add image';
      case 'shop_keywords':
        return 'Search keywords';
      case 'shop_delivery':
        return 'Delivery';
      case 'shop_phone':
        return 'Phone';
      case 'shop_email':
        return 'Email';
      case 'surface':
        return 'Surface type';
      case 'description':
        return 'Description';
      case 'about':
        return 'About';
      case 'trail_stats':
        return 'Trail distance & elevation';
      case 'transport':
        return 'Transport accessible';
      case 'difficulty':
        return kind === 'hiking' ? 'Difficulty' : 'Difficulty level';
      case 'parking':
        return 'Pin parking location';
      case 'contact':
        return 'Add contact';
      case 'review':
        return kind === 'hiking' || kind === 'camping' || kind === 'shop' ? 'Preview' : 'Preview & submit';
      default:
        return null;
    }
  },
  facilityFlowStepTitle: (_step: FacilityAddStepId): string | null => null,
  titlePlaceholder: (kind: AddPlaceKind): string => {
    if (kind === 'hiking') return 'e.g. Wadi Shawka loop';
    if (kind === 'camping') return 'e.g. Al Qudra lakes camp';
    if (kind === 'shop') return 'e.g. Adventure HQ';
    return 'e.g. Kite Beach run spot';
  },
  descriptionPlaceholder: (kind: AddPlaceKind): string => {
    if (kind === 'shop') return 'What should people know about this shop? Gear, hours, or why it is useful nearby.';
    if (kind === 'hiking') return 'Trail highlights, distance, best season, and anything hikers should know…';
    if (kind === 'camping') return 'What makes this spot good for camping? Access, facilities, and tips…';
    return 'Describe the place and why outdoor lovers should know about it…';
  },
  optionalLandmarkPlaceholder: (): string => 'e.g. Wadi Shawka Dam, Hatta visitor park',
  facilityParentPlaceTitle: (): string | null => null,
  facilityParentPlaceHint: (): string | null => null,
  facilityParentPlaceSkip: (): string | null => null,
  hubPlaceIntro: (allowNewDestination: boolean): string | null => {
    if (!allowNewDestination) {
      return 'Every facility belongs to a registered destination. You will pin the exact location on the next step.';
    }
    return 'Pick a listed destination if this pin belongs there. If it is a new place — like Wadi Al Helo — name the new destination. Admin will approve the destination and the place together.';
  },
  hubPlaceSelectLabel: (): string | null => 'Listed destination',
  hubPlaceSelectPlaceholder: (): string | null => 'Select destination…',
  hubPlaceNewNameLabel: (): string | null => 'Or name a new destination',
  hubPlaceNewNamePlaceholder: (): string | null => 'e.g. Wadi Al Helo',
  hubPlaceProposedBlurb: (name: string): string | null => {
    const trimmed = name.trim();
    return `“${trimmed}” will be submitted as a new destination. The place and the destination stay pending until an admin approves both.`;
  },
  showOptionalLandmarkField: (kind: AddPlaceKind): boolean =>
    kind === 'hiking' || kind === 'camping' || kind === 'event',
  locationPinHint: (kind: AddPlaceKind): string => {
    if (kind === 'hiking') return 'Pin where the trail starts.';
    if (kind === 'camping') return 'Pin the camp location on the map.';
    if (kind === 'shop') return 'Pin where your shop is on the map.';
    return 'Pin this spot on the map.';
  },
  locationMapRowTitle: (kind: AddPlaceKind): string => {
    if (kind === 'hiking') return 'Starting point';
    if (kind === 'camping') return 'Camp location';
    if (kind === 'shop') return 'Shop pin';
    return 'Location pin';
  },
  facilityLocationMapRowTitle: (): string | null => null,
  reviewSubmitButtonLabel: (): string | null => null,
  reviewEditStepLabel: (_step: AddFlowStepId): string | null => null,
  reviewFooter: (_kind: AddPlaceKind): string | null => null,
  submitSuccessTitle: (): string | null => null,
  submitViewCta: (): string | null => null,
  pendingNote: (): string | null => null,
  submitSuccessBody: (_input: {
    variant: DeployAddSubmitSuccessVariant;
    activityType?: string | null;
  }): string | null => null,
  kindChromeTitle: (kind: AddPlaceKind): string => {
    if (kind === 'hiking') return 'Hiking Trails';
    if (kind === 'camping') return 'Camping Spots';
    if (kind === 'shop') return 'Shops';
    if (kind === 'facility') return 'Facility';
    if (kind === 'rideshare') return 'Rideshare';
    return 'Others';
  },
  aboutDescriptionPlaceholder: (kind: AddPlaceKind): string | null => {
    if (kind === 'hiking') {
      return 'Trail highlights, best season, water, shade, and what hikers should know…';
    }
    if (kind === 'camping') {
      return 'What makes this spot good for camping? Access, shade, facilities, and tips…';
    }
    return null;
  },
  transportStepHint: (kind: 'hiking' | 'camping'): string =>
    kind === 'hiking'
      ? 'How can people reach the trailhead?'
      : 'How can people reach the camp area?',
  familyFriendlyCheckboxLabel: (): string => 'Family-friendly spot',
  genericReviewFooterFallback: (): string =>
    'Your venue will be reviewed before it appears on the map for others to discover and host at.',
  facilityTitlePlaceholder: (): string => 'e.g. Hatta Dam car park',
} as const;