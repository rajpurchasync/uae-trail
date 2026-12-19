/** Member profile role labels — outdoors adapter pack (REF-8). */
import type { MemberProfileRoleLabel } from '@uaetrail/shared-types/compat';

export const memberProfileRoleLabel = (key: MemberProfileRoleLabel): string => {
  switch (key) {
    case 'community_member':
      return 'Community member';
    case 'host':
      return 'Host';
    case 'professional_guide':
      return 'Professional guide';
    case 'agency':
      return 'Agency';
    case 'shop_owner':
      return 'Shop owner';
    case 'platform_staff':
      return 'UAE Trail team';
    default:
      return 'Community member';
  }
};

export const memberProfileRoleBadgeLabel = (key: MemberProfileRoleLabel): string => {
  switch (key) {
    case 'community_member':
      return 'Member';
    case 'host':
      return 'Host';
    case 'professional_guide':
      return 'Guide';
    case 'agency':
      return 'Agency';
    case 'shop_owner':
      return 'Shop';
    case 'platform_staff':
      return 'Team';
    default:
      return 'Member';
  }
};

export const memberPublicProfileRoleChipLabels = (
  key: MemberProfileRoleLabel | undefined | null
): readonly string[] => {
  if (!key) return [];
  if (key === 'professional_guide' || key === 'agency' || key === 'shop_owner') {
    return ['Pro'];
  }
  if (key === 'host') {
    return ['Host'];
  }
  if (key === 'platform_staff') {
    return ['Team'];
  }
  return [];
};

export const publicProfileSessionsHostedSuffix = (): string => ' on UAE Trail.';