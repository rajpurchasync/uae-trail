# Navigation contract

> **Adapter instance routes** — neutral path inventory also lives in `src/config/routingCatalog.ts` and `packages/platform-domain/docs/NEUTRAL_PLATFORM_CORE_SURFACES.md` (NPS). Do not add adapter-only paths to the platform skeleton.

Companion to [`DOMAIN.md`](./DOMAIN.md) and [`NORTHSTAR.md`](./NORTHSTAR.md). Defines **where users go** for each intent on the **UAE Trail / full workshop** instance. Routes stay stable; new links must follow this contract.

**Client URL writes:** Explore/list filter sync and create (`?create=`) sessions commit through React Router (`setSearchParams` / `navigate`, often via `src/routing/productSearchMutation.ts`). Do not use raw `history.replaceState` for product navigation. Detail: [`CREATE_FLOW.md`](./CREATE_FLOW.md).

**Product intent:** Help people **find like-minded company outdoors** in the UAE & GCC — discover plans, connect, chat, go together. See north star for voice and audience (residents, expats, visitors; hikes, camps, runs, and more).

### Member surfaces + projections (`MIG-PLATFORM-COMPOSE-OPERATOR-2026`)

| Surface | Route(s) | Job |
|---------|----------|-----|
| **Home** | `/home` | Intent hub (`src/home/`) — hero · search handoff (`/search`) · **discover peek** (Places · Activities · Community via `useViewerGeoScope`). Guests marketing funnel stays `/`. |
| **Search** | `/search` | **Separate module** (`src/search/`) — two-step compose in `ConsumerShell`. **Step 1:** trip topic cards + **Recommended Experiences** (activities). **Step 2:** where field + **Recommended destinations** + **Communities** · **Let's go** → `/discover/search` (`src/search/results/`). Entry from **Home** handoff only (not a bottom tab). Wire: `?trip=` · `?step=intent`. |
| **Discover** | `/discover`, `/discover/sessions`, `/discover/places`, … | Map at `/discover`; full catalog on pathname segments (activities default `/discover/sessions`) |
| **People browse** | `/matching` | Independent directory — **People** · **Community** · **Professionals**. Not Discover list, not My crew |
| **Plans** | `/plan` | **My Plans** — **Coming soon** (one next outing, hidden when none) then joined, goals, wishlist, hosted projection (`/me/*` data) |
| **My crew** | `/people`, `/groups` | **People** (friends, teams) · **Groups** (joined community) — not People browse (`/matching`) |
| **Chat** | `/chat` | Threads |
| **Profile** | `/profile`, `/settings` | Identity; **Operator desk** → **`operator.{brand}`** (`openPublisherWorkspace`) |

**Mobile bottom bar** (`mobileFiveTabNav`): **Home** (`/home`) · **Discover** (`/discover`) · **My crew** (coordination tab wire `coordination`; routes `/matching`, `/people`, `/groups`; default tap `/matching`) · **Plans** · **Chat** — **five tabs** (search compose is `/search`, reached from Home). **Activities | Places** are Discover map lenses, not tabs. Catalog list (`/discover/sessions`, `/discover/places`) covers **Activities | Places** (no `/discover/list` route). Search results (`/discover/search`) highlight **Discover**. **People browse** is `/matching` (`participationMatchingPath()`). **People browse** ≠ **My crew**. Alignment: program **HOST-SURFACE-UNIFY** + **PR-C** in canonical plan.

**Coordination hub lenses** (`CoordinationHubLensNav` on `/matching`, `/people`, `/groups`): one in-page sub-nav switches among **company matching** → `/matching`, **connections** → `/people`, and **teams** → `/groups` (labels from `deployShellCopy` / `coordinationHubLensCopy`). Prefer this over Discover-list `listCat` shims or side links into a second matching surface.

## Three surfaces

| Surface | Route | Purpose |
|---------|-------|---------|
| **Marketing** | `/` | First impression — story, trust, sign up (not live catalog) |
| **Member Home** | `/home` | Product home hub (`src/home/`) — adventure headline, search compose entry, tabbed discover peek (viewer browse lens). Not marketing `/`. |
| **Discover** | `/discover` | Map-first discovery — activities (`activity-discovery`), places/shops (`places-discovery`); matching is list-only (`participation-matching`); map/list/search are projections |
| **List discovery** | `/discover/sessions`, `/discover/places`, … | Full catalog explorer (Activities · Places · Deals segments). Map stays `/discover`. People browse is `/matching`. |
| **Personal hub** | `/profile`, `/settings`, `/profile/edit`, `/profile/history` | Account hub, **app settings**, edit profile, outing **history** + journey map |
| **Plan tab** | `/plan` | Active layer — **Coming soon**, goals, upcoming outings (bottom nav **Plans** tab; UI label **My Plans** — `PRODUCT_PLAN_SURFACE_TITLE`). **Calendar** is `/calendar`, not a Plan layout. |
| **Mobile tabs (signed-in)** | `/home`, `/discover`, `/people`, `/plan`, `/chat` | **Five tabs** — **Home** · **Discover** · **My crew** · **Plans** · **Chat** (`md:hidden`). **Search** compose (`/search`) is off-tab (Home bar). **No List tab.** List catalog from the **List** pill (`listDiscoveryPath()` → `/discover/sessions` by default, `listDiscoveryPathFromExploreSearch()`), not bottom nav. Bottom **My crew** is `/people` (friends, teams, joined groups) — not People browse (`/matching`). **Facebook / Instagram / WhatsApp** icon row above tabs (`src/config/socialLinks.ts`); same bar on **`/profile`**, settings stack, **Friends**, **Submissions**, and related profile stack routes |
| **Mobile tabs (guests)** | `/home`, `/discover`, `/plan`, `/chat` | Same five tabs; **Discover** is the live map. **Plans** (default tab) and **Chat** show the **right-rail feature explainer**. **`/calendar`** (read-only catalog month for guests) is reached from Plan surfaces, not a header icon. **Profile** is not a tab; guests reach account flows via sign-in CTAs. |
| **Entity detail** | `/place`, `/venue`, `/activity`, `/publisher/:publisherId`, `/member/:userId`, **`/destination/:slug`** | Place, scheduled outing, operator storefront, person card, or curated **Destination** hub |

### Profile hub (`/profile`)

