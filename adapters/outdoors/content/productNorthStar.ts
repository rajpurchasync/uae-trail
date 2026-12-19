/**
 * Outdoors adapter — UAE Trail product voice (`DEPLOY_VERTICAL_ID=outdoors`).
 * Concept: docs/NORTHSTAR.md · Do not import from platform-domain or neutral-only modules.
 */

/** Primary elevator pitch. */
export const PRODUCT_TAGLINE =
  'The outdoors are better together — find your people in the UAE & GCC, make a plan, and go.';

/** Short emotional hook (hero, banners). */
export const PRODUCT_HOOK = "Don't get outside alone unless you want to.";

/** Who the product is for — one line. */
export const PRODUCT_AUDIENCE =
  'Residents, expats, tourists, and visitors — anyone here who wants company outdoors.';

/** Activity scope — examples, not limits. */
export const PRODUCT_ACTIVITY_SCOPE =
  'Hikes, camps, trail runs, jogs, and group outings that get you outside.';

/** Default SEO / Open Graph site description. */
export const PRODUCT_SITE_DESCRIPTION =
  'Find people to get outside with in the UAE & GCC — hikes, camps, runs, and group outings. Browse free, connect, and go together.';

/** Browse CTA label (aligned with explore nav). */
export const PRODUCT_EXPLORE_CTA = 'Explore the map';

/** Discover map + catalog (`/discover`, `/discover/sessions`, …). */
export const PRODUCT_DISCOVER_SURFACE_TITLE = 'Discover';

/** Signed-in hub tab + mobile header title (`/plan`). */
export const PRODUCT_PLAN_SURFACE_TITLE = 'My Plans';

/**
 * Coordination-attention strip copy — wire model `GET /me/coordination-attention` (engagement BC).
 * Detail line comes from `coordinationAttentionLabel`; not a Plan domain noun.
 */
export const formatProductCoordinationAttentionStrip = (
  detailLine: string,
  extraSignalCount: number
): string => {
  const trimmed = detailLine.trim();
  const suffix = extraSignalCount > 0 ? ` (+${extraSignalCount} more)` : '';
  return trimmed ? `Outings · ${trimmed}${suffix}` : `Outings${suffix}`;
};

/** Sidebar / page context — outings you join and save (every member). */
export const PRODUCT_PLAN_MEMBER_NAV_HINT =
  'Activities you join, saved places, and goals — your side of getting outside together.';

/** Operator desk — `/operator/overview` (not My Plans goals/wishlist). */
export const PRODUCT_ACTIVITY_CREATE_SCHEDULE_NAV_LABEL = 'Dashboard';

export const PRODUCT_ACTIVITY_CREATE_SCHEDULE_NAV_HINT =
  'Activities you operate — join requests, roster, and operator tools.';

export const PRODUCT_PLAN_UPCOMING_ACTIVITY_CREATE_CONTEXT =
  'Plans you’re organizing — published outings and open “find company” posts.';

/** Goals CRUD lives on Plan → Wishlist — not a standalone route. */
export const PRODUCT_PLAN_GOALS_ON_WISHLIST =
  'Set outdoor goals on your Wishlist tab — track progress next to saved plans.';

/** Search result slice for people — not the people browse module title. */
export const PRODUCT_MATCHING_TAB_LABEL = 'People';
/** Company matching (`/matching`) — intent-relative feed; not connections hub (`/people`). */
export const PRODUCT_MATCHING_LIST_SURFACE_TITLE = 'Browse people';
/** Discover people catalog label. Marketing CTA: `UPL_FIND_YOUR_PEOPLE`. */
export const PRODUCT_PEOPLE_DISCOVERY_LABEL = PRODUCT_MATCHING_LIST_SURFACE_TITLE;
/** Social hub tab — discover people to add as friends. */
export const PRODUCT_FIND_FRIENDS_HUB_LABEL = 'Find friends';
export const PRODUCT_FRIENDS_SURFACE_LABEL = 'Friends';
/** `AvailabilityVisibility` wire value `friends` — friends-only calendar visibility (legacy `friends` normalized on API). */
export const PRODUCT_AVAILABILITY_VISIBILITY_FRIENDS_LABEL = 'Friends only';
/** Friends + teams hub (desktop GO + hamburger; `/people`). */
export const PRODUCT_PEOPLE_HUB_TITLE = 'People';
export const PRODUCT_SOCIAL_NAV_HINT =
  'Friends, family, or colleagues on a team — optional team chat for adults when you want to message.';
