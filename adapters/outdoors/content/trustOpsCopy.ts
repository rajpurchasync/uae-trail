/** Platform admin trust ops — outdoors adapter pack (REF-8). */

export const trustOpsCopy = {
  reportsWorkspaceTitle: (): string => 'Reports',
  reportsHeading: (): string => 'Member reports',
  reportsBlurb: (): string =>
    'Spam, harassment, and other issues — triage open items, then resolve or dismiss.',
  reportsLoadError: (): string => 'Failed to load reports',
  auditWorkspaceTitle: (): string => 'Audit Log',
  auditHeading: (): string => 'Audit Log',
  auditBlurb: (): string => 'Filter by date, actor, action, or entity type.',
  auditLoadError: (): string => 'Failed to load audit logs',
  auditEntityActivityLabel: (): string => 'Activity',
  alertsWorkspaceTitle: (): string => 'Safety',
  alertsHeading: (): string => 'Safety',
  alertsBlurb: (): string =>
    'Platform banners, amenity conditions, and host verification docs.',
  alertsLoadError: (): string => 'Failed to load alerts',
  inboxReportsSafetyCardTitle: (): string => 'Reports & safety',
  inboxReportsSafetyEmpty: (): string => 'Nothing in safety queues',
} as const;