- **Priority order:** Consumer hub (identity card + **stats row** Friends · Trips · Saved, About you bio/speaks, **Goals teaser** → Plan **Wishlist** (`planWishlistTabPath()` / `tab=wishlist`), launcher **tiles**, **My cars** + **Safety & emergency** rows) — not a full settings stack on the hub. **App settings** via launcher or `/settings` (display, account, privacy).
- **Badges:** `/profile/badges` — earned badges + share (`ProfileBadges.tsx`); launcher tile + badge-earn notifications → `PROFILE_BADGES_PATH`. **Not** on Plan.
- **Submissions:** `/profile/submissions` — places and facilities you submitted + link to **Reviews** (`/profile/reviews`). Launcher tile; back stack → Profile. **Add on the map** on Explore FAB is the create path; inventory lives here, not the Plan tab.
- **Edit profile:** `/profile/edit` — name, gender, bio, speaks, location (no DOB edit on this screen).
- **Pull-to-refresh** reloads hub data at scroll top.
- **Sign out:** Profile hub (bottom) and Settings → Account.
- **Outing history + map:** `/profile/history` — joined / hosted / self **past** outings; **History · My Map** tabs (`PROFILE_HISTORY_MAIN_TABS`). Journey map at `/profile/history/map`. On `/plan` load, `normalizePlanSearchParams` in `planRouting.ts`.
- **Want to go (wishlist):** `/plan?view=plans&tab=wishlist` (`planWishlistTabPath()` / `planSavedPath()`). Catalog venues (`locationId`) sit with **Goals** on that tab and compose onto the journey map. Stale `lens=` / `role=` on `/plan` are stripped on load (no remap). Profile shows a teaser only — not a second full list ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §6.2 · `src/plan/`).
- **Cars & safety (profile hub):** **My cars** (`/profile/vehicles`, add/edit under that path) and **Safety & emergency** (`/settings/safety`) open from `/profile`, not the settings index. **App settings:** `/settings` → **Display** (theme, 12/24-hour time, metric/imperial — saved on this device; signed-out pages follow the guest theme, which starts as the system theme), Account, Privacy, **Security** (`/settings/security` — app host; bare `/security-privacy` retired), **Notifications** (`/settings/notifications` — history, preferences, saved map alerts); **iPhone & iPad** (`#ios-install`, Safari steps) and **Android** (`#android-install`, Samsung Internet / Chrome manual steps — no in-app install prompt). Back returns to the screen that opened the page (profile, settings, or the rideshare host step) and restores that screen’s scroll position and the control that was used.
- **Desktop/tablet shell (`md+`, `src/config/desktopNav.ts`):** Resizable left `DesktopSideNav` for **guests and members**. **Go:** one **Discover** (`/discover`). On desktop the browse list (thumbnails or rows) sits on the left of the map and is resizable and collapsible; outing filters live in that panel. Collapsing it leaves the applied filters visible, with **Show browse** to open it again. Signed-in **My Plans** · Chat. Guests see Discover + Chat only in Go. **People** (signed in): **Browse people** → `/matching` (`participationMatchingPath()`) — not Discover list, not Social; **My crew** (`/people` + `/groups`). **Map:** Search · Post. **You:** outing history (`/profile/history`, past trips — not upcoming My Plans) and the rest of your hub links; **notification history** lives under **Settings** (`/settings/notifications`), reached from the header **bell** (popover footer) or the settings hub — not a duplicate sidebar row. Hosts/operators with `canAccessOperatorWorkspace` get **Operator desk** (`publisherWorkspaceOverviewPath()`) under **Hosting** — not a second My Plans. Slim `Header` — members use the account menu; guests use **Sign in / Join free**. Gated actions open a **right-rail feature explainer** (not a centered “Oops” popup) with sign up / log in. Anonymous **`GET /catalog`** returns a **preview catalog** (max **3 outings** and **3 places**). Map search omits **People** until signed in. Map pin summary docks left on desktop. Mobile bottom nav stays Home · Discover · Search · My crew · Plans · Chat.
- **Hamburger (header, below `lg`):** next to the notifications bell on tab chrome and tablet `Header` — Home, Discover, Search, My crew, Plans, Chat, Profile/Signup, **Install app** → Android (Chrome and Edge `beforeinstallprompt` when the browser offers it; otherwise the settings steps) / iOS (deep-link to the matching settings hash). **Platform admins** (`platform_admin`) also see **Admin console** → **`admin.*`** `/overview` (via `platformOpsSpaHref`). Staff identity, contact, bio, units, and time format live at **`/account`** on the admin host. Full **`/profile`** hub (privacy, cars, history, languages, and the rest) is after **Switch to visitor** on app host. Guests do not see My Plans, Social, or Outing history in the drawer. Notifications are the bell only, not in the drawer.
- **View public card (eye):** opens `/member/:userId` — preview should match what **other signed-in members** see (`public` visibility), not the owner’s full hub (API P3).
- **Pro membership:** `/profile/pro-membership` — Individual, Business (subtype required), or Partner paths ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md)).

### Member profile (`/member/:userId`)

- **Person** surface (member card or trusted view) — not the business **storefront** (`/publisher/:publisherId`, `/publisher/:publisherId`; shop operators use `/publisher/:publisherId`). Link from Who’s going, friends, activity rosters. Individual Pro is the same `/member/:userId` page.
- **Guests:** sign-in prompt; no public member card (policy P3). **Signed-in** viewers follow `profileVisibility` ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Profile visibility).

### Plan (`/plan`)