export const PRODUCT_GROUPS_SURFACE_LABEL = 'Teams';
/** People hub main tab — joined communities and outing groups (not browse Community). */
export const PRODUCT_PEOPLE_HUB_COMMUNITY_TAB_LABEL = 'Groups';
export const PRODUCT_PEOPLE_HUB_CARD_TITLE = 'People';
export const PRODUCT_PEOPLE_HUB_CARD_SUBTITLE = 'Friends you message and teams you travel with';
export const PRODUCT_TEAM_CHAT_SUBTITLE = 'Optional team wall — adults only';
export const PRODUCT_TEAM_KID_ROSTER_NOTE = 'On trips only — not in team chat';
export const PRODUCT_TEAM_KID_READY_LABEL = 'Ready for outings';

/** Join CTA label — marketing / map browse (free account). */
export const PRODUCT_JOIN_CTA = 'Join free';

/** Activity join gates — account to RSVP, not “this outing is free”. */
export const GUEST_OUTING_SIGN_UP_CTA = 'Sign up to join';

/** Generic load failure — consumer hub sections. */
export const PRODUCT_LOAD_ERROR = "Couldn't load — try again.";

/** Retry action for failed loads. */
export const PRODUCT_RETRY_LABEL = 'Try again';

/** Auth funnel — keep short; tagline lives on desktop aside (`PRODUCT_TAGLINE`). */
export const PRODUCT_AUTH_SIGNUP_SUBLINE = 'Free to join.';

/** Signup profile wizard — finish signing up after auth. */
export const PRODUCT_SIGNUP_FINISH_TITLE = 'Quick profile';
export const PRODUCT_SIGNUP_FINISH_SUBLINE = '';
export const PRODUCT_SIGNUP_STEP_DOB = 'Date of Birth';
export const PRODUCT_SIGNUP_STEP_GENDER = 'Gender';
export const PRODUCT_SIGNUP_STEP_LOCATION = 'Where are you based?';
export const PRODUCT_SIGNUP_STEP_LANGUAGES = 'Languages you speak';
export const PRODUCT_SIGNUP_LOCATION_HINT = 'Country you live in or visit most for outdoor plans.';
export const PRODUCT_SIGNUP_LOCATION_CONSENT_TITLE = 'See plans near you';
export const PRODUCT_SIGNUP_LOCATION_CONSENT_HINT =
  'We’ll use your location for nearby outings and weather. Next, your browser will ask to allow location while you use the app.';
export const PRODUCT_SIGNUP_LOCATION_CONTINUE = 'Continue';
export const PRODUCT_SIGNUP_LOCATION_NOT_NOW = 'Not now';
export const PRODUCT_SIGNUP_LOCATION_SEARCH_HINT = 'Or search a place';
export const PRODUCT_SIGNUP_LOCATION_SEARCH_PLACEHOLDER = 'Search a place';
export const PRODUCT_SIGNUP_LANGUAGES_HINT = 'Pick at least one — tap to add or remove.';
export const PRODUCT_EXPLORE_LOCATION_PROMPT_TITLE = 'See plans near you?';
export const PRODUCT_EXPLORE_LOCATION_PROMPT_BODY =
  'We’ll use your location for nearby outings and weather. You can change this anytime from the header.';
export const PRODUCT_LOCATION_CONSENT_CONTINUE = 'Continue';
export const PRODUCT_LOCATION_CONSENT_NOT_NOW = 'Not now';
export const PRODUCT_AUTH_SIGNIN_SUBLINE = '';

/** Profile — Up next empty */
export const PRODUCT_PROFILE_UP_NEXT_EMPTY_TITLE = 'No plans yet';
export const PRODUCT_PROFILE_UP_NEXT_EMPTY_BODY =
  "See what's on near you, connect with a group, and go together.";

/** Activity hub — joined upcoming empty */
export const PRODUCT_JOINED_UPCOMING_EMPTY_TITLE = 'Nothing on your calendar yet';
export const PRODUCT_JOINED_UPCOMING_EMPTY_BODY =
  'Find an outing on the map — hikes, camps, runs, and group plans near you.';

/** Reserved — welcome route uses `deploySignupFinishTitle`; avoid extra headline copy. */
export const PRODUCT_WELCOME_HEADLINE = '';
export const PRODUCT_INVITE_SHARE_TEXT =
  'Join me on UAE Trail — find people to get outside with in the UAE & GCC.';

/** Explore consumer blurbs */
export const PRODUCT_ACTIVITIES_EXPLORE_BLURB =
  'Activities you can join — hikes, camps, runs, and group plans posted by members and hosts.';

export const PRODUCT_EXPLORE_EMPTY_FILTERS =
  "Nothing here with these filters — try another type or area, or post what you're looking for.";
