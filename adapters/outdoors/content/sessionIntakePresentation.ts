/**
 * Session / place create intake labels — outdoors adapter only.
 */
import type { CreateSessionIntakeForm } from '@uaetrail/shared-types/compat';
import type { AddPlaceKind } from '../../../src/discovery/discoveryPortExploreCreateFlow';

const SESSION: Record<CreateSessionIntakeForm, { label: string; emoji: string }> = {
  hiking: { label: 'Hiking', emoji: '🥾' },
  camping: { label: 'Camping', emoji: '⛺' },
  rideshare: { label: 'Rideshare', emoji: '🚗' },
  event: { label: 'Outdoor event', emoji: '🏃' },
  activity: { label: 'Others', emoji: '✨' },
};

const PLACE_MENU: Record<AddPlaceKind, { label: string; emoji: string }> = {
  hiking: { label: 'Hiking Trail', emoji: '🥾' },
  camping: { label: 'Camping Spots', emoji: '⛺' },
  facility: { label: 'Facilities', emoji: '🚻' },
  event: { label: 'Others', emoji: '✨' },
  rideshare: { label: 'Rideshare', emoji: '🚗' },
  shop: { label: 'Shop', emoji: '🛍️' },
};

const PLACE_WIZARD: Record<string, { label: string; emoji: string }> = {
  hiking: { label: 'Hiking trail', emoji: '🥾' },
  camping: { label: 'Camping spot', emoji: '⛺' },
  outdoor_other: { label: 'Outdoor spot', emoji: '📍' },
  event: { label: 'Other', emoji: '✨' },
};

export const sessionIntakePresentation = (
  kind: CreateSessionIntakeForm
): { label: string; emoji: string } => SESSION[kind];

export const placeAddMenuPresentation = (
  kind: AddPlaceKind
): { label: string; emoji: string } => PLACE_MENU[kind];

export const placeWizardPresentation = (kind: string): { label: string; emoji: string } =>
  PLACE_WIZARD[kind] ?? { label: 'Place', emoji: '📍' };