- **Bottom nav middle tab** — UI label **My Plans**; route **`/plan`** (`PLAN_PATH`) — not `/me/plans` (API).
- **Forward commitments** only — past outings → **`/profile/history`** · journey map → **`/profile/history/map`**.
- **Canonical query** (new links; legacy still parses): `view=plans` · `tab=joined|hosted|requested|wishlist` (default **Up next**, no `tab`) · optional `planSheet=goal|wishlist` (opens Saved-tab overlays; legacy `planSheet=menu` / `planAdd=` normalize to Saved). Legacy `filter=joined|hosting` and `tab=upcoming` rewrite on load. Calendar is **`/calendar`**, not a Plan `layout`. **Requested** (`tab=requested`) is the join-request inbox (replaces `/my-requests`). Detail: **`/participations/:id`**. Inbound `?lens=availability` → explore **`signal=free`** (`planAvailabilityPath()`). Page: **`src/plan/PlanPage.tsx`** · URL helpers: **`src/plan/planRouting.ts`**. Signed-in **today briefing** for the next joined outing: **`/plan/today`** (`PLAN_TODAY_PATH`).
- **No FAB on `/plan`.** Publish supply / mark availability → Discover or list FABs (`?create=` · `signal=free`). **Set a Goal** / **Want to go** → inline on **Saved** tab.
- **Geo tree (country → state → area (city) → venue counts):** **`/geo`**, **`/geo/country/:code`**, **`/geo/n/:id`** (`GeoHubView`). **Curated outdoor hubs (Destination)** — **`/destination/:slug`** only; stale **`/area/:slug`** bookmarks are not rewritten — use **`/destination/:slug`**. List/map **decision cards** show a **location tail** (geo city · curated destination when set), not the full country → state breadcrumb. **`/venue/:id`** is the event-venue detail hub — not the same as geo L4 **venue** node labels in `geoRef`. Place URLs are **`/place/:id`** (trail/camp) and **`/venue/:id`** (event venue) only.
- **Summary** on the hub counts **Joined**, **Hosted**, and **Saved** from the same queries as the lists (`usePlanHubSummary`). **Saved** is wishlist outings plus saved places/sites (a saved place lands on Plan as a place to visit). Operator desk data loads only when the member can host, and stays fresh for 60s so the summary and the hosted list share one fetch.
- **Upcoming list** (`/plan`) and **calendar** (`/calendar`) are the same commitments, two pages — List vs Calendar toggle. List rows open the outing (`/activity/:id`) for going and pending; hosting / looking-for-company open Plan manage URLs. **Calendar** is **`/calendar`** (`MEMBER_SCHEDULE_CALENDAR_PATH` / `CALENDAR_PATH`): busy (joined, pending, hosting) plus availability blocks in `MemberScheduleCalendar`. Profile → Calendar and Operator → My calendar open `/calendar` (no header icon). Guests get a **read-only** catalog month (no edit/add). Members **Edit availability** via the calendar link or `planAvailabilityPath()` (explore **`signal=free`**).
- **Hosting (operator console):** desk dashboard + manage tools on operator host **`/overview`** (`publisherWorkspaceOverviewPath()`). **My Plans** **Hosted** (`tab=hosted`) is the member feed of outings you host. **Calendar** is **`/calendar`** for everyone (not operator overview).
- **Mobile chrome** (`src/plan/planTab.ts`): **Up next** · **Joined** · **Hosted** · **Requested** · **Saved**; goals on Saved. Calendar is `/calendar`, not a Plan layout. Unknown plan query tokens are ignored on load (canonical tabs only).
- Plan hub is **`/plan`** only.

#### “Plan” disambiguation

| Term | Meaning |
|------|---------|
| **My Plans** (tab) | **`/plan`** — Up next · Joined · Hosted · Requested · Saved; month view on **`/calendar`**; share availability via `planAvailabilityPath()` → explore compose |
| **Create session / Add place / Post open demand signal** (tab FABs) | Create-flow session **`?create=`** on the current surface — not the Plan tab |
| **Saved tab actions** | Inline goals + wishlist; optional `?planSheet=goal|wishlist` deep link — not create |
| **Activity detail Plan** | Outing facts on L3 — not **`/plan`** |
| **`GET /me/*`** | API prefix — not the My Plans page URL |

### Outing history (`/profile/history`)

- **Profile inventory** — past joined / hosted / self outings (`?view=completed&role=`); journey map at `/profile/history/map`. `?view=plans` redirects to `/plan`.
- **Main tabs (list surface):** History · My Map (`PROFILE_HISTORY_MAIN_TABS`).
- **Manage & crew chat:** Hosted/joined **Manage outing** sheets and explore map peek **`open_group_chat`** → **`/chat?group=<id>`**. See [`COMMUNICATION.md`](./COMMUNICATION.md) and [`NAVIGATION.md`](./NAVIGATION.md) § `/plan`.

### Operator console (`operator.{brand}` — local: `operator.localhost`)

- **Canonical SPA** on the operator host — no `/console` prefix (`SURF-HOST-1`). Desk lanes: **`/catalog/occurrences`**, **`/catalog/listings`**, **`/places`**, **`/overview`**, **`/requests`**, … Retired **`app…/console/*`** URLs **404** on the app host — use **`operator.*`** desk paths. Capabilities from **`GET /me/status`** (`useMemberStatus`, `publish.*`). Tenant HTTP API is **`/workspace/*`** only. Public brand read is **`/publisher/:publisherId`** (not the desk).
- **Host mode home:** hosts land on **`/overview`** on operator host (`publisherWorkspaceOverviewPath` / `navigateToPublisherWorkspaceHome`) — not Explore or Profile. **Switch to Visitor** returns to `/home` on app host.
- **Host mode chrome:** while role is `tenant_*` (not visitor), primary nav is **Hosting (operator desk) · My Plans (`/plan`) · Chat**. Hamburger leads with **Hosting** and still includes **Explore**.
- **Shell:** operator host mounts **outside** `ProductShell` (`WorkspaceShell` → `WorkspaceLayout` variant operator). **Acting as** tenant picker in desk header (`PublishingContext`); grouped nav in `src/publisher-workspace/desk/publisherWorkspaceNav.ts`. Copy: `src/content/workspaceVocabulary.ts`.
- **`/overview`:** one desk page — `OperatorOverviewHub` (hosted-activity windows + quick links). The **operator desk** is the full operator-host tree (occurrences, bookings, settings, …), not synonymous with Overview.
- **Member profile (`/profile` on app):** **Hosting & organizations** cards deep-link via `openPublisherWorkspace(tenantId)` (full URL to operator host when needed).
- **Guests (desk):** `/guests` — tenant guest index; HTTP `GET /workspace/guests`.
- **Brand (desk):** `/profile`, `/team`, `/places` (kind-gated), `/settings`, `/security-privacy`.

### Admin console (`admin.{brand}` — local: `admin.localhost`)

- **Audience:** `platform_admin` only (`ProtectedRoute`); signed-in members use `/home` on **app** host, not `/`.
- **Shell:** Staff paths have **no** `/admin` prefix (`SURF-HOST-1`). `admin.localhost` mounts **outside** `ProductShell` (`WorkspaceShell` → `WorkspaceLayout` variant admin). Nav: `PLATFORM_OPS_NAV_GROUPS` in `src/platform-ops-nav/platformOpsNav.ts`. Retired `app…/admin/*` on the app host **404** — use **`admin.*`** staff paths.
- **Staff provisioning API:** `POST /platform-ops/platform-admins`, `DELETE /platform-ops/platform-admins/:userId` — not self-serve signup.
- **Out of consumer methodology:** admin tables use `platformOpsDomainApi` + `WorkspaceLayout` — not discovery card VM, map peek, or entity tab footers (`SYSTEM_COHERENCE` §6.2.6). Guard: `platformOpsSurfacesAcceptance.test.ts`.

