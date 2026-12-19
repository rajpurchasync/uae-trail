/** Public HTML site map entries — UAE Trail adapter pack (REF-8). */
import { CALENDAR_PATH, EXPLORE_MAP_PATH, PLAN_PATH, exploreShopsPath } from '../../../src/config/routingCatalog';

export type SiteMapEntry = {
  path: string;
  label: string;
  description: string;
};

export const PUBLIC_SITE_MAP: SiteMapEntry[] = [
  {
    path: '/',
    label: 'Home',
    description: 'Find your outdoor crew — hikes, camps, and group plans in the UAE.',
  },
  {
    path: EXPLORE_MAP_PATH,
    label: 'Explore map',
    description: 'Browse live activities, places, and outdoor plans on the map.',
  },
  {
    path: PLAN_PATH,
    label: 'My Plans',
    description: 'Upcoming activities, wishlist, and availability — your outdoor commitments.',
  },
  {
    path: CALENDAR_PATH,
    label: 'Calendar',
    description: 'Browse upcoming outings by day. Sign in to add your own plans.',
  },
  {
    path: exploreShopsPath(),
    label: 'Gear shops',
    description: 'Outdoor gear places and operator storefronts on the discover map.',
  },
  {
    path: '/about',
    label: 'About',
    description: 'Who we are and why we built UAE Trail.',
  },
  {
    path: '/faq',
    label: 'FAQ',
    description: 'Common questions about joining, hosting, and safety.',
  },
  {
    path: '/contact',
    label: 'Contact us',
    description: 'Reach support for account, activity, or safety questions.',
  },
  {
    path: '/terms',
    label: 'Terms and conditions',
    description: 'Terms of use for the platform.',
  },
  {
    path: '/privacy',
    label: 'Privacy policy',
    description: 'How we handle your data.',
  },
];