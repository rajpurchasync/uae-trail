/** Community discover — outdoors adapter pack (REF-8). */
import type { CommunityJoinPolicy } from '@uaetrail/shared-types/compat';

export const communityDiscoverCopy = {
  joinPolicyLabel: (policy: CommunityJoinPolicy): string => {
    switch (policy) {
      case 'open':
        return 'Open to join';
      case 'request':
        return 'Host approval';
      case 'invite':
        return 'Invite only';
      default:
        return policy;
    }
  },
  outingsEmptyTitle: (): string => 'Outings on the map soon',
  outingsEmptyBody: (): string =>
    'When this community hosts hikes, camps, and group outings, they’ll show up here and on Explore.',
  metaDescriptionDefault: (communityName: string): string =>
    `Find your people with ${communityName} on UAE Trail`,
  navSessionsJumpLabel: (): string => 'Activities',
  navCoHostsJumpLabel: (): string => 'Co-hosts',
  navHostJumpLabel: (): string => 'Host',
  outingsSectionTitle: (): string => 'Outings',
  memberJoinedAsideBody: (): string =>
    'You’ll see community outings here when hosts publish them on the map.',
  outingsLoading: (): string => 'Loading outings…',
  hostEditSectionTitle: (): string => 'Host',
  linkPublishedSessionTitle: (): string => 'Link a published outing',
  linkPublishedSessionHint: (): string =>
    'Paste an activity id from a published plan you host — it will show under Outings.',
  linkSessionActivityIdPlaceholder: (): string => 'Activity id',
  linkSessionButton: (): string => 'Link outing',
  linkSessionLinking: (): string => 'Linking…',
  linkSessionError: (): string => 'Could not link outing.',
  inviteOnlyJoinHint: (): string => 'Invite-only — ask the host for an invite.',
  policiesEmpty: (): string =>
    'House rules and expectations will appear here when the host adds them.',
  hostManageSuspendedTitle: (): string => 'Community paused',
  hostManageSuspendedBody: (): string =>
    "New people can't find this club on Explore until you reactivate it.",
  hostManageVisibilityBody: (): string =>
    'Pause discovery without deleting your community — members with a direct link can still open this page while you are host.',
  hostManageCoHostsSectionTitle: (): string => 'Co-hosts',
  hostManageCoHostsIntro: (): string =>
    'Co-hosts can approve members, edit the profile, and link outings — only you can add or remove them.',
  hostManageCoHostRoleLabel: (): string => 'Co-host',
  hostManageMakeCoHost: (): string => 'Make co-host',
  hostManageRemoveCoHost: (): string => 'Remove co-host',
  hostManageAddCoHostError: (): string => 'Could not add co-host.',
  hostManageRemoveCoHostError: (): string => 'Could not remove co-host.',
  createDialogTitle: (): string => 'Create community',
  createDialogIntro: (): string =>
    'Discoverable clubs live on the map. You host the page — private teams stay separate.',
  createNamePlaceholder: (): string => 'e.g. Dubai weekend hikers',
  createPublishLabel: (): string => 'Publish community',
  createPublishingLabel: (): string => 'Publishing…',
  createCommunityNameLabel: (): string => 'Community name',
  createSummaryLabel: (): string => 'Short summary',
  createSummaryPlaceholder: (): string => 'One line so people know your vibe',
  createBannerLabel: (): string => 'Banner image URL',
  createPrimaryAreaLabel: (): string => 'Primary emirate',
  createJoinPolicyLabel: (): string => 'Who can join',
  createCancelLabel: (): string => 'Cancel',
  createUrlPrefix: (): string => 'URL: /clubs/',
  createError: (): string => 'Could not create community. Try a different name.',
} as const;