#### Platform admin route catalog

Grouped nav (`PLATFORM_OPS_NAV_GROUPS` / flat `PLATFORM_OPS_LINKS`). Hub places catalog: `/places?view=hubs` (legacy `/destinations` redirects).

| Route | Page module | Sidebar (`PLATFORM_OPS_LINKS`) | Job |
|-------|-------------|-------------------------|-----|
| `/inbox` | `pages/platform-ops/Inbox` | Inbox | Work-queue hub + real pending counts |
| `/inbox/submissions` | `pages/platform-ops/Submissions` | Submissions | Map suggestion review wizard |
| `/operators` | `pages/platform-ops/Operators` | Operators | Publishing applications and tenant rows |
| `/reports` | `pages/platform-ops/Reports` | Reports | Content reports triage |
| `/alerts` | `pages/platform-ops/Alerts` | Safety | Banners + amenity condition queue + host verification |
| `/places` | `pages/platform-ops/Places` | Places | Trails, camps, event venues |
| `/places/facility` | `pages/platform-ops/Places` (`catalogSegment=facility`) | Facilities | Amenity POIs (parking, toilet, …) |
| `/places?view=hubs` | `pages/platform-ops/places/HubPlaces` | — | Hub place catalog (curated region names) |
| `/taxonomy` | `pages/platform-ops/Taxonomy` | Taxonomy | Curated main/sub tag tree per namespace (supply + discover filters) |
| `/users` | `pages/platform-ops/Members` | Users & Members | Member search, suspend, staff grant (`MEMBER_MODEL.md`) |
| `/groups` | `pages/platform-ops/Groups` | Groups | Private teams (`member_groups`) |
| `/communities` | `pages/platform-ops/Communities` | Communities | Discoverable clubs (`community_groups`) — host contact, suspend, pending joins |
| `/activities` | `pages/platform-ops/Activities` | Activities | Outing moderation (`form=event`) |
| `/offerings` | `pages/platform-ops/Offerings` | Services | Operator service listings — approve / reject before publish |
| `/packages` | `pages/platform-ops/Packages` | Packages | Package listing moderation |
| `/campaigns` | `pages/platform-ops/Campaigns` | Campaigns | Campaign parent moderation |
| `/settings` | `pages/platform-ops/Settings` | Broadcast | Platform broadcast |
| `/audit-log` | `pages/platform-ops/AuditLog` | Audit Log | Audit trail |
| `/account` | `pages/platform-ops/Account` | Account | Staff photo, name, contact, bio, units, time format, theme. Full member profile (`/profile` on app host) only after **Switch to visitor**. |
| `/notifications` | `pages/platform-ops/Notifications` | — (Ops group / deep link) | Notification ops |
| `/login` | `SignIn` | — | Staff sign-in entry |

### People hub — friends (`/people`)

- Product label **People** on **`/people`** (`PEOPLE_HUB_PATH`); tabs **People · Groups** (`PeopleHubHeader`). People sub-pills use pathname segments **`/people/friends`**, **`/people/following`**, **`/people/requests`** (`peopleHubSegmentRouting.ts`). Groups sub-pills joined Community · outing session groups. **People directory** (`participationMatchingPath()` → `/matching`) is separate — not the `/people` roster hub.
- Private **wishlist** venues live on **Plan → Want to go** (`planSavedPath()`; `/profile/wishlist` redirects).

### Chat (`/chat`)

Canonical detail: **[`COMMUNICATION.md`](./COMMUNICATION.md)**. Legacy `/messages` redirects here.

- **Inbox:** Direct chats, **Teams** (optional walls), and **Outing crew** (`member_groups.kind === 'outing_group'`) in one list; filters `people` / `groups` / `outings`.
- **Direct thread:** `/chat?to=<userId>` (optional `activity` context).
- **Group / crew thread:** `/chat?group=<groupId>` (optional `activity=<activityId>` for outing crew) — all wall chat UI lives here (not on `/groups`).
- **Operator desk outing chats:** `/inbox` on operator host — crew walls for plans on the active workspace; threads open on `/chat` (app host) with return to the desk inbox.
- **Legacy `/console/messages`:** same desk outing inbox as `/inbox`. **`/host/messages`:** consumer redirect to `/chat`. Notification meta normalizes to `/chat` with the same query params.
- **API:** prefer **`GET /chat/inbox`** (direct + groups with `chatPreview`); wall supports `?since=` and `POST .../wall/read`; optional `replyToMessageId` on wall POST.

### Teams (`/groups`)

Product label **Teams** (`member_groups` with `kind: team` — roster-first, not discoverable). Optional **team chat** — adults only on the wall; outing crew is `kind: outing_group`, not a team.

- **List + manage:** create a **team** — **name**, **type label** (Family · Friends · Colleagues), invite adults; **Family** teams may add **children under 12** on the roster (`?section=members`, optional `focus=invite|add-kid`). Kid rows are trip-only (no team wall). **Edit group** (`?section=edit`) for name, image, delete. Chat **Permissions** (who can post) lives in the thread gear sheet — not Edit group. `groupsManagePath()`; legacy `?section=invite|kids|settings` and `?tab=` redirect.
- **From My crew:** `?from=people` on `/groups` → back returns to `/people`. People browse uses `participationMatchingPath()` (`/matching`) — not this origin.
- **Chat:** hub **Team chat** → `/chat?group=<id>` (single chat surface).

### People browse (`/matching`)

Independent module (`ParticipationMatchingPage`) — **People · Community · Professionals**. No Activities / Places tabs. Not Search (`/discover/search`), not Discover list, not People hub (`/people`). Map chrome **People**, Home tile, Hire Pros (Professionals), desktop **Browse people**, and coordination **People** entry all open this home. Use `participationMatchingListPath()` (`/matching`) — not Discover list `listCat` for people browse. Unlocated campaigns stay on the Activities list with no map pins. **Teams** you belong to stay on My crew People. Wire: `packages/shared-types/src/matching-people-surfaces.ts`.

