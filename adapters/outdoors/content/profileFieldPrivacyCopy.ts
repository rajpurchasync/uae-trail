/** Profile field privacy — outdoors adapter pack (REF-8). */
import type {
  MatchingListVisibility,
  ProfileDateOfBirthShare,
  ProfileFieldAudience,
  ProfileFieldPrivacyKey,
  ProfileFriendsListShare,
} from '@uaetrail/shared-types/compat';
import { deployMatchingListSurfaceTitle } from '../../../src/content/deployShellCopy';

export const profileFieldPrivacyCopy = {
  cardIntro: (): string =>
    'Choose what appears on your member card for all signed-in members, friends of friends, or friends and outing crew. Guests must always sign in first. Sensitive fields default to private.',

  matchingListVisibilityLabels: (): Record<MatchingListVisibility, string> => {
    const surface = deployMatchingListSurfaceTitle();
    return {
      friends: 'Friends only',
      friends_of_friends: 'Friends of friends',
      none: `Hidden from ${surface}`,
    };
  },

  matchingListVisibilityHint: (): string => {
    const surface = deployMatchingListSurfaceTitle();
    return `Who can find you under ${surface} (Looking, Free, Everyone) and as a ${surface} pin on the map. Outings you join still show you to that crew.`;
  },

  cityFieldHint: (): string => {
    const surface = deployMatchingListSurfaceTitle();
    return `Home base on your card and ${surface} area matching. Hidden = not searchable by location; others will not see you as going from their area.`;
  },

  groups: (): Array<{
    title: string;
    rows: Array<{
      key: ProfileFieldPrivacyKey;
      label: string;
      hint: string;
    }>;
  }> => [
    {
      title: 'About you',
      rows: [
        { key: 'bio', label: 'About you', hint: 'Bio on your member card' },
        {
          key: 'city',
          label: 'City / emirate / start area',
          hint: profileFieldPrivacyCopy.cityFieldHint(),
        },
        { key: 'languages', label: 'Languages', hint: 'Languages you speak' },
        {
          key: 'socials',
          label: 'Instagram & TikTok',
          hint: 'Instagram and TikTok usernames on your public member card.',
        },
      ],
    },
    {
      title: 'Activity & trust',
      rows: [
        { key: 'stats', label: 'Activity counts', hint: 'Joined and hosted totals' },
        { key: 'badges', label: 'Badges', hint: 'System-earned badges and progress' },
        {
          key: 'tripHistory',
          label: 'Trip history',
          hint: 'Past hosted outings on your card',
        },
        {
          key: 'yearGoal',
          label: 'Year goal',
          hint: 'Your annual outdoors goal',
        },
        {
          key: 'availability',
          label: 'Open to go',
          hint: 'When you are free to join outings',
        },
        {
          key: 'upcomingActivities',
          label: 'Upcoming outings',
          hint: 'Trusted-viewer list. Published trips you host still show as Hosting on your public card.',
        },
      ],
    },
    {
      title: 'Cars',
      rows: [
        { key: 'vehicles', label: 'My cars', hint: 'Make, model, color, and year' },
        { key: 'vehiclePlate', label: 'Number plates', hint: 'Only applies when cars are visible' },
      ],
    },
  ],

  friendsListShareLabels: (): Record<ProfileFriendsListShare, string> => ({
    only_me: 'Only me',
    friends_crew: 'Friends & crew',
    friends_of_friends: 'Friends of friends',
    mutual_only: 'Mutual friends',
  }),

  friendsListShareHint: (): string =>
    'Who can see your friends list on your public member profile. Mutual friends shows people you share; friends of friends includes one hop through your network. Accounts you both follow are always shown to signed-in visitors.',

  fieldAudienceLabels: (): Record<ProfileFieldAudience, string> => ({
    hidden: 'Only me',
    friends: 'Friends & crew',
    friends_of_friends: 'Friends of friends',
    public: 'All signed-in members',
  }),

  dateOfBirthShareLabels: (): Record<ProfileDateOfBirthShare, string> => ({
    hidden: 'Hidden on card',
    month_day_friends: 'Day + month · friends & crew',
    month_day_friends_of_friends: 'Day + month · friends of friends',
    month_day_public: 'Day + month · all members',
    full_friends: 'Full date · friends & crew',
    full_friends_of_friends: 'Full date · friends of friends',
    full_public: 'Full date · all members',
  }),

  dateOfBirthShareHint: (): string =>
    'Day + month hides your birth year. Hosts may still see your full date when an outing has age rules — that is separate from your card settings.',
} as const;