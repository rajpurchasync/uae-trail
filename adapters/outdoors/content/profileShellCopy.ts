/** Profile / settings shell — outdoors adapter pack (REF-8). */
import type { OwnedHostProfileDTO } from '@uaetrail/shared-types/compat';

export const profileShellCopy = {
  settingsSurfaceTitle: (): string => 'Settings',
  profileHubBackLabel: (): string => 'Profile',
  profileEditShellTitle: (): string => 'Edit profile',
  hamburgerProfileLabel: (): string => 'Profile',
  settingsSafetySectionLabel: (): string => 'Safety & emergency',
  settingsSafetySectionDescription: (): string => 'Blood group, ICE contact, verification',
  settingsSafetyGuestDescription: (): string => 'Log in to save medical notes',
  memberShareTitle: (displayName: string): string => `${displayName} on UAE Trail`,
  memberShareText: (displayName: string): string =>
    `${displayName} on UAE Trail — find hikes, camps, and outdoor activities across the UAE.`,
  memberPublicShareText: (displayName: string, ownedProfiles: OwnedHostProfileDTO[]): string => {
    if (ownedProfiles.some((profile) => profile.type === 'agency' || profile.type === 'guide')) {
      return `Check out ${displayName} on UAE Trail — hikes, camps, and outdoor activities in the UAE.`;
    }
    if (ownedProfiles.some((profile) => profile.type === 'shop')) {
      return `Check out ${displayName}'s shop on UAE Trail — outdoor gear and picks in the UAE.`;
    }
    return `Join ${displayName} on UAE Trail — find your crew and get outside together in the UAE.`;
  },
  memberOwnedPublisherPresenceBlurb: (): string =>
    'Guides and agencies host activities on UAE Trail. Gear shops can pin a store on the map or list as an online partner — separate from your personal account.',
} as const;