**Communities** (discoverable clubs) — `GET /explore/communities`, detail `/clubs/:slug`; not private **Teams** on `/groups`. Opt out UI with `VITE_COMMUNITY_DISCOVER=0`.

### Post-auth member details (`/welcome`)

After sign-up, sign-in, or OTP verify, **participants** and **shop members** (`merchant_admin`) with incomplete profile fields are sent to **`/welcome`** — **finish signing up**, not “confirm profile”.

| Step | Field | Stored on |
|------|--------|-----------|
| 1 | Date of birth | `profile.dateOfBirth` |
| 2 | Gender | `profile.gender` |
| 3 | Location consent (primer → browser prompt → reverse-geocode) | Session viewer city; `profile.countryCode` when in GCC; `profile.city` when GPS maps to a UAE emirate |

**Languages** are added later from **Profile → Edit profile** or Settings → Member details (`PATCH /me/profile`), not during `/welcome`.

- One question per screen; last step is a **pre-permission primer** (Continue / Not now), then the OS/browser location dialog — not an emirate picker.
- Continue from a tap so desktop browsers can show the system prompt; GPS city can be anywhere (travelers). Not now → search a city.
- Saves on Continue via `PATCH /me/profile/signup-details`.
- After **Finish** → **`/home`**. Header chip shows the detected city; tap to use current location or search.
- First explore visit may still show the same primer if location was skipped; default map view is **upper UAE** until GPS is allowed.
- **Edit anytime:** Profile → Edit profile, or Settings → **Member details** (same fields).
- **`ProtectedRoute`** blocks other routes until complete (except `/welcome`).
- **Demo accounts:** `visitor@` / `shop@` skip the gate after reseed; `visitor2@` is intentionally incomplete for wizard QA.

### Home (`/`) — marketing only

Full spec: **[`LANDING.md`](./LANDING.md)** · Voice: **[`NORTHSTAR.md`](./NORTHSTAR.md)**.

- **Guests only** — signed-in users redirect to `/home` (`src/landing/LandingPage.tsx`).
- **Not the product home** — members land on **`/home`** (intent hub); Explore stays discovery.
- **Goal:** convert visitors via **Try it now** (`/home`) and **Explore on Map** (`/discover`); post-auth default → `/home`.
- **Guest hero:** headline + subline + **Try it now** + **Explore on Map**. Desktop header: Log in · Join free.
- **Scroll order** (matches `src/landing/LandingPage.tsx`):
  1. Hero carousel (`HomeHeroSection` — includes trust chips)
  2. Discover sneak peek (`LandingDiscoverPeekBlock` → `HomeDiscoverPeekSection`; `HOME_DISCOVER_PEEK` copy)
  3. How it works (`HomeHowItWorksSection`)
  4. Reviews + FAQ (`HomeReviewsFaqSection`)
- **Do not add** demand-signal posting, become-host, friends, shops, or full map UX to Home — those belong on `/discover` or in-app.
- **Copy:** `src/content/homeMarketing.ts` · fallback cards: `homeLanding.ts` · **Components:** `src/components/home/marketing/**`
- **Layout:** Guest `/` uses a minimal wrapper in `Layout.tsx` (main + deferred site footer only). Signed-in product chrome (`ProductShell`: header, bottom nav, compose rail) loads only on non-marketing routes.

### Member home (`/home`) — product hub

Full layout: `src/home/HomePage.tsx` · copy: `src/home/content/homeCopy.ts` · **[`LANDING.md`](./LANDING.md)** is guest `/` only.

- **Hero** (`HomeHero`) + header location/weather chip (`useViewerGeoScope`).
- **Search** (`HomeDiscoverCard`) → `/search` compose (not live map).
- **Discover peek** (`HomeDiscoverPeekSection`) — Places · Activities · Community; `useHomeDiscoverPeek` applies **viewer browse lens** (anchor/GPS + optional `geoPath`, not profile country). Catalog list projection sends `countryCode` / `geoPath` without map viewport; client filters stay aligned with `BrowseGeoScope`.
- **Do not add** full map UX, become-host, or demand posting here — same boundary as marketing `/` (those live on `/discover`).

**GW-7:** New UI links only canonical routes (`/discover`, `/plan`, `/settings`, …). Retired pathnames are not SPA routes and are not rewritten. Unknown URLs fall through to the SPA 404. Active commitments hub: **`/plan`** (`PLAN_PATH`).

## Source of truth (code)

| Intent | Helper | File |
|--------|--------|------|
| Explore URLs | `explorePath()`, `exploreActivitiesPath()`, `explorePlacesPath()`, `exploreShopsPath()` | `src/explore/routing.ts` · import via `config/routingCatalog` in app code |
| Back from detail | `detailBackPath(kind)` | `src/explore/routing.ts` |
| My activities hub | `myActivitiesPath('joined' \| 'hosted')` | `src/explore/routing.ts` |
| Leftover `?fulfillIntent=` on explore | Stripped on load (`exploreBrowseUrlSync`); pin via `explorePath({ pin })` only | `src/explore/routing.ts`, `src/explore/exploreBrowseUrlSync.ts` |
| Platform nav constants | `EXPLORE_MAP_PATH`, `DISCOVER_SESSIONS_PATH`, `joinAuthPath()` | `src/config/platform.ts` · `platformExplorePaths.ts` |
| Discover browse on explore | `exploreDiscoverBrowsePath()` | `src/explore/routing.ts` |
| Sign-in with return | `buildSignInRedirect(location)`, `signInPathForReturn(path)` | `src/utils/authReturnContext.ts` |
| Post-auth fallback | `resolveAuthExitFallback()` → explore | `src/utils/authRedirect.ts` |
| Plan + history URL helpers | `planUpcomingPath`, `normalizePlanHubSearchParams`, `profileHistoryCompletedPath`, … | Import **`config/routingCatalog`** in app code; implement in `src/plan/planRouting.ts` |
| List discovery URLs | `listDiscoveryPath()`, `listDiscoveryPathFromExploreSearch()` | `src/list/browse/browseListRouting.ts` |
| Crew chat deep link | `activityGroupChatPath()`, `navigateToActivityGroupChat()` | `src/utils/activityGroupChatNav.ts` |
| Open crew chat from activity id | `openActivityGroupChat()` | `src/utils/openActivityGroupChat.ts` |
| Notification → route | `resolveNotificationPath()` | `src/utils/notificationRouting.ts` |

