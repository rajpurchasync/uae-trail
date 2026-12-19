/** Chat inbox UPL — outdoors adapter pack (REF-8). */
import type { ActivityGroupChatPostPolicy } from '@uaetrail/shared-types/compat';
import { PRODUCT_FRIENDS_SURFACE_LABEL, PRODUCT_GROUPS_SURFACE_LABEL } from '../../../src/content/productNorthStar';

export const chatInboxCopy = {
  sessionsFilterLabel: (): string => 'Outing chats',
  hubSessionSectionLabel: (): string => 'Outing chats',
  hubRestSectionLabel: (): string => 'Messages',
  threadTypeBadge: (kind: 'direct' | 'user-group' | 'activity-chat'): string | null => {
    if (kind === 'direct') return PRODUCT_FRIENDS_SURFACE_LABEL;
    if (kind === 'user-group') return PRODUCT_GROUPS_SURFACE_LABEL;
    if (kind === 'activity-chat') return 'Outing';
    return null;
  },
  hubEmptyTitle: (filteredEmpty: boolean): string =>
    filteredEmpty ? 'No matches' : 'Your inbox is quiet',
  hubEmptyBody: (filteredEmpty: boolean): string => {
    if (filteredEmpty) return 'Try another filter or clear search.';
    return 'Outing group chats show up when you join a plan. Direct messages land here too.';
  },
  composeSessionHint: (): string =>
    'Outing group chats show up in your inbox when you join a plan.',
  desktopPickThreadHint: (): string =>
    'Pick a conversation to read and reply. Outing chats and direct messages stay in this list.',
  activityLinkPreviewKindLabel: (): string => 'Outing',
  activityLinkPreviewFallback: (siteBrand: string): string =>
    `View outing on ${siteBrand}`,
  activityLinkPreviewUntitled: (): string => 'Outdoor plan',
  groupWallThreadEmptyHint: (input: { canPost: boolean; sessionLinked: boolean }): string => {
    if (!input.canPost) return 'Admins can post updates here.';
    if (input.sessionLinked) {
      return 'Say hello in the outing thread.';
    }
    return 'Say hello to the group.';
  },
  groupsAdminSessionThreadsSectionTitle: (): string => 'Outing chats',
  groupsAdminSessionChatRowLabel: (): string => 'Outing group chat',
  groupsAdminSessionChatRowSubtitle: (): string =>
    'Everyone going on this outing',
  inboxQuickSortPills: (): Array<{
    key: 'all' | 'unread' | 'groups' | 'session_chats' | 'people';
    label: string;
  }> => [
    { key: 'all', label: 'All' },
    { key: 'unread', label: 'Unread' },
    { key: 'groups', label: PRODUCT_GROUPS_SURFACE_LABEL },
    { key: 'session_chats', label: chatInboxCopy.sessionsFilterLabel() },
    { key: 'people', label: PRODUCT_FRIENDS_SURFACE_LABEL },
  ],
  activityChatCalloutLoading: (): string => 'Loading group chat…',
  activityChatCalloutUnavailable: (): string =>
    'Group chat will open once the host publishes this outing.',
  activityChatCalloutTitle: (): string => 'Group chat',
  activityChatCalloutBodyMember: (): string =>
    'Coordinate with the host and other confirmed joiners in one thread.',
  activityChatCalloutBodyGuest: (): string =>
    'You’re confirmed on this outing — join the group chat to coordinate with everyone going.',
  activityChatCalloutOpenButton: (): string => 'Open group chat',
  activityChatCalloutJoinButton: (): string => 'Join group chat',
  activityChatErrorLoad: (): string => 'Could not load group chat.',
  activityChatErrorJoin: (): string => 'Could not join group chat.',
  activityChatErrorOpen: (): string => 'Could not open group chat.',
  activityChatErrorLeave: (): string => 'Could not leave group chat.',
  activityChatLeaveConfirm: (): string =>
    'Leave this group chat? You can rejoin anytime while you’re still on the outing.',
  activityDetailRosterTabLabel: (): string => 'Going',
  activityDetailRosterLockedHint: (): string =>
    'Join this outing to see who’s going and open the group chat.',
  activityDetailHostRosterToolsHint: (): string =>
    'Host tools · roster',
  groupSummaryViewSessionLabel: (): string => 'View outing',
  socialGraphSessionGroupsEmptyTitle: (): string =>
    'No outing groups yet',
  socialGraphSessionGroupsEmptyBody: (): string =>
    'Join an activity — we spin up a group chat for everyone going.',
  adminSocialGroupActivityTypeLabel: (): string => 'Outing group chat',
  groupChatPostPolicyLabel: (policy: ActivityGroupChatPostPolicy): string => {
    if (policy === 'all_participants') {
      return 'Everyone going can post';
    }
    return 'Only you (host) can post';
  },
  activityGroupChatPostPolicyCardTitle: (): string => 'Group chat',
  activityGroupChatPostPolicyCardDescription: (): string =>
    'Who can send messages in this outing’s group chat.',
  activityGroupChatPostPolicySaveError: (): string =>
    'Could not update group chat settings.',
  activityCreateGroupChatPolicyFieldHint: (): string =>
    'You can change this later on the activity roster tab.',
  groupEditSessionLinkedPhotoHint: (): string =>
    'Outing group chats use the outing cover photo. Update images on the activity to change this icon.',
  groupChatPostPolicyHint: (policy: ActivityGroupChatPostPolicy): string => {
    if (policy === 'all_participants') {
      return 'Joiners can read and send messages in the outing chat.';
    }
    return 'Joiners can read updates; you post announcements and replies.';
  },
} as const;
