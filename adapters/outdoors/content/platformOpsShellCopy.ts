/** Platform-ops shell — outdoors adapter pack (REF-8). */
export const platformOpsShellCopy = {
  platformOpsEyebrow: (): string => 'Admin console',
  navGroupLabel: (_groupId: string, adapterLabel: string): string => adapterLabel,
  navLinkLabel: (adapterLabel: string): string => adapterLabel,
  workspaceFallbackTitle: (fallback: string): string => fallback,
} as const;