## Browse defaults

**Routing model:** One discovery feed (`/discover` map + segment catalog paths such as `/discover/sessions`) over `GET /catalog`. Category pills (topics) are **filters in the URL**, not `/hiking` or `/shops` path segments. Shareable records use **entity** routes (`/activity/:id`, `/place/:id`, `/venue/:id`, …). Detail: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §4.1 · [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §4.1. Legacy `/discover/list` is retired (404) — use segment paths; there is no `/list` route.

- **Desktop (`lg+`) and mobile:** map-first. Catalog list defaults to `/discover/sessions` (Activities) and `/discover/places`. Desktop Activities/Places may keep a list rail on `/discover?list=1`. People browse is `/matching` (list-only, no map pins).
- **Map framing:** upper-UAE overview (zoom ~8); optional GPS / **Locate** recenters at the same regional zoom (not street-level). Zoomed out, the map shows **country / emirate / area count bubbles** from the cached geo tree (`GET /geo/tree`); from zoom 9 it uses the existing pins.
- Landing on `/discover` is map-only. **List** pill opens `listDiscoveryPathFromExploreSearch()` (segment path, default `/discover/sessions`), keeping current filters. Map **People** opens `/matching` (`participationMatchingPath()`) — not Search, not Discover list, not a map overlay.
- **List explorer (`/discover/sessions`, `/discover/places`, …):** Underline tabs **Activities | Places** (category maps to segment pathname). **Deals** (packages and campaigns) — `dealsListDiscoveryPath()` → `/discover/compositions?compositionKind=package|campaign` with in-list **Packages | Campaigns** tabs (`DealsBrowseFormTabs`). Composition detail routes (`/composition/:id`). Windows Explorer-style **Thumbnails · List · Calendar** (`?layout=`), always sorted by date. Sticky search when a query is applied. Draggable filter FAB (snap to corners) with applied-count badge. Mobile thumbnails are **two columns**. Type icon sits on the cover. Tapping a plan opens entity detail; **Back** returns to this list URL (nested chat/location return to detail first). **Desktop map List** for Activities/Places may open a resizable left drawer on `/discover?list=1`. Hamburger **Discover** opens `/discover`; the mobile List pill goes to the active segment path. Schedule chips use the coming weekday within six days, otherwise `Sat 09 Nov 26`, then the clock from Display settings (`7:00 AM` or `07:00`). Place rows show distance from the viewer’s location when the browser provides a fix.
- **Map filters:** **Activities | Places** lens top-left (`ExploreMapLensToggle`, compass / pin icons) with **People**. **List** floats bottom-left when Recommended is closed (`ExploreMapMobileDock`, list-only). When Recommended is open, **View all** sits on the sheet header (right) and opens the catalog segment. Segment list routes use catalog tabs **Activities | Places**; **View map** bottom-left (`BrowseListViewMapFab`). Quick filters — activities: Anyday · Hiking · Camping · Rideshare · Others; places: State · Hiking · Camping · Others. Extra filters live in the floating filter pop on the list catalog.
- **Guest join:** tapping Join on an activity opens a signup sheet (returns to map after auth).
- First map visit shows a 3-step coach (localStorage `uaetrail:explore-coach-seen`); guest join banner appears after coach is dismissed.
- Pass `list: true` to `explorePath()` for the **desktop** Activities/Places catalog drawer on `/discover`. Full catalog list uses `listDiscoveryPath()` (default `/discover/sessions`). Crews never uses the map drawer.
- **My plan on map:** `explorePath({ myPlan: true, list: true })` sets `myPlan=1` and filters pins to the signed-in member’s wishlist + joined/pending **activities**.
- Filter/panel query params select map context; they do not imply list mode.
- **Others drill-down (Activities tab):** `filter=others` → optional `subtype=events|activities`; when `subtype=activities`, optional `outingTopic` (`climbing`, `trail_run`, `workshop`, `community`, …). Helpers: `explorePath({ filter: 'others', subtype: 'activities', outingTopic: 'climbing' })`.

## Browse — people & crew (Explore map panel)

**Job:** who can I go with, who’s going, who’s looking — **not** chat. Chat is [`/chat`](#chat-chat) ([`COMMUNICATION.md`](./COMMUNICATION.md)).

People browse is **list-only** — `participationMatchingPath()` (`/matching`). Map does not show crew pins. Desktop **Browse people** uses the same module. Wire: `peopleTab=people|professional|community` (default **People** omitted); People facet `peopleFacet=available|everyone` (default **Available** omitted). **Friends** and **Teams** you belong to are **My crew** only (`/people`). **Professional** sub-filter `proKind=guide|porter|agency` (omit = all).

**Communities (`MIG-COMMUNITY-DISCOVER` — shipped):** Discoverable clubs (e.g. women’s hiking · Dubai), sorted **country → city**, under People browse → **Communities** — separate from private **Teams** (`/groups`) and **Operators / Partners**. Join policies (open · request · invite); host manage on `/clubs/:slug`; outings tagged `discoverCommunityId` on publish.

| Lane (`peopleTab`) | Facet (`peopleFacet`) | Data / actions |
|--------------------|----------------------|----------------|
| `people` (default) | `available` (default) | Intent signals + calendar (`member_availability`, map open pins) |
| `people` | `everyone` | Directory connect lane (`GET /me/member-discovery/browse`, `peopleFacet=everyone`) |
| `people` | `available` | Marked calendar + map open/fixed intent catalog |
| `people` | `everyone` | Directory from browse; Pro quota on profile opens |
| `professional` | — | Guide/porter directory + **agency** map pins (`source: agency`) |
| `community` | — | `GET /explore/communities` · `/clubs/:slug` (default on; `VITE_COMMUNITY_DISCOVER=0` to hide) |

Cards show city, outings attended, and a subtle upcoming outing hint (link opens activity on map). **Friends → Host an outing** opens compose (`explorePlanWithFriendPath`). Profile quick launcher: **People** (browse `/matching`), **Friends** (`/people`), **Messages** (chat). **Join me** on activity detail (`ActivityInviteLauncher`). APIs: [`API_ROUTING.md`](./API_ROUTING.md) § Member people reads (browse).

## Explore FAB (+)

**Shipped (MIG compose):** tab FABs **Create session** · **Add place** · **Demand signal** (`activity` · `place` · `signal=free` wire) — see [`CREATE_FLOW.md`](./CREATE_FLOW.md). **Not** the bottom nav **My Plans** tab (`/plan`). Domain lens: **What** (activity) · **Where** (place/facility) · **Who** / **How** on detail only — [`DOMAIN.md`](./DOMAIN.md) § What · Where · Who · How.

Signed-in members tap **+** on `/discover` (or list FAB) to compose. **Guests** → sign-in sheet, then the same compose URL. Closing the wizard returns to the explore or list surface the member opened it from (scroll and the control that opened compose are restored). Community rideshare **To** uses `GET /geo/rideshare-destinations` (see [`API_ROUTING.md`](./API_ROUTING.md) § Geo search). **My cars** and **Safety** opened from that step use the same back stack as the profile hub.

| Choice | Opens |
|--------|--------|
| **Host** | `createWizardDraft` / per-kind hosting wizards |
| **Demand signal** | Open/fixed calendar (`?signal=free` → `PUT /me/availability`) or thin Activity (`?create=activity:<kind>`) |
| **Add on map** | Place or facility submit |

Create URLs emit `activity:*` / `place:*` only. Person calendar is `signal=free`.

**Going from:** required map pin on **activity** flows; **place** uses place/facility pin only.

**Components:** `CreateKindSheet.tsx`, `PersonSignalOpenSheet.tsx`, `CreateFlowShell.tsx` (compose via `parseExploreCreate` / `formatCreateWire`).

## Activity detail (`/activity/:id`)

**Public consumer page (scroll layout):** **Back** · **Share** (hero on mobile, banner on desktop) · cover when present. **Published outing** = same L1 discovery projection as map peek (`buildActivityDetailPageShellCard` → `ActivityDiscoveryPublishedBody` — when/where lines, requirement chips, price). **Hero block:** date · title · venue link. **Host** row · **participants** (policy) · **meeting point** (crew only) · **Transport** strip (accessible by from organize capture · rideshare available with linked plan summary · host **Offer rideshare** when entitled). Linked rideshare and parent-plan cards open the other outing; **Back** returns to the previous screen at the same scroll position with that card focused. **CTAs:** wire `mapPeekActions` — **mobile/tablet** floating footer · **desktop (`lg+`)** sticky right-column card. No Plan/Place/Roster/Transport tabs on the public route. Wire/API: `activity`, `viewerAccess`, `presentation` — [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §15.

**Layering (same pattern as place):** one URL, thin kind files — not one mega `ActivityDetailView` per route.

| Layer | Activity | Place (reference) |
|-------|----------|-------------------|
| Loader | `ActivityDetail.tsx` | `PlaceDetailPage.tsx` |
| Kind pick | `ActivityDetailByKind` | `PlaceDetailPage` (`kind`) |
| L3 shell | `*ActivityDetailPage` → `ActivityDetailPageShell` | `*PlaceDetailPage` → `PlaceDetailPageShell` |
| Scroll body | `ActivityConsumerDetailBody` | `PlaceConsumerDetailPage` (scroll; no public tab bar) |

Public scroll slots come from **`GET /activities/:id` → `presentation.consumerLayout`** (same policy pass as embed `tabs`). Legacy `?tab=` scrolls via `activityDetailConsumerAnchors` — no public tab bar. **Embed only:** `ActivityManageSheet` / host preview use tabbed `ActivityDetailView` (`layout=embedded`). Catalog places: `/trail`, `/camp`, `/venue`; destinations: `DestinationDetailPage`.

**Place detail (`/trail` · `/camp` · `/venue`):** Same modal chrome as activity (`ActivityConsumerDetailModalShell`) — **Back** · kind label · **Share** (header). Registry rows without `images[0]` are excluded from map/registry queries and return **404** on `GET /places/:id` when active (draft preview by submitter still allowed). **Hero image:** region · area · title. **Sections:** kind facts · ratings · about · **Transport** · scheduled activities · **Nearby facilities** (`nearbyFacilities` from `GET /places/:id` + `facility:` / `nearby:` tags) · reviews. **Footer:** **Arrange trip** only. Premium guide on consumer scroll via **`PlacePremiumGuidePanel`** (shared with legacy **`PlaceDetailTabs`** guide tab). **Map peek:** `PlacePeekHero` · kind facts · ratings · scheduled · **Arrange trip** + **View details**.

**Pin summaries (map projection):** `ActivityPeekCard` · `PlacePeekCard` compose shared **`MapPeekShell`** chrome (`MapPeekOverlay` on map); **View details** → consumer detail templates above. “Explore” is the `/discover` surface name only — not this module naming.

**Map peek + list browse (activity · place pins):** One **discovery card contract** — same slots and L1 (`DiscoveryCardModel`), map bubble vs list thumbnail/row presentations only. Slot order, caps, and what L3 owns: [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §**6.1.3**. Engagement wire (`mapPeekActions`, `mapPeekStrips`, overlay) from `resolveActivityEngagementPolicy`; footer parity with detail. CTA matrix: `src/activity/activity-detail-cta-matrix.test.ts` · [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §15.

**Crew gating:** roster, meeting point, crew chat gated on `viewerAccess.canAccessParticipantSurfaces`. Pending viewers see published facts + join CTAs; crew blocks unlock after approval/RSVP. Welcome sheet: **Join group chat** · meeting on page when entitled. Deep link: `?joined=1`. **Host:** manage via wire **Manage** / `ActivityManageSheet` (not a public tab). Copy: `src/content/activityDetailCopy.ts` · engagement: `activityPeekEngagement.ts` · consumer layout guard: `src/config/activityDetailConsumerLayoutGuard.test.ts`.

## Back navigation

Header **Back** walks the in-app stack (`src/utils/backStack.ts`) and pops browser history so the previous screen keeps its scroll position and the control that opened the next screen (`data-nav-focus`, restored by `src/utils/viewReturnMemory.ts`). Auth, verify, and edit/create forms are skipped. A declared parent (`detailBackPath`, profile, Plan, Explore) is used only when nothing in this session is underneath (pasted URL, reload). Hamburger **My Plans** from Explore stores that Explore return. A tagged place opened from an outing returns to that outing.

| Entity | `detailBackPath()` kind | Destination |
|--------|-------------------------|-------------|
| Activity | `'activity'` | `/discover` (activities) |
| Trail | `'trail'` | `/discover?panel=places&filter=hiking` |
| Camp | `'camp'` | `/discover?panel=places&filter=camping` |
| Event venue | `'event'` | `/discover?panel=places&filter=others` |
| Shop | `'shop'` | `/discover?panel=places&filter=shops` |
| Organizer profile (wire kind) | `'host'` | `/discover` |
| Generic / 404 | `'explore'` | `/discover` |

## Product URLs (GW-7)

- **Product UI** must emit canonical paths only (`src/config/routingCatalog.ts`, `src/config/surfacePaths.ts`).
- **No SPA bookmark routes** — `AppRoutes` does not mount `<Navigate>` shims for retired paths (`productUrlInboundGuard` GW7-01).
- **No edge 301s** and **no inbound rewrite tables**. Unknown URLs fall through to the SPA 404.
- **Notification + auth paths:** `meta.path` is used as-is (`inferNotificationPath`). Live `/groups?group=` + `group_message` still normalize to `/chat`. Members without operator access who open `/console/*` are sent to **`/profile`** only (no path rewrite table).
- **Runtime query hygiene (strip only):** stale plan `lens` / `role` removed on `/plan` load; explore drops duplicate `places` / `activity` keys — see `src/plan/planTab.ts`, `src/explore/routing.ts`.
- **Pro entry:** `PRO_MEMBERSHIP_PATH` (`/profile/pro-membership`) — no `/become-host` route.

**Active hubs:** commitments **`/plan`**; outing history **`/profile/history`**; journey map **`/profile/history/map`**.

## Mobile tab shell (signed-in, `md:hidden`)

| Tab (UI label) | Route | Chrome |
|----------------|-------|--------|
| **Explore** | `/discover` | Unified tab header (avatar · brand · notifications) |
| **My Plans** | `/plan` | `ConsumerShell` — Upcoming · Wishlist (`planTab.ts`); goals block on Wishlist |
| **Chat** | `/chat` | Inbox filters (people · groups · outings) |

- **Three bottom tabs only** — Profile is **not** a tab; open via header avatar / hamburger (`MOBILE_BOTTOM_NAV_TAB_PATHS`).
- Sub-routes (e.g. `/settings`, `/chat?group=`, entity detail) use **back** chrome (`MobileDetailShell` or stack `ConsumerShell`).
- User groups and activity outing chats appear in Chat inbox (Groups / Outings filters).

## Consumer detail surfaces (entity pages)

**S9 shells (eng complete):** `consumerDetailQaMatrixGuard` · `npm run s10f:ops:checklist` then `BASE_URL=… npm run s10f:ops:print-routes` (**S10f** manual). **Shell:** `MobileDetailShell` for entity detail; hubs use `ConsumerShell`. Tab wire ids: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §3.1.

| Surface | Route | Tabs / layout (today → target) | Not a standalone page |
|---------|-------|--------------------------------|-------------------------|
| **Activity** | `/activity/:id` | **Scroll layout** — discovery facts + transport strip + wire CTAs (embed/manage: legacy tabs) | — |
| **Place (trail / camp)** | `/place/:id` | **Overview · Facts · Transport · Guide** (`?tab=`; legacy `location` → transport) | No `/trail` · `/camp` routes |
| **Place (venue)** | `/venue/:id` | same as trail | — |
| **Destination** | **`/destination/:slug`** | **Overview · Places · Activities** (`?tab=`); people preview on Overview | No `/area/*` route — use `/destination/*` only |
| **Operator storefront** (agency · shop · partner) | `/publisher/:publisherId`, `/publisher/:publisherId` | `EntityPublicDetailShell` — **About · Outings · Contact** (`?tab=`) | Shop kind uses `/publisher/:publisherId` |
| **Operator storefront** | `/publisher/:publisherId` | `EntityPublicDetailShell` — **About · Outings · Contact** (`?tab=`) | Individual publishers → `/member/:userId` |
| **Member (person)** | `/member/:userId` | Profile card — not a tenant storefront | — |
| **Goals** | — | Embedded on **Plan → Wishlist** (`planWishlistTabPath()`) | No `/goals` route |
| **People browse** | `/matching` | **People · Community · Professionals** | `participationMatchingPath()` — not Discover list, not My crew |
| **My crew (friends)** | `/people` | Friends · requests · following (not participation matching directory) | Canonical only |
| **My Map** | `/profile/history/map` | Journey map under **history** stack | Not a root tab |
| **Explore / Plan / Chat** | see above | Discovery and commitments — **do not** force entity-detail template | — |

## Auth redirects

- Gated actions → always `buildSignInRedirect()` or `signInPathForReturn(returnPath)`.
- Never bare `/signin` when the user should return to the current page or action.
- Participants without a redirect → `EXPLORE_MAP_PATH` after sign-in.

## Copy

User-facing labels: **Discover** = map-first product home (`/discover`). **Activities | Places** are lenses on that map, not tabs. On desktop, browse (list or thumbnails) is the left panel of that view, not a second destination. **People** (sidebar) groups **Crews** (discover list catalog) and **My crew** (`/people`, `/groups`). Map query `panel=places` matches the Places lens.

## Connections QA (local / staging seed)

friend, follow, and group flows for manual QA use demo users from the main seed.

| Command | When |
|---------|------|
| `cd apps/api && SEED_DATA=true npm run seed` | Full reset + `seedConnectionsDemo` (with demo users) |
| `cd apps/api && SEED_CONNECTIONS=true npm run seed` | Refresh friend/follow data only (demo users must already exist) |

**Primary tester:** `visitor@uaetrails.app` with `DEMO_ACCOUNT_PASSWORD` from `.env` (see root `README.md`, `DEV_RUN.md`).

After seed, the API logs a **Connections QA** playbook (friends, incoming/outgoing requests, follow notifications, friends group). UI entry points:

| Scenario | Where |
|----------|--------|
| Accept / decline incoming | `/people`, `/member/:id` |
| Cancel outgoing pending | `/people` (Sent), `/member/:id` (Cancel request) |
| Unfriend | `/people`, member profile |
| Follow alerts | Notifications → **Connections** |
| Leave friends/family group | `/groups` → **Leave group** (non-owner members) |

API integration coverage: `apps/api/tests/connections-flow.test.ts`.

## Adding new links

1. Pick the surface (browse / personal / detail).
2. Use helpers from `src/explore/routing.ts` (or `routingCatalog`) — no raw `/discover?…` strings outside those modules and `platform.ts`.
3. Detail pages pass `backTo={detailBackPath('…')}` unless a tighter parent context exists.
