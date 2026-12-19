/** Share sheet copy — outdoors adapter pack (REF-8). */
export const shareSheetCopy = {
  titleOuting: (): string => 'Share outing',
  titleDestination: (): string => 'Share destination',
  titlePlace: (): string => 'Share place',
  titleDefault: (): string => 'Share',
  sectionInApp: (): string => 'On UAE Trail',
  sectionExternal: (): string => 'Share link',
  inAppGenericCta: (): string => 'Send to friends in the app',
  inAppGenericHint: (): string => 'Share the link in chat, groups, or DM',
  activityShareDetailWithDate: (when: string, label: string): string =>
    `${when} · ${label} — join on UAE Trail`,
  activityShareDetailNoDate: (label: string, activityType: string): string =>
    `${label} — join this ${activityType} outing on UAE Trail`,
  inviteFriendsInApp: (): string => 'Invite friends and groups on UAE Trail',
  journeyMapTrackedLine: (): string => '— tracked on UAE Trail',
  rewardBadgeEarnedShareTitle: (displayName: string, badgeName: string): string =>
    `${displayName} earned ${badgeName} on UAE Trail`,
} as const;