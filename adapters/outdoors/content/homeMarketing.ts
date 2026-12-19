/** Homepage v2 copy — UAE Trail guest marketing (see docs/LANDING.md) */

import { FOUNDER_PROFILES } from './foundersStory';
import { PRODUCT_JOIN_CTA, PRODUCT_RETRY_LABEL } from './productNorthStar';

export const HOME_HEADER_NAV = {
  map: 'Map',
  login: 'Log in',
  signup: PRODUCT_JOIN_CTA
} as const;

/** Guest home banner when the signed-in session was wiped (`?session=expired`). */
export const HOME_SESSION_EXPIRED = {
  title: 'Session expired',
  body: 'Log in again to pick up where you left off.',
  signIn: HOME_HEADER_NAV.login,
  dismissAria: 'Dismiss session expired message',
} as const;

export const HOME_HERO = {
  eyebrow: 'Hiking, Camping, Outdoors',
  eyebrowShort: 'Hiking & outdoors',
  headline: 'Your next adventure starts here',
  headlineLine1: 'Your next adventure',
  headlineLine2: 'starts here',
  subheaderLead: 'Find your crew. Get outside.',
  subheaderClosing: 'Go together.',
  /** Desktop hero — one line under the headline. */
  subheaderDesktop: 'Find your crew. Get outside. Go together.',
  /** Desktop only — tertiary line under subheader. */
  detail:
    'Join the hiking and camping community. Discover real outings, real places and real people to connect, join, host, and go together.',
  features: [
    {
      id: 'verified',
      label: 'Verified hosts',
      detail: 'Every activity has a named host who approves who joins.'
    },
    {
      id: 'together',
      label: 'Go together',
      detail: 'Built by hikers for the UAE outdoor community.'
    },
    {
      id: 'free',
      label: 'Free to join',
      labelFootnote: '*',
      detail:
        'Browsing and exploring is free; some outings may have shared costs or a fee.'
    }
  ] as const,
  primaryCta: 'Try it now',
  secondaryCta: 'Explore on Map',
} as const;

export const HOME_DISCOVER_PEEK = {
  title: 'Suggested near you',
  subtitle: 'Find your people outside — places, outings, and clubs near you. Browse real plans, then join free.',
  /** Tab labels — same as member home (`HOME_TAB_*` in `homeCopy.ts`). */
  tabs: {
    places: 'Places',
    activities: 'Activities',
    community: 'Community',
  },
} as const;

export const HOME_ACTIVITIES = {
  title: 'Upcoming activities',
  subtitle: 'Real group plans from hosts and members. Pick one and go together.',
  viewAll: 'View all →',
  emptyCatalog:
    'No upcoming plans are live yet. Explore the map to see places and crews, or join free to post one.',
  emptyFilter: (emirate: string) => `No plans in ${emirate} yet. Post one or view all`,
  error: "Couldn't load outings.",
  retry: PRODUCT_RETRY_LABEL,
  priceDefinitions: {
    free: 'No fee to join this activity.',
    shared: 'Host splits shared costs (e.g. fuel, permits); you pay your share.',
    paid: 'Set price per person to join.'
  }
} as const;

export const HOME_HOW_IT_WORKS = {
  title: 'How it works',
  subtitle: 'Find a plan, join the group, get outside.',
  cta: 'Open the map',
  steps: [
    {
      title: 'Sign up & discover',
      description:
        'Create a free account and browse real outings on the map — filter by emirate, open a pin, and see date, host, and plan details.'
    },
    {
      title: 'Join or Post',
      description:
        'Request a spot and the host approves, or post your own plan. Group chat opens so you know who you are meeting.'
    },
    {
      title: 'Go together',
      description:
        'Meet up outdoors, stay in touch with your crew, and make the next outing one tap away.'
    }
  ] as const
} as const;

export const HOME_REVIEWS = {
  title: 'People who found their outdoor crew',
  /** Shown when `GET /reviews/marketing-highlights` returns rows. */
  liveDisclosure: 'Recent comments from members on UAE Trail — refreshed from live reviews.',
  loadingDisclosure: 'Loading recent member feedback…',
} as const;

export const HOME_FAQ = {
  title: 'Common questions',
  allLink: 'All FAQs →',
  items: [
    {
      id: 'what',
      question: 'What is UAE Trail?',
      answer:
        'UAE Trail helps you find people to get outside with in the UAE and GCC — hikes, camps, trail runs, jogs, and group outings. Browse real plans on the map, connect with a group, and go together. Residents, expats, and visitors are all welcome.'
    },
    {
      id: 'free',
      question: 'Is it free to use?',
      answer:
        'Yes. Creating an account and browsing the map is free. Many outings are free to join. Some plans share costs (fuel, permits) or charge a set price per person — each activity shows Free, Cost shared, or Paid before you request a spot.'
    },
    {
      id: 'find',
      question: 'How do I find hikes and camps?',
      answer:
        'Tap Explore on Map to open the live map. Filter by emirate, tap a pin, and read the full plan — date, time, host, and price. You can browse scheduled outings and outdoor places across all seven emirates.'
    },
    {
      id: 'join',
      question: 'How do I join an activity?',
      answer:
        'Open a plan on the map and request to join, or tap I\'m going when the host allows open RSVP. The host approves who comes along. Group chat opens once you\'re in so you know who you\'re meeting before you head out.'
    },
    {
      id: 'pricing',
      question: 'What do Free, Cost shared and Paid mean?',
      answer:
        'Free means no fee to join. Cost shared means the host splits shared expenses such as fuel or permits — you pay your share. Paid means a set price per person set by the host, often for guided or professional outings. Tap ⓘ on any activity card for a one-line reminder.'
    },
    {
      id: 'host',
      question: 'Can I host my own activity?',
      answer:
        'Yes. Sign up, finish your profile, then use Host on the map to post a hike, camp, run, or group plan. Many members host free outings in the community. Paid or professional guiding goes through Pro membership in Profile when you\'re ready to publish those plans.'
    }
  ] as const
} as const;

/** Site footer founder lines (global `Footer.tsx`, not the guest `/` page shell). */
export const HOME_FOOTER_FOUNDERS_HEADING = {
  lead: 'Built by people who love the outdoors'
} as const;

export const HOME_FOOTER_FOUNDERS = [
  {
    name: FOUNDER_PROFILES.founder.name,
    role: FOUNDER_PROFILES.founder.role,
    lines: [FOUNDER_PROFILES.founder.quote]
  },
  {
    name: FOUNDER_PROFILES.cofounder.name,
    role: FOUNDER_PROFILES.cofounder.role,
    lines: [FOUNDER_PROFILES.cofounder.quote]
  }
] as const;

