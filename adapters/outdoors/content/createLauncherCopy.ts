/** Create launcher copy — outdoors adapter pack (REF-8). */
import type { CreateSessionIntakeForm, CreateWrites } from '@uaetrail/shared-types/compat';
import type { AddPlaceKind } from '../../../src/discovery/discoveryPortExploreCreateFlow';
import {
  placeAddMenuIntakeKindsForBuild,
  placeWizardIntakeKindsForBuild,
  sessionIntakeKindsForBuild,
} from '../../../src/config/sessionIntakeForBuild';
import { exploreCreateOpenIntentHint } from '../../../src/content/deployExploreMatchingUpl';
import {
  placeAddMenuPresentation,
  placeWizardPresentation,
  sessionIntakePresentation,
} from './sessionIntakePresentation';
import { UPL_INTENT_FIXED_MENU, UPL_INTENT_OPEN_ACTION } from '../../../src/content/upl-glossary';

export const createLauncherCopy = {
  fabSessionCreateLabel: (): string => 'Create session',
  menuSessionCreateOptionLabel: (): string => 'Create session',
  fabPlaceLabel: (): string => 'Add place',
  menuPlaceOptionLabel: (): string => 'Add on map',
  fabShareAvailabilityLabel: (): string => UPL_INTENT_OPEN_ACTION,
  destinationSessionCreatePeekLabel: (): string => 'Create session',
  destinationSessionCreatePeekAria: (): string => 'Create a session here',
  tripSessionKindOptions: (): ReadonlyArray<{
    kind: CreateSessionIntakeForm;
    label: string;
    emoji: string;
  }> =>
    sessionIntakeKindsForBuild().map((kind) => ({
      kind,
      ...sessionIntakePresentation(kind),
    })),
  placeAddMenuOptions: (): ReadonlyArray<{
    kind: AddPlaceKind;
    label: string;
    emoji: string;
  }> =>
    placeAddMenuIntakeKindsForBuild().map((kind) => ({
      kind,
      ...placeAddMenuPresentation(kind),
    })),
  addPlaceKindOptions: (): ReadonlyArray<{
    kind: string;
    label: string;
    emoji: string;
  }> =>
    placeWizardIntakeKindsForBuild().map((kind) => ({
      kind,
      ...placeWizardPresentation(kind),
    })),
  sessionKindEmoji: (kind: CreateSessionIntakeForm): string =>
    sessionIntakePresentation(kind).emoji,
  addPlaceKindEmoji: (kind: string): string | undefined =>
    placeWizardPresentation(kind).emoji,
  menuSessionKindHint: (): string =>
    'Choose a session kind — hike, camp, group ride, meetup, …',
  menuOptions(): Array<{
    top: CreateWrites;
    label: string;
    hint: string;
    emoji: string;
  }> {
    return [
      {
        top: 'activity',
        label: this.menuSessionCreateOptionLabel(),
        hint: this.menuSessionKindHint(),
        emoji: '🧭',
      },
      {
        top: 'place',
        label: this.menuPlaceOptionLabel(),
        hint: 'Contribute to the community by adding places and facilities',
        emoji: '📍',
      },
    ];
  },
  availabilityModeFixedHint: (): string =>
    'Set a time and place — host a meetup on the map',
  availabilityModeOptions(): Array<{
    mode: 'fixed' | 'open';
    label: string;
    hint: string;
    emoji: string;
  }> {
    return [
      {
        mode: 'fixed',
        label: UPL_INTENT_FIXED_MENU,
        hint: this.availabilityModeFixedHint(),
        emoji: '📌',
      },
      {
        mode: 'open',
        label: UPL_INTENT_OPEN_ACTION,
        hint: exploreCreateOpenIntentHint(),
        emoji: '📅',
      },
    ];
  },
} as const;