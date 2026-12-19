/** Publisher storefront — outdoors adapter pack (REF-8). */
import type { TenantStorefrontDetailTabId } from '../../../src/operator/public/tenantStorefrontDetailTab';

export const publisherStorefrontCopy = {
  meta: {
    defaultDescription: (publisherName: string): string =>
      `Outdoor activities and hikes with ${publisherName} in the UAE.`,
    imageAlt: (publisherName: string): string => `${publisherName} — UAE Trail host`,
    shareText: (publisherName: string): string =>
      `Check out ${publisherName} on UAE Trail — hikes, camps, and outdoor activities in the UAE.`,
  },
  notFound: {
    title: (): string => "We couldn't find this host",
  },
  owner: {
    livePageIntro: (publicProfileLabel: string): string =>
      `This is your ${publicProfileLabel} — what visitors see when they browse your activities.`,
    editToggleOpen: (): string => 'Edit public profile',
    editToggleClose: (): string => 'Close editor',
  },
  tabs: {
    label: (id: TenantStorefrontDetailTabId): string => {
      if (id === 'about') return 'About';
      if (id === 'contact') return 'Contact';
      return 'Activities';
    },
    ariaLabel: (): string => 'Host profile sections',
  },
  follow: {
    loginForAlerts: (): string => 'Log in to follow host outing alerts',
  },
  stats: {
    team: (): string => 'Team',
    upcoming: (): string => 'Upcoming',
    rating: (): string => 'Rating',
    ratingWithCount: (count: number): string => `Rating (${count})`,
  },
  outings: {
    sectionTitle: (): string => 'Activities hosted',
    emptyMessage: (): string => 'No upcoming activities scheduled.',
  },
  team: {
    heading: (): string => 'Team',
    introOwner: (): string => 'Guides and admins who help run activities.',
    introVisitor: (): string => 'People who help run these adventures.',
    manageLink: (): string => 'Manage team →',
  },
  ownerEdit: {
    formTitle: (): string => 'Edit public profile',
    aboutPlaceholder: (): string =>
      'Tell visitors about your experience and what makes your activities special...',
    certificatesPlaceholder: (): string =>
      'First-aid certified, wilderness guide training...',
    notableLabel: (): string => 'Notable hikes & activities',
    notablePlaceholder: (): string => 'Jebel Jais summit, Wadi Shawka...',
    notableDisplayHeading: (): string => 'Notable hikes',
    cancel: (): string => 'Cancel',
    save: (): string => 'Save profile',
    saving: (): string => 'Saving…',
  },
} as const;