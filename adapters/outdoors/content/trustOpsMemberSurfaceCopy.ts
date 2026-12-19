/** Platform admin member-surface shortcuts — outdoors adapter pack (REF-8). */
import { deployMessagesTabLabel } from '../../../src/content/deployShellCopy';

export const trustOpsMemberSurfaceCopy = {
  homeShortcutLabel: (): string => 'Back to app',
  messagesShortcutLabel: (): string => deployMessagesTabLabel(),
  notificationsShortcutLabel: (): string => 'Notification settings',
  staffNotificationsNavLabel: (): string => 'Notifications log',
  workInboxEyebrow: (): string => 'Admin inbox',
  memberSurfacesNavGroupLabel: (): string => 'Your account',
} as const;