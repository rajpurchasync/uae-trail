# Domain objects, canonical names & routing

> **Adapter instance + workshop wiring** — not the Neutral Platform product spec alone. Wire truth: `packages/shared-types/src/wire-lexicon.ts` · NPS: `packages/platform-domain/docs/`.

**Purpose:** One vocabulary for **entities**, **wire/storage names**, **TypeScript symbols**, **public URLs**, and **HTTP paths** in this repo. Use this for naming and routing hygiene passes — not ad-hoc synonyms per PR.

**Related:** [`DOMAIN.md`](./DOMAIN.md) (glossary depth) · [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) (§ Naming vocabulary) · [`API_ROUTING.md`](./API_ROUTING.md) (HTTP) · [`NAVIGATION.md`](./NAVIGATION.md) (surface contract) · [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) (bounded contexts)

**Code entry:** `src/config/routingCatalog.ts` (paths — **import this in pages/components/utils**) · `src/config/platform.ts` (map config, feature flags, chrome helpers) · `packages/shared-types/src/entity-path.ts` (`EntityRef`)

**Checks:** `npm run verify:domain` · `npm run verify:routing-canon` (routing catalog vs `scripts/governance/routing-canonical-map.json`)

---

## 1. Canonical entities (product objects)

There are **four consumer entity kinds** on the wire (`EntityKind` / `EntityRef` in `entity-path.ts`):

| Kind | Product name | Mongo / wire | Never add |
|------|--------------|--------------|-----------|
| `place` | **Place** | `locations`, `LocationDTO` | Second “Venue” entity |
| `activity` | **Activity** (outing / plan) | `activities`, `ActivityDTO` | `Trip`, `TripDTO`, `Event` row |
| `member` | **Person** / member card | `users` (profile fields) | “User” in consumer copy |
| `operator` | **Brand operator** (tenant storefront — all business kinds share one URL) | `tenants`, `GET /publishers/:publisherId`, **`/publisher/:publisherId`** | Per-kind URL prefixes (`/agency`, `/partner`, `/shop/:id`); retired wire kinds `tenant` · `shop` · `person` normalize via `normalizeEntityRef` only |

**Demand signal** is not a sixth entity kind. **Open calendar** is **`signal=free`** → **`member_availability`** (`PUT /me/availability`); map items use `source: availability`, pin `availability:{userId}:{slotId}`. **Time+place matching activity** is a thin **Activity** (`create=activity:*`). **Hosting** is create **`activity:*`** → **`activities`**. **Joining a trip** is participation on one **hosted** `activityId` (`activity_requests` / RSVP) — distinct from posting availability.

**Plan** (`/plan`) is the active member tab — **My Plans** list (Up next, Joined, Hosted, Requested, Saved + goals). **Calendar** is a separate page (`/calendar`, `CALENDAR_PATH`) — month projection of the same commitments (joined, hosting, availability). Guests may browse `/calendar` read-only. **Share availability** → explore **`signal=free`** (`planAvailabilityPath()`). **Outing history** (`/profile/history`) is profile inventory. Wishlist: `tab=wishlist` / optional `planSheet=wishlist`. **`/plan` has no create FAB** — see §1.1 create sessions. Operator schedule: **`/overview (operator host)`** — not a second `/hosting` page. Path helpers: `config/routingCatalog` + `src/plan/planRouting.ts` (inbound trip-hub query normalization merged in E3). Calendar lives at `/calendar` only (not a `/plan` layout query).

**Campaigns** are not a seventh entity kind. They are **Activity** rows with `form=campaign` (validity window + `childActivityIds`) projected by `GET /catalog?form=campaign`. Join/request attach to a **child** event/package `activityId`; save may use the campaign id. See §1.2.

---

### 1.1 Words that must not be confused

| Term | Layer | Meaning | Do not use for |
|------|--------|---------|----------------|
| **My Plans** | Consumer tab (`/plan`) | Forward commitments — Up next, Joined, Hosted, Requested, Saved, goals, availability | FAB create menu; past outings (**profile history**) |
| **Host** | FAB (UI) | Publish a **hosted** map **Activity** | Bottom nav **My Plans** tab |
| **Demand signal** | FAB (UI) | **Share availability** (`member_availability`) | Generic “Find” menu; **Plan** as FAB label |
| **Add on map** | FAB (UI) | Member **place** or **facility** catalog submit | Backend `*Contribute*` module names |
| **Plan** | Leftover compose wire | Not accepted — use **Host** /| **Host** | **Demand signal** wire (`host:*`, `seek:*`) | New FAB UI; **My Plans** tab name |
| **Contribute** | Leftover compose wire | Not accepted — use **Add on map** wire (`add:place:*`, `add:facility:*`) | Backend API name; use **place submit** / **facility submit** in code |
| **Organize** | Leftover compose + console | Not accepted — **Host** wire + **host** copy; ``/workspace` operator workspace | Top-level FAB label |
| **Find** | Leftover compose | Not accepted —| **Host** | **Demand signal** wire (`seek:fixed:*`, `seek:flexible`) | Top-level FAB label |
| **Add** | Leftover compose wire | Not accepted — use **Add on map** wire (`place:*`, `place:facility:*`) | Confusing with casual “add a friend” copy |
| **Create** | Product verb (OK) | Casual copy (“create a plan”) | — |
| **Create session** | **Wire / code + bounded context** | Query `?create=` — `activity:*` \| `place:*` ([`CREATE_FLOW.md`](./CREATE_FLOW.md)). Code: **`activity_create`** context, `useCreateWizardRoute`, `CreateFlowProvider.createFlow`. Person calendar: `signal=free`. | User-facing FAB buttons; reserved word **compose** is for **message compose** later — not FAB create |
| **Surface FAB → create** | UI label varies by tab | Discover/list (and Home handoff) FABs → same **`?create=`** / **`signal=free`** spine — different copy, one engine | A second “plan add” or `/plan` FAB architecture |
| **Operator overview** | **Operator surface** (`/overview (operator host)`) | Schedule + manage projection for **tenant publishing** — `src/overview (operator host)Hub/*` | “Hosting hub”, Plan-tab schedule chrome, or second home |
| **Host** | Product role | Individual leading **this outing** (joiner-facing) | The Mongo `tenants` row; the operator desk |
| **Operator** | Product identity | Any publishing identity (community host, guide, shop, agency, partner) + shared **desk** at operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`) | The person on this outing (that's **Host**); a single `tenant` row (Mongo `tenants`) |
| **Publishing profile kind** | Wire `PublishingProfileKind` | How a publishing identity shows up in public — member card vs brand page; operator desk modules | Member **settings** hub `/profile`; `profileComplete` onboarding |
| **Member profile** | Consumer surface | **`/member/:userId`** — one person layout for all member links | The publishing-profile **kind** enum; business **brand** pages |
| **Brand storefront** | Consumer surface (business) | Tenant **public brand page** — `/publisher/:publisherId`, `/publisher/:publisherId` (`shop` kind uses `/publisher/:publisherId`; read `GET /publishers/:publisherId`) | Calling community hosts or pro guides a “storefront” (they use the member profile shell) |
| **Tenant storefront** | Code + wire | **One tenant row** for all publishing kinds (guide, agency, shop, partner, …): `TenantStorefront*`, `x-tenant-id`, `EntityKind: tenant` | Consumer copy — **host**, **guide**, **agency**, **shop**, **partner**, **operator**; Pro path = [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § One stack |
| **Organizer** | Retired label | — | Product noun is **host** (activity) or **tenant** (storage) |
| **Partner** | Product kind | Hotel / campaign / brand **host storefront** — not a shop, not a tour agency | Outdoor gear **shop**; do not call shops “partners” in UI |
| **Agency** | Product kind | **Tour operator** — join trips remotely; storefront is **not** “visit this pin to join” | Gear **shop**; map **Place** venue |
| **Shop** | Product kind | **Outdoor retail** operator — contact, outbound website; optional **community gear place** pin (`PlaceKind.shop`); public brand URL `/publisher/:publisherId` (no in-app catalog) | Tour **agency**; hotel **partner** |

**Member profile “public”** does **not** mean guests. Setting `profileVisibility: public` allows other **signed-in members** to open the **public card** on `/member/:id`. **Guests** get sign-in prompt only (API policy in P3). See [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Profile visibility.

Full glossary depth: [`DOMAIN.md`](./DOMAIN.md) · FAB spec: [`CREATE_FLOW.md`](./CREATE_FLOW.md).

---

### 1.2 Map discovery: **Where** vs **Who**

Explore and campaigns answer two questions. Do not merge them in copy or DTOs.

| Lens | Question | Map / feed examples | Entity kinds |
|------|----------|---------------------|--------------|
| **Where** | What **place** or **pin** is here? | Trails, camps, venues, **shop pin**, future **partner pin** (hotel) | `place`, shop as **Place** + `shop` storefront |
| **Who** | Who can I go with — friends, teams, guides/operators, intent (available as hiking, guide, …) | Activities, demand, People directory (`/matching`), **`/people`** connections hub | `activity`, `person`, **friend** (wire), **`/me/member-discovery/*`**, **`member_availability`** (intent) — not chat. Participation pillars: `packages/shared-types/src/participation-company-pillars.ts`. |

An **Activity** is **Who + When** (often anchored to **Where** via `locationId`). A **tour agency** is **Who** (brand + trips) without requiring a visit pin to participate. Community **gear** pins are **Where** (`place`). **Shop operators** are **Who** on `/publisher/:publisherId` with optional site anchor — no in-app product catalog.

---

### 1.3 Publishing profile kinds (`PublishingProfileKind` — wire)

**Publishing profile kind** is the flavor of **public publishing identity**: which **public shell** (layout + URL) and which **operator desk** modules apply. It is **not** the member settings hub (`/profile`) or `profileComplete` gates.

| Shell class | Kinds | Public surface |
|-------------|-------|----------------|
| **Member profile** | `community`, `pro_guide` | **`/member/:userId`** — one person card; no separate brand page |
| **Brand profile** | Operator **kinds** per vertical — e.g. outdoors `agency`, `shop`, `partner`; other verticals consultant/mentor templates | **`/publisher/:publisherId`** for every business kind — product copy **brand storefront** where business-facing |

One **person** account; zero or more **publishing profiles** (each backed by a `tenants` row when publishing). Orthogonal to `EntityKind` (§1.5).

| Kind | Product | Map pin? | Join / book model | Public URL (today) |
|------|---------|----------|-------------------|-------------------|
| `community` | friend host (no brand page) | Via activities / availability pins only | Host on map | `/member/:userId` only |
| `pro_guide` | Pro individual — same person as community, plus Pro membership | **No** person pin | Activity join / request | **`/member/:userId`** |
| `agency` | Tour **operator** (company profile) | **Optional** site pin (office, trailhead hub, meet point) | Activities + paid trips | `/publisher/:publisherId`; linked users show **operator name** on member profile |
| `shop` | Shop **operator** | **Optional** site pin (storefront) | Directions, contact, outbound website | `/publisher/:publisherId` + `GET /publishers/:publisherId`; linked users show **operator name** on member profile |
| `hospitality` | Hotels, lodges, stay + hike packages | **Optional** site pin (property on map) | Stays + linked Activities (future) | TBD |
| `partner` | Campaign / brand partner | **Optional** site pin (property, campaign venue) | Campaigns + linked Activities (future) | `/publisher/:publisherId` |

**Invariant (all kinds):** Every publishing profile has a **tenant** row + **one shared desk** (SPA **operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)**, HTTP **`/workspace/*`**). **Business kinds** also expose a **brand profile** (brand storefront URL). **Individual kinds** use the **member profile** as the only public shell. **Site anchor** = optional linked **Place** and/or **Facility** with coords + `destinationId` (shop pin, agency office, hotel, partner venue). Pin absence does not remove operator status (remote agencies); pin presence does not make the row “shop-only”.

**Shops ≠ agencies ≠ partners** — separate Pro applications and **operator kind** labels (adapter/vertical), not separate consumer URL prefixes. **Not** separate supply stacks. Code today: `hostProfileType` `individual` \| `agency` \| `shop`; extend with business **subtype** on Pro Business path ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Pro membership ladder).

---

### 1.4 Shop listing lifecycle (Where + storefront)

| Stage | Who | Product behavior |
|-------|-----|------------------|
| **Catalog / admin** | Platform admin | Community gear **Place** (`PlaceKind.shop`) on map; no operator console |
| **Claimed** | Business via **Pro Membership** | Ownership verified; moves toward managed tenant |
| **Managed** | Pro shop tenant | Owner console, team, profile edit |

**Pro guides** use the **member profile** as the public individual surface (no separate brand pin). **Business operators** use **operator storefronts**; any may add a **site anchor** for map/directions (§1.3 invariant). **Discovery emphasis:** shops and hospitality skew **Where**; agencies often skew **Who** (activities first) — product copy, not a hard platform rule.

---

### 1.5 `EntityKind` (URLs) vs **operator kind** (`PublishingProfileKind` — wire)

| `EntityKind` | Consumer URL | Paired with |
|--------------|--------------|-------------|
| `place` | `/place/:id` (aliases `/venue/:id` for event sites) | `PlaceKind` (`hiking` = **Trail** in UI, community gear `shop` pin, …) |
| `activity` | `/activity/:id` | Host tenant + participation |
| `member` | `/member/:userId` | `profileVisibility` + profile `viewerAccess` (§15); individual publishing kinds (`community`, `pro_guide`, …) |
| `operator` | **`/publisher/:publisherId`** (desk console reserves first segments — `overview`, `activities`, … — not brand slugs) | **Operator kind** axis: adapter labels (`agency`, `shop`, `partner`, …) — templates + desk IAM, not URL prefix |

`parseEntityRefFromPathname` resolves brand operators on **`/publisher/:publisherId`** only (no `/agency` · `/partner` · `/shop/:id` consumer routes). Wire-retired kinds (`tenant`, `shop`, `person`) normalize via `normalizeEntityRef` on ingest — do not add new call sites. Consumer copy: **Host** (individual on an outing) / **guide** / **agency** / **shop** / **partner** — not “organisation.” **Operator** = publishing identity + **desk** (operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)) for every kind. **Organize/publish** = capabilities on **`GET /me/status`** (`profileComplete`, `publish.*`) — not `/me/*` personas. Retired in **architecture/API**: `host` paths and new `Host*` hooks; see `MEMBER_MODEL.md` § Naming vocabulary.

---

### 1.7 Catalog ontology, FAB, compose wire

[`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4. **`MIG-PLATFORM-COMPOSE-OPERATOR-2026`** — create emit **`activity:*` \| `place:*`**; person calendar **`signal=free`**; wishlist **not** a create kind; leftover **`offering`/`intent`/`seek`/`host`/`add`/`availability` emit forbidden** from `src/`.

**Simple lens (product):** **What** = Activity · **Where** = Area / Place / Facility · **Who** = Person / Host / Operator · **How** = participate (**context only** — not a fourth catalog entity) — see [`DOMAIN.md`](./DOMAIN.md) § What · Where · Who · How. Do **not** use “destination place” in copy or new code names.

#### Catalog entities (persistence targets)

| Wire / storage | Product | FAB | Notes |
|----------------|---------|-----|--------|
| `locations` (places) | **Place** | **Add on map** → Place | `PLACE_CATALOG_KINDS` after CPC amenity split |
| `facilities` (**CPC-2**) | **Facility** | **Add on map** → Facility | `parentPlaceId?`, `destinationId`, `facilityKind` |
| `activities` | **Activity** | **Host** | **Demand signal**|| **Host** | **Demand signal** (fixed map post) | Not catalog |
| `member_availability` | **Demand signal** || **Host** | **Demand signal** → flexible | No map pin; **People browse → Available** lists members with future slots (`GET /explore/people/availability`); day+type **notify** + FAB hosted preview only |
| `areas` | **Area** | — | Hub |
| `tenants` + merchant | **Shop storefront** (`EntityKind.shop`) | — | **Operator desk** operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`) (HTTP `/workspace/*`) — not FAB |
| — | **Operator desk** | — | Person + tenant header; every publishing kind |

**Register** = provenance + moderation/publication — field `registeredByUserId` (leftover `submittedById` copies on API boot). **No** `Contribute` API resource.

#### Lifecycle (catalog rows)

| Axis | Values |
|------|--------|
| `moderationStatus` | `pending` \| `approved` \| `rejected` \| `suspended` |
| `publicationStatus` | `listed` \| `unlisted` \| `anchor_only` |

Member **Add** → typically `pending` + `unlisted`; public `/place` or `/facility` when policy allows ([`CREATE_FLOW.md`](./CREATE_FLOW.md)).

#### FAB product verbs vs wire

| UI (FAB) | Meaning | Wire `?create=` (emit) |
|----------|---------|------------------------|
| **Create Trip** | Publish outing you lead | `offering:<kind>` |
|| **Host** | **Demand signal** → fixed | Thin outing (time + place) | `create=activity:<kind>` |
|| **Host** | **Demand signal** → flexible | Member availability (open days) | `signal=free` |
| **Add on map** | Submit **place** or **facility** | `place:<kind>` \| `place:facility:<kind>` |
| **Want to go** (Plan) | Save venue for later | *(none)* — `POST /me/wishlist` |

**Intent** = Demand signal product pillar (flexible + fixed). Inbound `host` / `seek` / `add` bookmarks parse to the rows above. Detail: [`CREATE_FLOW.md`](./CREATE_FLOW.md).

**Create** is the **query param name** (`?create=`) — not FAB copy. **Compose** is reserved for **message compose** later ([§1.1](#11-words-that-must-not-be-confused)).

#### URLs (target, CPC-6)

| Entity | Canonical path |
|--------|----------------|
| Place | `/place/:id` |
| Facility | `/facility/:id` |
| Activity | `/activity/:id` |
| Submissions inventory | `/profile/submissions` |

Place URLs: `/place/:id` (trail/camp and any catalog place); `/venue/:id` for event venues. Retired `/trail`, `/camp`, `/event` aliases are not rewritten.

#### Catalog reads (target)

- `GET /places/catalog` — **places** only (`segment=place`); `purpose=organize_picker` \| `map` \| …
- `GET /facilities/catalog` — amenities; filters `destinationId`, `parentPlaceId`, `facilityKind`
- `GET /catalog?q=&country=&area=&venue=` — find spots/events by country, area, and venue **name** (`geoRef` + title text)
- `GET /geo/tree` — hierarchy for explore search hints and **`/geo`** tree page; country URLs at `/geo/country/:code`; curated hubs **`/destination/:slug`** (not geo nodes); geo node pages at `/geo/n/:id` (country / state / venue summaries). Event-venue consumer URL is **`/venue/:id`** (`placeDetailPath('event', id)`); `/place/:id` remains a working hub for all place kinds.

Place picker HTTP is **`GET /places/catalog`** (places only). `GET /places/registry` is 410. Implementation map: `SYSTEM_COHERENCE.md` §8.4.9.

---

### 1.6 Member engagement: Follow · Wishlist · Goal (not “favorites”)

| Product | What | Storage / API | Notes |
|---------|------|---------------|--------|
| **Follow** | People you want updates from | `user_follows` · `POST /me/following/:userId` | **Friends** (friends) auto-follow on accept |
| **Follow** | Venues and brands you watch | `entity_follows` · `/me/entity-follows` | Map/list **Follow** control — not the wishlist star |
| **Wishlist** | Private “save for later” | `user_wishlist` · `/me/wishlist` | **Venues** (`locationId`) and **activities** (`activityId`) only — not demand, not people |
| **Goal** | Time-bounded target count | `user_goals` · `/me/goals` | Progress from joined/hosted outings + visited map pins — not wishlist saves |

**Journey map** (`/profile/history/map`, `POST /me/map-pins`): personal **visited** vs **want to go**. Catalog **Want to go** venues (`user_wishlist` `locationId`) compose onto the same map as joined/hosted/self pins. Goal progress uses **visited** + attendance, not wishlist rows.

**Retired product term:** “Favorites” — do not use in UI or new API paths.

---

### 1.6a Teams vs Communities (private vs discoverable)

| Product | Job | Storage (today) | Discover? |
|---------|-----|-----------------|-----------|
| **Team** | Private crew — roster-first; optional team wall chat for adults | `member_groups` with `kind: team` + `teamLabel` (`family` \| `friends` \| `colleagues` — labels only) | **No** — invite / link only |
| **Outing crew** | Chat for one published activity | `member_groups` with `kind: outing_group` + `activityId` — **not** a team | No |
| **Community** | City-scoped discoverable group (e.g. women’s hiking · Dubai) — Strava-club style | **Future** `community_groups` + `geoRef` — **not** `social_groups` | **Yes** — People browse → **Communities** list, sorted country → city |

**Teams:** Create = name + team type label + invite adults; **Family** teams may add **children under 12** on the roster (`SOCIAL_TEAM_KID_ROSTER_MAX_AGE_YEARS`). **Operators / Partners** remain tenants (`agency`, `partner`) — monetization and campaigns, not Teams.

**Communities (program `MIG-COMMUNITY-DISCOVER`):** public/private visibility, join policies (open · request · invite), community home, activities hosted **as** the community; directory under Explore People browse — same projection discipline as `GET /catalog` / list (no parallel client catalog merge).

**Do not** call Teams “social groups” in consumer copy. **Do not** overload **Community host** (friend publish tier in `MEMBER_MODEL.md`) with **Community** (discoverable group).

### 1.6b Group primitives (consumer model)

| Primitive | Job | Storage | Discoverable? | Not this |
|-----------|-----|---------|---------------|----------|
| **Team** | Private roster (labels: Family · Friends · Colleagues); optional wall chat (adults) | `member_groups`, `kind: team`, `teamLabel` | No | Outing crew; operator tenant |
| **Outing crew chat** | One thread per confirmed **Activity** outing | `member_groups`, `kind: outing_group`, `activityId` | No — inbox **Outings** | A Team; the Activity entity row |
| **Community** | City-scoped discoverable club (Strava-style) | Future `community_groups` + `geoRef` | Yes — People browse module | `member_groups`; friend **Community** publish tier |
| **Direct chat** | 1:1 member messages | `chat_messages` (peer pair) | — | Group wall |
| **Operator / Partner** | Brand storefront, trips, campaigns | `tenants`, activities they host | Via map / deals (future) | Teams or Communities |

**Wire:** Prefer `kind` + `teamLabel` on group DTOs. Legacy `type: activity` is inbound compat only — normalize to `outing_group` in storage and API responses (`resolveMemberGroupShape` in `@uaetrail/shared-types`).

**Out of scope for “groups”:** generic chat-only rows without roster or `activityId`, and **`member_groups` for operators** — those stay on tenant / publishing surfaces.

---

## 2. Three naming layers (always specify which you mean)

| Layer | Use for | Examples |
|-------|---------|----------|
| **Product / UI** | Copy, nav labels | Place, Activity, **Host** (FAB + individual on this outing), **Operator desk** (any publishing kind, operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)), Friends, Pro Membership — not **Compose** for FAB |
| **Code (modules)** | Files, hooks, components — **bounded context** from [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §3 | `src/explore/*`, `src/member-plan/*`, `useMemberStatus`, `tenantActivityClientApi`, `routes/workspace/*` — see **§13** |
| **Wire / storage** | HTTP paths, Mongo until versioned migration | `/locations`, `LocationDTO`, `activity_requests`, `hostUserId`, `x-tenant-id` |

**Rule:** Product says **Place**; API may still say `/locations` and `LocationDTO` until a deliberate migration. Do **not** introduce new `Location*` **product** names in UI.

---

## 3. Public URL canon (browser paths)

Built only via **`routingCatalog`** or `@uaetrail/shared-types` `entity-path` helpers:

| Entity | Pattern | Builder |
|--------|---------|---------|
| Place (hike / camp) | `/place/:id` | `placeDetailPath('hiking'|'camping', id)` |
| Place (event venue) | `/venue/:id` | `placeDetailPath('event', id)` |
| Activity (all outing types, incl. `activityType: event`) | `/activity/:id` | `activityDetailPath(id)` |
| Activity crew (roster, host actions) | `/activity/:id/roster` | `activityRosterPath(id)` |
| Event venue place | `/venue/:id` | `placeDetailPath('event', id)` |
| Individual (community or Pro) | `/member/:userId` | `memberProfilePath(userId)` · `resolveActivityPublisherProfilePath` |
| Brand operator (any kind) | `/publisher/:publisherId` | `publisherProfilePath(publisherId)` |
| Person (community host) | `/member/:userId` | `memberProfilePath(userId)` |
| Shop operator (brand) | `/publisher/:publisherId` | `publisherProfilePath(publisherId, 'shop')` |
| Browse | `/discover` (+ query) | `explorePath()` in `src/explore/routing.ts` |
| Plan tab | `/plan` | `PLAN_PATH` · UI label **My Plans** (`PRODUCT_PLAN_SURFACE_TITLE`) · path helpers `src/plan/planRouting.ts` (`TRIPS_PATH` is not a product constant) |
| Outing history (profile) | `/profile/history` | `PROFILE_HISTORY_PATH` |
| Journey map | `/profile/history/map` | `JOURNEY_MAP_PATH` |
| Personal hub | `/profile` | `PROFILE_PATH` |
| Member badges | `/profile/badges` | `PROFILE_BADGES_PATH` — achievements only (no Trail Points) |
| Club (discoverable community) | `/clubs/:slug` | `communityClubPath(slug)` — not a `/community` feed |
| Pro / business | `/profile/pro-membership` | `PRO_MEMBERSHIP_PATH`, `proMembershipPath()` |
| Operator desk | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`) · HTTP `/workspace/*` | `OPERATOR_*_PATH` in `src/config/surfacePaths.ts` |

**Parse inbound links:** `parseEntityRefFromPathname(pathname)` → `EntityRef`.

**Retired pathnames** (do not link): `/trips`, `/messages`, `/become-host`, `/map`, `/profile/settings`, and other dropped aliases are **not rewritten**. **No SPA `<Navigate>` bookmark routes** (GW-7). Detail: [`NAVIGATION.md`](./NAVIGATION.md) § Product URLs (GW-7).

### 3.1 Consumer detail tab wire ids

Query param **`tab`** where noted. **UI labels** may differ from wire ids (activity). **Code:** activity `src/activity/activityDetailTab.ts`; place `src/place/placeDetailTab.ts`; area/operator storefront `src/area|operator/public/*DetailTab.ts`; guard canon `src/config/consumerDetailTabWireCanon.ts`. **Plan:** [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §6.2 / `consumerDetailQaMatrixGuard`.

| Surface | Route prefix | Wire tab ids (canonical → target) | Deep link |
|---------|--------------|-----------------------------------|-----------|
| Activity | `/activity/:id` | **`presentation.sections`** (no tab bar). **Embed/manage:** same `sections` + `footerByTab` | Legacy `?tab=` → scroll anchors (deprecated). **FE:** `ActivityDetailByKind` → `*ActivityDetailPage` → `ActivityDetailPageShell` → `ActivityDetailSections` |
| Place (trail/camp/venue) | `/trail`, `/camp`, `/venue` | **Public scroll** (no tab bar). Legacy wire: `overview` · `facts` · `transport` · `guide` (alias `location` → `transport`) | `?tab=` deprecated · `src/place/placeDetailTab.ts`; **FE:** `*PlaceDetailPage` → `PlaceDetailPage` → `PlaceDetailPageShell` → `PlaceDetailSections` — L1 `buildPlaceDetailPageModel`; kind facts `PlaceDetailKindFacts` (trail / camp / event) |
| Destination hub | `/destination/:slug` | `overview` · `places` · `activities` (people on overview) | `?tab=` · `src/destinationDetail/destinationDetailTab.ts` |
| Brand operator storefront (all business kinds) | `/publisher/:publisherId` | `about` · `outings` · `contact` | `?tab=` · `src/operator/public/organisationPublicDetailTab.ts` |

**Aliases (one release when renaming place tabs):** `location` → `transport`; document in Phase 3 PR.

**Guards (Phase 7):** entity detail routes must use `MobileDetailShell` / `EntityPublicDetailShell`; tab ids must match this table.

### 3.2 Detail surface data lineage (read ↔ write)

Detail UIs must load from the **canonical read API** for that entity; writes use the **same bounded context** (no parallel Mongo shapes in pages). **FE:** `src/hooks/*ClientApi` facades only (`detailSurfaceDataLineageGuard.test.ts`). **Manifest:** `scripts/governance/bounded-context-manifest.json`.

| Surface | Route | Data owner (Mongo / service) | Who writes | Read HTTP | FE facade (consumer) | Notes |
|---------|-------|------------------------------|------------|-----------|----------------------|--------|
| **Activity** | `/activity/:id` | `activities` + participation | Member **Organize/Find** FAB, host publish (`member-publish-gate`) | `GET /activities/:id` (`viewerAccess`, presentation) | `usePublicActivityDetail` | Not trail inventory — scheduled outing |
| **Member (person)** | `/member/:userId` | `users` profile | Member `PATCH /me/profile` | `GET /member/:userId/profile` | `memberPublicProfileApi` | ≠ tenant storefront |
| **Operator brand** (agency · shop · partner) | `/publisher/:publisherId`, `/publisher/:publisherId` | `tenants` + `merchant_profiles` (shop) | Host onboarding / `publisherWorkspaceClientApi` | `GET /publishers/:publisherId` | `publisherWorkspaceClientApi` / `fetchPublisherPublicProfileById` | Shop kind shares agency URL prefix; individual Pro → `/member/:userId` |
| **Community gear place** | `/place/:id` | `locations` (place rows) | FAB **Add → Shops** (`add.place.shop`) — see [§1.7](#17-program-cpc--catalog-ontology-fab-compose-wire) | `GET /places/:id` | `placeDetailClientApi` | Not operator storefront |
| **Place** | `/place/:id` (CPC-6; legacy `/trail`·`/camp`·`/venue`) | `locations` (place rows) | Staff `admin.*` `/places` · HTTP `/platform-ops/places`; member **Add → Place**; host **new spot** (photo + pin; city from coords) stays DRAFT until admin activate (`registryListed` + `activity_venue_live`); submit **`destinationId`** | `GET /places/:id`; `GET /places/catalog`; linked **facilities** via **`parentPlaceId`** | `placeDetailClientApi` | Place catalog excludes facilities after CPC |
| **Facility** | `/facility/:id` | **`facilities`** (**CPC-2**) | Staff `admin.*` `/places` (facility segment) · HTTP `/platform-ops/facilities`; member **Add → Facility** | `GET /facilities/:id`; `GET /facilities/catalog` | TBD `facilityDetailClientApi` | **`destinationId`** + optional **`parentPlaceId`** |
| **Destination** | `/destination/:slug` | `destinations` store | **Staff** `/platform-ops/destinations` · `admin.*` `/places?view=hubs` | `GET /destinations/:slug` (preview slices) | `destinationHubClientApi` | Previews filter published activities + active places by **`destinationId`** |

**Catalog:** place catalog browse uses `GET /places/catalog` — detail pages use **per-id** `GET /places/:id`, not a registry blob.

**API lineage contracts:** `apps/api/tests/detail-surface-lineage-contract.test.ts` (admin area/place publish → public GET; member profile → public profile).

**Cross-links:** [`CREATE_FLOW.md`](./CREATE_FLOW.md) (member writes) · [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) · geography § in this doc · [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §6.2 / `consumerDetailQaMatrixGuard` §18.

### 3.2.1 Discovery projection → detail page → actions (L1–L3)

Map/list **peek** and entity **detail** share one engagement contract per viewer state. **Policy** lives on the API (`viewerAccess`, `presentation`, `mapPeekActions` / `mapPeekStrips`); React only maps wire → UI (`resolvePeekDetailAccess`, `resolveActivityDetailWirePresentation`, `executeActivityMapPeekAction`). **Guards:** `detailSurfaceWiringAcceptance.test.ts`, `mapDetailEngagementParity.test.ts`, `activityDetailAcceptance.test.ts`.

| Surface | L2 map peek | L3 consumer shell | Detail CTA | Participation / actions on L3 |
|---------|-------------|-------------------|------------|-------------------------------|
| **Activity** | `ActivityMapPeekHost` → `ActivityPeekCard` → `peek/activity/*` | `ActivityDetailByKind` → `*ActivityDetailPage` → scroll body + wire CTAs | `PeekDetailLink` + `view_detail` in `mapPeekActions` | Join/RSVP: `POST /participations`; **public** slots from `presentation.sections` + `mapPeekActions`; embed: `footerByTab`; guest: `ActivityDetailGuestGate` |
| **Place** | `PlaceMapPeekHost` → `PlacePeekCard` (`PlacePeekHero` · `PlacePeekBody` · `PlacePeekActions`) | `*PlaceDetailPage` → `PlaceDetailPageShell` → `PlaceDetailSections` | **Plan trip** · `PeekDetailLink` **View details** | `PlacePlanList` (page and peek) from `GET /places/:id/activities`; reviews; transport; `nearbyFacilities`; premium guide `PlacePremiumGuidePanel` |
| **Destination** | `mapPeekSlots` → `DestinationPeekBody` / `DestinationPeekActions` | `DestinationDetailPage` → `DestinationDetailView` (`MobileDetailShell`) | Links to `/destination/:slug`, explore `?destination=` | Browse-only hub — join on child **activity** rows |
| **Operator map pin** (`source: shop`) | `OperatorMapPinPeekActions` + `PeekDetailLink` | `TenantStorefrontPage` (`EntityPublicDetailShell`) | `publisherProfilePath(publisherId, 'shop')` → `/publisher/:publisherId` | Reviews on tenant id; outbound **website** only |
| **Agency** | Catalog / activity publisher row (not `source: agency` map rows) | `OrganisationProfile` → `OrganisationPublicProfile` (`EntityPublicDetailShell`) | `resolveActivityPublisherProfilePath` from activity | Message/follow; listed outings → `/activity/:id` |
| **Member** | People browse / roster links | `MemberProfile` (`viewerAccess` on `GET /member/:userId/profile`) | `/member/:userId` | Persona sheet: left-aligned identity; **Open to** block (demand-signal data, join/guide voice); viewer connect; About + Speaks + social; **On the trail** (hosted/joined upcoming) — owner preview hides connect |

### 3.2.2 Member profile — one page, browse lenses

**Route:** `/member/:userId` only (`MemberProfile` → `MemberProfileView`). **People** social hub (`/people`), Discover people catalog, activity host rows, chat avatars, and notifications all **link here** — no parallel “friends profile” or “public profile” routes. Self hub stays `/profile`; owner **public preview** uses `/member/:id?view=public` on the same layout. Users linked to a **shop or agency operator** show the **operator display name** on the card (link → `/publisher/:publisherId` or `/publisher/:publisherId`); Pro **guides** do not get a separate storefront link — the member card is the individual public surface.

**Path helpers:** Wire URLs — `memberProfilePath(…)` (`packages/shared-types/src/entity-path.ts`), including `{ publicPreview: true }` → `view=public`. Consumer surfaces — **`memberProfileLink(userId, lens)`**; owner preview — **`memberPublicPreviewLink(userId)`** (`src/member/memberProfileLink.ts`) so people browse, friends list, roster chips, notifications, chat avatars, and the self-hub public preview share one builder. `discover=1` + `from=discover` = directory quota on `GET /member/:userId/profile`; other lenses set `source=` only. Public preview is not a browse lens.

| Browse lens (`source`) | Where user starts | Who may **see roster / card** | Who may **open** `/member/:id` (API `viewerAccess`) |
|------------------------|-------------------|-------------------------------|-----------------------------------------------------|
| **`discover`** (public directory) | People **Connect** / `GET /users/browse` | Members with `profileVisibility: public` in directory | **Signed-in**; discover opens count toward quota (**Pro** = unlimited per `memberHasUnlimitedDiscovery`) |
| **`host`** | Activity host row, **Looking for**, approved outing context | Participants + hosts on shared / hosted activities | **Signed-in** with `host_of_activity`, `activity_participant`, or public card when visibility allows |
| **`friends`** | **People** (`/people`), **Going** / network roster | Accepted friends (+ followed where shown) | **Accepted friend** → `exposure: full`; others follow visibility rules |
| **`available`** | People **Available** tab | Members signaling availability | **Any signed-in member** (public card minimum; trusted fields per §15) |
| **`organic`** (default) | Deep links, search, notifications | N/A | `resolveProfileViewerAccess` + `profileVisibility` |

**Public card (others + `?view=public`):** first name with optional Pro/Host/Team chips, city/country under name when set (no job-title or profileRoleLabel subtitle), friend/follow CTAs (Message + Unfriend when friends; Follow only when not friends — accepting a friend auto-follows; unfriend keeps follow unless the dialog opts out), trust line under the person card, then **Available for** hike/camp (etc.) on dates when shared, then About, Speaks, Social (Instagram/TikTok outbound links), **Outings** (Hosting map-public + Joined with `upcomingActivities` privacy). Hub (`/profile`) has **How others see you** — the public card does not repeat that banner. No age, date of birth, hero KPIs, or past trips.

**Exposure on the page:** one layout; **field depth** is `viewerAccess.exposure` (`public` vs `full`) — not a different React tree per lens. Frontend must not branch authorization on `source=`; lens only affects API discover flag and analytics.

**People browse L1 rows:** `memberBrowseRowModel.ts` (`MemberBrowseRowVm`) — directory, availability, going → `CrewBrowseMemberRow`; parallel to `discoveryCardModel` for map catalog pins.

**Creation (writes) → read:** Organize/Demand signal FAB → `POST` host activities / `PUT /me/availability` (`CREATE_FLOW`); places → admin or **Add** contribute → `locations`; shops/agencies → tenant onboarding; areas → admin publish. After publish, the same ids appear on `GET /catalog` (L1 `discoveryCardModel`) and on the entity `GET` above.

---

## 4. Explore URL canon

| Concern | Canonical | Avoid |
|---------|-----------|--------|
| Map home | `EXPLORE_MAP_PATH` (`/discover`) | `/map`, leftover `/explore`, bare `/shop` |
| FAB deep link (wire) | `create=activity:*` \| `place:*` · **`signal=free`** (person calendar); product = **Create session · Add place · demand signal** | User-facing “Compose”; `/host/activities/new` for consumers |
| Panel/filter query | `explorePath({ panel, filter, … })` | Raw `` `/discover?${...}` `` outside `explore/routing.ts` |
| Demand signal pin | `availability:{userId}:{slotId}` (`source: availability`) | Other pin id schemes |
| Full-screen list browse | `DISCOVER_SESSIONS_PATH` + `discoverListPathForCategory()` + `listDiscoveryPath()` | `/list`, `/discover/list` (retired), `/hiking` category roots |
| List ↔ map handoff | `exploreMapPathFromListSearch()`, `listDiscoveryPathFromExploreSearch()` | Second filter vocabulary on segment list paths |

Explore URL builders live in `src/explore/routing.ts` (re-exported from `config/routingCatalog`); list helpers in `src/list/browse/browseListRouting.ts`. The old `utils/exploreRouting` shim is **removed** (`exploreModuleBoundary.test.ts`).

### 4.1 Browse vs entity paths (mental model)

**North star:** members **discover people and plans** on one browse surface; they **open one record** when they care about join, follow, or share.

| Layer | URL pattern | Job | Cache / load |
|-------|-------------|-----|----------------|
| **Browse (feed)** | `/discover?…` and `/discover/sessions` (etc.) `?…` | Map-first discovery; list **category** uses pathname segments (`/discover/sessions`, `/discover/places`, …); topic + pin-kind filters stay in **query** | One read model: `GET /catalog`. Map (`/discover`) pins **Activities** and **Places** with coordinates only. Catalog list is `ListDiscoveryExperience` with underline tabs **Activities · Places**. Desktop Activities/Places may keep `/discover?list=1` as a list rail.| **Host** | **Demand signal** (`/matching`) is an independent directory (People · Community · Professionals) via **member_discovery** — not map pins, not Discover list tabs. **Explorer cards (Activities):** `buildListFeedCards` → `listFeedPosterStandard.ts` + `listPosterPresentation.ts`; primary detail CTA uses `primaryActionHref` → `activityDetailPath`. **Places (`listCat=places` filter on `/discover/places`):** location-bounded venues + gear shops. Agencies fold into People browse Professionals. Unlocated campaigns stay on the Activities list. |
| **Entity (document)** | `/activity/:id`, `/place/:id`, `/venue/:id`, `/publisher/:publisherId`, `/publisher/:publisherId`, `/member/:userId`, … | Share link, notification target, SEO snippet, per-record auth (`viewerAccess`) | Per-entity fetch + cache (`activity`, place, tenant). **Not** used as “browse all hikes” hubs. |
| **Personal (not public browse)** | `/plan`, `/profile/history`, `/profile`, `/settings` | Upcoming + goals; history + journey map; profile hub; **app settings** (not `/profile/edit`) | `/me/*` APIs; separate from explore map payload. |

**Do not add** parallel browse roots such as `/map`, `/list`, `/activities` (catalog), `/places`, `/shops` as top-level **category pages** — that duplicates filters already expressed on `/discover` and discover segment paths. **Mobile bottom nav:** five tabs (Home · Discover · My crew · Plans · Chat) — Activities | Places are Discover map lenses; list catalog default is `/discover/sessions`. Search compose is `/search` (Home entry), not a bottom tab. Coming soon lives on `/plan`. Use `mobileBottomTabHomePath()` / `listDiscoveryPath()`.

**When a new path is justified:** marketing/SEO landings that **deep-link into** `explorePath({ … })` with the same filter params; partner embeds; or a **new bounded context** with its own read API (document in Tier-1 before shipping).

**Three maps (do not conflate):** (1) **Explore** — public discovery; (2) **Journey map** — `/profile/history/map` (consumer), `GET /me/journey-map` + `POST/PATCH/DELETE /me/map-pins`; (3) **Operator desk** — tenant tools operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`) (HTTP `/workspace/*`). See [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §3.1 and §4.1.

IA detail (pills, topics): [`NAVIGATION.md`](./NAVIGATION.md) · `src/list/`.

---

## 5. HTTP API canon (member vs host)

| Scope | Prefix | Header | Examples |
|-------|--------|--------|----------|
| Public read | `/activities`, `/catalog` (`sources=availability` for Looking for), `/places` | — | Browse; crew map slice = `availability-fixed-map-items.ts` |
| Member | `/me/*` | Bearer | `availability`, `status`, profile |
| Operator desk (tenant HTTP) | `/workspace/*` | Bearer + `x-tenant-id` | `activities`, **`/workspace/commitments`** (commitment ledger); operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`) |
| Person public | `/users/:id` | optional | Public profile |

**Kebab-case plurals** on URLs: `availability` (crew registry), not `intents` or `demand`.

**Client modules:** `src/api/domains/*.ts` — canonical method names (`getOperatorPublicProfile`, `getMemberStatus`, `getPublicPlaces`). No retired alias layer on `api` (see `apiClientSurfaceGuard.test.ts`).

### 5.1 API vs UI (read-models)

| Layer | Names | Wire payload |
|-------|--------|----------------|
| **HTTP `/me/*`** | Entity or **capability** (`coordination-attention`, `profile-stats`, `status`) | Facts: ids, counts, enums — **not** tab copy (`My Plans`, strip lead lines) |
| **shared-types** | `MemberCoordinationAttention*`, `MemberProfileStatsDTO` | No English `label` or consumer `path` on list rows |
| **SPA** | `CoordinationAttentionStrip`, `coordinationAttentionPresentation.ts`, `productNorthStar.ts` | Labels + `surfacePaths` (`publisherWorkspaceOverviewPath`, `planHostedTabPath`) |

**Aggregates:** One bounded read-model per hot screen is allowed (e.g. `GET /me/coordination-attention` on My Plans `/plan`). Kinds must map to existing entities (`activity_requests`, `friend_requests`, `activity_invites`, `notifications`). Consumer tab **Hosted** (`tab=hosted`) is SPA-only — tenant session publishing / operator commitments, not a wire type. Enforced: `api-surface-route-naming.test.ts`, `coordination-attention-contract.test.ts`, `commitmentArchitectureNamingGuard` ARCH-08.

---

## 6. Type & file naming (new code)

| Prefer | Deprecated alias | Notes |
|--------|------------------|-------|
| `Place`, `getPublicPlaces` | Location (in UI) | `LocationDTO` = wire DTO |
| `getOperatorPublicProfile`, `ShopOrganisation*`, `src/operator/apply/` (Pro storefront onboarding) | Merchant* (client), HostOrganization* | **Not** activity CRUD/roster — see `MEMBER_MODEL` § wire fossils |
| `listHostActivities`, `createHostActivity`, `publishHostActivity`, `ActivityParticipantsPanel`, `ActivityManageSheet` | `*OrganisationActivity*`, `OrganisationActivityCheckInPanel`, `listOrganisationActivities` | Guards: `apiClientSurfaceGuard`, `organisationNamingGuard` |
| `publisherWorkspaceNavLinksForKind`, `src/publisher-workspace/desk/*` | `HOST_CONSOLE_LINKS` (alias), `pages/OrganisationActivities` | Operator desk operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*` |
| `getMemberStatus` | `getMemberHostStatus`, `getMyOrganisationStatus` | Tier + nested `publish` |
| `PersonPublicProfile` | `UserPublicProfile` | Public card |
| `buildSessionPublishPayload`, `buildHostedActivityMenuItems` | `buildOrganisationActivity*` | Single publish contract (`sessionPublishPayload.ts`) |
| `registerHostActivityRequestRoutes` | `*JoinRequest*` (host) | Activity join queue only |
| `registerHostActivityRoutes` | `registerHostTenantActivityRoutes` | Host **Activity** CRUD/publish/history (`/host/activities/*`) |
| `registerHostActivityParticipantRoutes` | — | Roster, check-in, revoke, host rating on same paths |
| `ActivityParticipationStatus` | `ActivityCheckInPanel` (member shim) | Joiner read-only attendance — not host roster |

**Activity join:** qualify as an **activity join request** ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Naming vocabulary). Demand signal pins are not joinable.

**Explore map pins:** `MapPinKind` / `DiscoveryCardKind` (`components/ui/mapPinTypes.ts`, `discovery/discoveryCardModel.ts`) — keep in sync; prefer shared-types for new pin metadata.

**Discovery UI methodology:** [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) **§6.1** (L0 wire → L1 card VM → L2 map peek → L3 detail). **Mount routing** is `ExploreMapStage`: activity, geography (place and facility), or catalog (shop and area).| **Host** | **Demand signal** pins (`source: availability`) use `AvailabilityPeekActions`; hosted outings use `ActivityMapPeekHost` → `ActivityPeekCard`.

**Discovery UI file names (entity-first — Oct 2026):**

| Prefer (new) | Legacy alias | Notes |
|--------------|--------------|-------|
| `MapPeekShell`, `MapPeekOverlay` | `ExploreMapPeekCard`, `ExploreMapPeekPosition` | Pin **summary** chrome — not “explore” architecture |
| `ActivityPeekCard`, `ActivityMapPeekHost`, `ActivityPeekStandardFooter`, `ActivityPeekStrips` | `ExploreItemSheet`, `ExploreActivityMapPeekActions`, `ExploreActivityPeekStrips` | Hosted activity pins; footer matches the activity page |
| `PlacePeekCard`, `PlacePeekBody`, `PlacePeekActions`, `FacilityPeekActions` | `ExplorePlacePeek*` | Place pins plan a trip; facility pins open directions and the facility page |
| `CatalogPeekCard`, `CatalogMapPeekHost`, `OperatorMapPinPeekActions` | — | Operator storefront pins + member-submitted shop places on map |
| `PlaceMapPeekHost` | `ExplorePlaceMapPreview` | Map **mount** for Place pins — not activity organizer |
| `PeekDetailLink`, `mapPeekSlots` | `ExplorePeekDetailLink`, `ExploreItemPeekParts` | Peek → detail + source router |
| `DestinationPeekActions`, `DestinationPeekBody` | `ExploreDestinationPeekActions` | **Destination** hub **page** chrome — Destination is not a map pin |
| `PlacePeekActions`, `PlacePeekBody` | `PlacePeekActions`, `ExplorePlacePeek*` | **Place** on Places (`source: 'place'`, id `place:{id}`) |
| `ActivityPeekLinkedTransport` | `ExploreLinkedRidesharePeekIndication` | Activity peek transport strip |
| `DiscoveryCardModel`, `buildDiscoveryCardModel`, `buildDiscoveryCardViewModelCard` | `DiscoveryCardModel`, `buildDiscoveryCardModel` (re-export stub) | Read model for pins + list |

**`/discover` route** and folder `src/explore/` = **discovery map surface** (historical package path). **Do not** prefix new **entity** components with `Explore` — use activity / place / pin / map projection vocabulary. Map-only chrome (`ExploreMapStage`, filter pills) may keep surface prefix until renamed in a dedicated pass.

---

## 7. Routing hygiene rules (enforced in CI)

1. **No consumer links** to `/become-host` — use `PRO_MEMBERSHIP_PATH` (`hostMemberGuard.test.ts`).
2. **No new links** to `/activities` or bare `/trips` — use `PLAN_PATH` or `PROFILE_HISTORY_PATH` (`routingHygiene.test.ts`).
3. **No raw `/discover?…`** outside explore routing module + small allowlist (`routingHygiene.test.ts`).
4. **No `isHostRole(`** for product gates — `canPublish` / `publish.canAccessOperatorWorkspace` (`hostMemberGuard.test.ts`).
5. **No banned `api.*` retired** calls in app code (`apiClientSurfaceGuard.test.ts`).

---

## 8. Hygiene pass checklist (humans / agents)

When renaming or adding routes:

1. Add or use a builder in `routingCatalog` / `entity-path` / `explore/routing.ts`.
2. Update [`NAVIGATION.md`](./NAVIGATION.md) legacy table if adding a redirect.
3. Grep: `become-host`, `/activities`, `isHostRole`, `getMyOrganisationStatus`, `participant-intents/.*/fulfill` (removed — use `link-activity`).
4. Run `npm run verify:domain`.

---

## 9. Known intentional duplicates (do not “fix” without migration)

| Duplicate | Why |
|-----------|-----|
| `LocationDTO` vs Place | Mongo `locations` + historical API |
| `tenant` vs Organisation | `x-tenant-id` header (`tenantId` in storage) |
| `UserRole` vs `HostStatusDTO` | Auth shell vs product capabilities |
| Retired SPA bookmark redirects | Removed GW-7 — no rewrite tables, no nginx 301s; unknown URLs 404 |
| `ProProfileApplicationFlow` | Pro guide/agency/shop application wizard (not community Host / publish) |

---

## 10. Call-site contracts (routing & API client)

**Do not add new `*Routing.ts` files** without updating this section and `systemCoherenceGuard.test.ts`.

| Need | Import |
|------|--------|
| Path constants, entity URLs | `src/config/routingCatalog.ts` (`messagesToUserPath`, `messagesGroupPath`, `participationDetailPath`) |
| Explore query (`create=`, panels) | `explorePath()` — `src/explore/routing.ts` |
| Notification deep link | `inferNotificationPath()` — `src/utils/notificationRouting.ts` only |
| Post-auth | `authRouting.ts` |

| Context | FE module | Canonical calls |
|---------|-----------|-----------------|
| Host tier / publish gate | `memberApi` | `getMemberStatus()` |
| Map / Find | `exploreApi`, `availabilityApi` | explore map; `/me/availability` |
| friends / groups / follow | `friendsApi`, `groupsApi` | `/me/friends`, `/me/groups`, `/me/following` |
| Wishlist / entity follow / reviews | `wishlistApi`, `entityFollowApi`, `reviewsApi` | `/me/wishlist`, `/me/entity-follows`, `/reviews` |
| Operator desk (tenant) | `operatorPublicApi`, `operatorWorkspaceApi` | public profile, team, join queue, shop storefront |
| Badges | `badgesApi` | `getMemberBadges()` |

**API client:** `api` merges `src/api/domains/*` only (legacy alias layer removed Oct 2026). **Base URL:** `VITE_API_BASE_URL` → `/api` (unversioned). **Notification deep links:** `apps/api/src/lib/member-routes.ts` ↔ `src/config/surfacePaths.ts` (`member-routes-alignment.test.ts`). **Resolvers** (`resolve*`) belong in `apps/api/src/services/*` only.

---

## 11. Notification meta (`NotificationMeta`)

Shared shape: `packages/shared-types` → `NotificationMeta`.

| Field | Use |
|-------|-----|
| `kind` | Required — stable string (existing kinds: `join_request_*`, `connection_friend_*`, `badge`, `goal_*`, …; prefer `domain.action` for **new** kinds) |
| `actorUserId` | Who acted — profile link + actor label (always a **user** id) |
| `activityId`, `groupId`, `requestId`, `intentId` | Entity pointers |
| `path` | Optional; prefer catalog constants; FE rewrites legacy wallet paths |

**Do not add:** `actorUserId`. Friend request DTO may still use `fromUserId` / `toUserId`; notifications use `actorUserId` for routing. Chat DMs: `kind: 'message'` + `actorUserId` (legacy `senderId` still read by FE).

---

## 12. Frontend module vocabulary (product ↔ `src/`)

Use this when naming files, hooks, and utils — **one product word per concept**. Detail: [`CREATE_FLOW.md`](./CREATE_FLOW.md), [`DOMAIN.md`](./DOMAIN.md) § entities.

| Product (UI copy) | API / wire | Preferred FE symbol / folder | Do not use for new code |
|-------------------|------------|------------------------------|-------------------------|
|| **Host** | **Demand signal** (FAB) | `PUT /me/availability` (`member_availability`); time+place window = thin Activity | `PersonSignalOpenSheet.tsx` (`?signal=free`); slot types in `availabilitySlotDraftEngine.ts` | Wishlist, join on an availability pin |
| **Availability pin** (public map) | `member_availability` fixed slot | Map id **`availability:{userId}:{slotId}`**; wire **`source: availability`**; peek **`AvailabilityPeekActions`** (profile + message; optional **Offer rideshare** when `canOfferTransport`). Assembler: `catalog-assembler.ts` + `buildAvailabilityFixedMapItems`. | Join on peek |
| **Follow** (venue / host brand / shop alerts) | `entity_follows` | `EntityFollowDTO`, `GET/POST /me/entity-follows` | Wishlist UI, “favorites” |
| **Follow** (people) | `user_follows` | `MemberFollowControls`, `/me/following/:userId` | friends are **friends**; accepting a friend **auto-follows** both ways |
| **Wishlist** (private saves) | `user_wishlist` | `WishlistItemDTO`, `GET/POST /me/wishlist` | “Favorite”, demand bookmarks, saving people/shops to wishlist |
| **Goal** (time + count) | `user_goals` | `MemberGoalDTO`, `GET/POST /me/goals` | Wishlist rows, visited map pins as goal progress |
| **Host** (FAB) | `activities` publish | `createWizard/`, `createWizardDraft`, `createKindFlows/*`, `createWizardPublish`, `sessionPublish`, `workspaceSessionPublish` | `organizeFlow.ts`, `createOrganize/`, `CreateActivityFlow` shims |
| **Plan** (tab) | joined/hosted/self plans | `src/plan/PlanPage.tsx`, `src/plan/planRouting.ts`, `components/plan/*`; history chrome: `components/profile-history/*`, `components/journey/*` (journey map only on profile) | `/activities` hub naming, trips-era tabs on `/plan` |
| **Member discovery roster** | map + directory compose | `availabilityOnMap[]` (`availabilityTitle`, `exploreItemId`) on `GET /matching` | Wishlist as a public roster |
| **Journey map** (`/profile/history/map`) | `GET /me/journey-map`, `POST/PATCH/DELETE /me/map-pins`, `JourneyMapEntryDTO` | `memberJourneyMapApi`, `src/member-plan/journeyMap*` | `GET /me/trips/map`, `outdoorMap*` |
| **Explore map** | `GET /catalog` (guest catalog) + `GET /me/catalog/overlay` (signed-in peek) | `src/explore/*`, `exploreMapPinModel`, `applyExploreMapOverlay` | `journeyMap*` (wrong surface); mixing viewer engagement into the public map cache |
| **Destination** (curated **name**, not a pin) | `GET /destinations`, `GET /destinations/:slug` | `destinations-store`, `createPublishDestination.ts`, `/destination/:slug`, explore `?destination=` | `source: area` map pin; `placeHubLabel` confused with destination name; assigning destination from meeting-pin polygons |
| **Place (site)** | `locations` | `place*`, Discover **Places** panel | `location` in new routes; **venue** only as event PlaceKind `/venue/:id` |
| **Friends** | friends API | `FRIENDS_PATH`, `friend*` stores only on API | `actorUserId`, “friend entity” |
| **Operator desk** | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*` | `src/publisher-workspace/desk/*`, `useMemberStatus`, `usePublisherDeskHubData`, `tenantActivityClientApi` | `tenant` in consumer UI strings (wire: `x-tenant-id`) |

**Three maps (do not conflate):** (1) **Explore** — public discovery (`source`: activity · place · facility · shop); (2) **Journey map** — `/profile/history/map` + `GET /me/journey-map`; (3) **Place catalog** — Place / Facility / shop layers on Explore. **Destination** is a name (`?destination=` / `/destination/:slug`), not a map.

**`src/utils/` policy:** cross-surface helpers only (`authRedirect`, `notificationRouting`, `authReturnContext`, `routingCatalog` consumers). Domain logic belongs in `src/explore/`, `src/member-plan/`, `src/member/` (`publisherWorkspaceEntry.ts`), `src/content/workspaceVocabulary.ts`, `src/components/<domain>/` — not new `utils/<domain>*.ts`.

### 12.1 Geography — Destination hub, Place (site) catalog, Activity (authoritative)

**Program MIG-DESTINATION-GEO-2026** ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.5): **Geo** (`geoRef`, auto) → **Destination** (curated `destinationId`, `GET /api/destinations`) → **Place (site)** / **Facility** (`parentPlaceId` on facility) → **Activity** via `locationId`. Wire **`destinationId`** / **`resolveDestinationId`**; hub URL **`/destination/:slug` only** — retired `/area/*` paths are not rewritten.

**Two ladders:** (1) **Geo** — country / state / **area (city)** / optional L4 locality (`geoRef`, auto from coordinates; storage `kind: venue`). (2) **Product catalog** — **Destination** (admin-curated hub name — **not a map pin**) → **Place (site)** (trail, camp, spot, shop, event venue) / **Facility** (map pins with coords) → **Activity** (geography only through `locationId` → place). Spatial discovery uses both: filters by `destinationId`; breadcrumbs and search use Geo names. Product **venue** = event PlaceKind only.

#### 12.1.0 Geography graph (reference model)

Treat geography as a **graph**, not one flat “area” field:

| Graph | Node kinds | Edges / denormalized fields | Consumer surfaces |
|-------|------------|----------------------------|-------------------|
| **Geo tree** | `geo_nodes`: country → state → **area (city)** → L4 locality (`kind: venue` storage) | `parentId` / `ancestors`; pins carry slice as **`geoRef`** (`chain`, `names`, `areaId` = geo node id) | `/geo`, `/geo/n/:id`, search tokens, list `?geo=` drill |
| **Catalog graph** | **Destination** (hub), **Place**, **Facility**, **Activity** | `destinationId` (hub → site); `parentPlaceId` (facility → place); `locationId` / `placeId` alias (activity → place); optional `parentPlaceId` (place hub sub-site) | Map pins, `/destination/:slug`, `?destination=`, host/Add wizards |
| **Bridge** | Geo L3/L4 nodes may set **`catalogDestinationId`** | Links a geo rollup node to a curated **`destinations`** row when names align (e.g. JBR) | Geo hub “guide” → `/destination/:slug` |

```mermaid
flowchart TB
  subgraph geoTree [Geo tree]
    C[country]
    S[state]
    A[area city]
    V[locality L4]
    C --> S --> A --> V
  end

  subgraph catalog [Catalog graph]
    D[Destination hub]
    P[Place site]
    F[Facility]
    ACT[Activity]
    D -->|destinationId| P
    D -->|destinationId| F
    P -->|parentPlaceId| F
    ACT -->|locationId| P
  end

  P -.->|geoRef from coords| geoTree
  F -.->|geoRef from coords| geoTree
  V -.->|catalogDestinationId optional| D
```

**One Destination, many children (catalog `destinationId`):**

| Child on the hub | `PlaceKind` / wire | Explore **Spots** map pins today | Destination lens rollup / hub |
|------------------|-------------------|----------------------------------|-------------------------|
| Trails | `hiking` (`activityType: hiking`) | Yes (`source: place`, hiking) | `trailSpots` |
| Camps / camp spots | `camping` | Yes | `campSpots` |
| Outdoor spots (“Others” Add) | `outdoor_other` (`event` + `outdoor-other` tag) | Yes (`placeKind: outdoor_other`) | Grouped on `/destination/:slug` preview |
| Shops (member Add) | `shop` + `community-shop` tag | Yes — **Shops** lens, `catalogProfileExposure: peek` (map peek only) | Destination hub + rollups |
| Shop operators (Pro tenant) | `shop:` map pins + tenant slug | Yes — **Shops** lens → `/publisher/:publisherId` | `GET /publishers/:publisherId` + merchant contact flags |
| Individual Pro / tour agencies | `tenants` + `/member/:userId` · `/publisher/:publisherId` | **No map pin** — discover via **hosted activities** + person or brand operator URL (`catalogProfileExposure: full`) | Destination hub `#operators` rail = Pro hosts with outings in this destination (not tenant lat/lng) |
| Facilities (toilet, parking, gas, water, viewpoint, picnic, …) | `facilities` collection · `facilityKind` | Yes (`source: facility`, `id: facility:{id}`, coords for navigation) | `facilities` in `destinationLensStats`; list on destination hub `#places`. Peek still shares Place chrome until a facility peek ships. |
| Hosted outings · demand signals (fixed) | **Activity** · **`member_availability`** | **Activities** lens · **`source: availability`** pins | Destination hub + Activities list |

**Assignment rules (write path — do not invert):**

| Entity | Who sets `destinationId` | Rule |
|--------|------------------------|------|
| **Destination** | Staff `/platform-ops/destinations` · `admin.*` hub UI | Curated **name** + optional center/bounds as camera hint for the hub page — **no explore map pin**. Geography labels (country, state, region) come from the map, not from Destination. |
| **Place** | Staff `admin.*` `/places` · HTTP `/platform-ops/places` or member **Add** (`curatedDestination` then pin) | **`locations.destinationId` required** on submit (`POST /me/places`) |
| **Hosted activity** | Host publish | **No `activity.destinationId` on write.** `activity.locationId` → catalog **place** with **`place.destinationId`**. `validateCreateWizardPlaceDestination` / publish gate. Meeting / going-from pin does **not** define destination. |
| **Fixed demand signal (map slot)** | Demand signal FAB | **`member_availability`** slot with time/place; optional hub **`destinationId`** on slot (compose wire **`hubPlaceId`**) — not an activity row. |
| **Demand signal** | Plan / profile | Member picks hub place **`destinationId`** (optional region fallback) — not an activity. |

**Explore map lenses (orthogonal to tagging):**

| Lens (`pinKind`) | What you see | Not this |
|------------------|--------------|----------|
| **activities** | One pin per hosted outing; demand signals use `source: availability` | Destination hub labels (on cards, not pins) |
| **places** (“Spots”) | Catalog trail/camp Place pins with coords | Destination is a filter (`?destination=`), not a pin. Facility pins are also on the map (`source: facility`); lens grouping vs Spots is still open. |
| **shops** | Shop layer as a Places filter (`filter=shops`) | Not a Discover panel |

**Discovery filters:** `?destination={slug}` keeps rows whose projected **`destinationSlug`** / **`destinationId`** match. Destination is a name on those rows — not a pin.

#### 12.1.1 Explore UI — Place · Facility · Destination (Destination is a name, not a pin)

| Concept | Product meaning | Wire / storage | Map peek UI |
|---------|-----------------|----------------|-------------|
| **Place** | Catalog trail, camp, outdoor spot | `GET /places/:id`; map `source: place`, `id: place:{id}` (`explorePlaceMapItemId`) | **`PlacePeekCard`** + `PlacePeekBody` |
| **Facility** | Registered amenity with coords (toilet, parking, gas, …) so people can navigate on the map | `GET /facilities/:id`; map `source: facility`, `id: facility:{id}` | Shares Place peek chrome until a dedicated facility peek ships |
| **Destination** | Admin-curated name grouping Places/Facilities; hub page `/destination/:slug` | `destinations` store; **`destinationId` / `destinationSlug` on pin rows** — **no** `source: area` pin | Hub page + “Destination · {name}” on Place peek. Peek modules under `peek/destination/` are for the hub page, not explore pins. |
| **`place.destinationId`** | Links a **Place** to its **Destination** hub | `locations.destinationId` → `destinationSlug` / `destinationName` on Place rows | **Destination · {name}** on **Place** peek |

**Naming rules (FE):** One shared **`MapPeekShell`**; entity parts **`{Entity}Peek*`** under `peek/{activity|place|facility|destination|shop}/`. Do **not** add `Explore*Peek*` modules. Do **not** emit `source: 'area'` on `GET /catalog`. Helpers: `isPlaceMapSource`, `isFacilityMapSource`, `isGeographyMapSource`.

**Pro publishing profiles (one user, optional tenant per subtype)** — each has a **public profile URL** (member card or brand page); map and People discovery differ by subtype:

| Subtype | Profile URL | Map pin? | How members find them |
|---------|-------------|----------|------------------------|
| **Professional** (`pro_guide`) | `/member/:userId` | **No** | **People** browse (member directory) **or** host row on activity peek/detail |
| **Shop** (`shop` tenant) | `/publisher/:publisherId` | **Yes** (Shops lens) | Map pin (`source: shop`) + tenant storefront |
| **Tour agency** (`agency`) | `/publisher/:publisherId` | **No** | **Host / operator row** on activity peek and `/activity/:id` only (brand name → agency profile) |
| **friend / community host** | `/member/:userId` | Via activities only | People + activity host row |

Wire: `publishingProfileKind` on `ActivityDTO`; paths via `resolveActivityPublisherProfilePath` (`packages/shared-types/src/activity-publisher-display.ts`). **Explore copy:** headlines always use `resolveActivityHeadlinePersonName` (human); peek/list publisher row uses `resolveActivityPublisherRowPrimaryName` (person vs operator brand); section noun `exploreActivityPublisherSectionNoun` — all in `packages/shared-types/src/activity-actor-display.ts`. **`ActivityDTO.hostName`** is the on-ground **person** (session assignee / `hostId`), not tenant brand; **publisher audit** is `createdById` (desk actor) — not a second session `lead`. **Neutral delegation:** wire roles + matrix in `session-collaborator-permissions.ts` (`lead` | `co_host` | `credited_lead` | `group_moderator`). **Org IAM** (`tenant_owner` | `tenant_admin` | `tenant_guide`) is desk team — not session delegates. **Deploy-vertical nouns** (guide vs coach vs expert) only in `src/content/sessionDelegateVocabulary.ts` keyed by `DeployVerticalId`; `creditedLeads[]` on `ActivityDTO` is an outdoors-legacy projection name for the same neutral rows. **Do not** emit `source: agency` explore map rows. List/peek/detail read denormalized **`tenantLogoUrl`** plus **`creditedLeads[]` / `creditedLeadCount`** (active `credited_lead` / `co_host` on the wire — `session-collaborator.ts`; storage `session_delegates` + embed `sessionCollaborators`). One session **`lead`** row = **`hostId` only**. Agency/shop desks auto-activate delegates; community/pro-guide assignees accept via `session_collaborator_invite` (not engage membership invite). Public payloads omit pending rows. Peek shows a **count** when more than one credited lead; detail lists leads with `/member/:id` links.

**Code anchors:** `packages/shared-types/src/place-kind.ts` · `apps/api/src/lib/explore-map-destination-lens.ts` · `apps/api/src/lib/explore-map.ts` (`attachExploreItemPlaceHub`) · `src/explore/createPublishDestination.ts` · `GET /destinations/:slug` preview · [`DOMAIN.md`](./DOMAIN.md) § Geography.

**Known read-path gap (do not confuse with write contract):** legacy or tenant-only shop pins may lack `destinationId` on the explore payload until linked/backfilled; **new** catalog places and gated publishes must have **`place.destinationId`**.

#### 12.1.2 Geo tree drill (geo hub — alongside curated Destination)

| Layer | Storage | Consumer URL | Role |
|-------|---------|--------------|------|
| Country → state → area (city) → optional L4 locality (`geo_nodes` `kind: venue`) | `geoRef` on map pins | **`/geo/n/:id`** (`GeoHubView`) | Geo rollup for search/drill — **not** Destination, **not** event PlaceKind |
| Curated **Destination** | `destinations` | **`/destination/:slug`** | Editorial hub. Trails, camps, spots, shops, facilities are children via **`destinationId`** |
| Catalog **place (site)** | `locations` | **`/place/:id`** | Shareable site; optional `parentPlaceId` for sub-sites only |
| Event venue (PlaceKind `event`) | `locations` (`event`) | **`/venue/:id`** | One place site kind — not geo L4, not Destination |

**L2 list/peek location tail:** `resolveDiscoveryBrowseGeoHubPath` — tap **Destination** `/destination/:slug` when `destinationSlug` is set; else Geo **city** `/geo/n/:areaId`. Geo L4 locality is not a hub. List scoped via `?destination=`. Full breadcrumbs stay on hub + detail pages, not on thumbnails.

**Canonical destination browse:** `/destination/:slug`. Geo drill remains `/geo/n/:id`. Deep links: `/activity/:id`, `/place/:id`, `/facility/:id`, `/venue/:id` (event sites).

---

## 13. Structural module naming (bounded context — not synonym swaps)

**Problem:** Early code prefixed symbols with **product surfaces** (`Host`, `Explore`, `Plan`, `Browse`, `Trip`) or **renamed synonyms** (`Host` → `Organizer` → `Operator`) in component filenames. That duplicates context already carried by **routes**, **headers**, or **props**, and breaks reuse (e.g. a “message” control used on activity detail, shop profile, and member cards).

**Rule:** Name **modules** by **bounded context** ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §3). Name **props** with neutral ids (`memberUserId`, `activityId`). Put **role words** in **copy** (`messageLabel`, `workspaceVocabulary`), not in shared component filenames.

**Mental model (canonical):** One **Activity** entity; **member capabilities** (`canPublish`, profile complete, tenants they may represent); **per-activity viewer access** (join, manage roster, crew surfaces). Do **not** invent a second product noun (**operator**, **host**) in TypeScript for things that are already scoped by **`tenantId`**, **`x-tenant-id`**, or **activity id**.

| Layer | Question | Name in code (target) |
|-------|----------|------------------------|
| Entity | What is this outing? | **Activity** — DTOs, `src/activity/*`, `components/activity/*` |
| Member-wide gates | May this user publish / open the operator desk? | **`useMemberStatus`** · **`GET /me/status`** (`publish` nested) — not `/me/publish-*` or “operator status” in UI |
| Tenant-scoped HTTP | List/publish/manage for **this tenant** | **`GET /workspace/activities`** (mount prefix only until SN-4); client **`listActivities(tenantId)`**, **`getActivityJoinRequests(tenantId)`** — not `*OperatorActivity*` / `*HostActivity*` on every symbol |
| This activity, this viewer | May they see friends / approve joiners? | **`viewerAccess`**, entitlements on activity detail wire |

**Freeze (Oct 2026):** Do **not** add new `Operator*` identifiers (hooks, client functions, component names) except **route/page shells** already named (`src/publisher-workspace/desk/*`, lazy `Operator*` pages). Migrate **toward** activity + publishing-access vocabulary per [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8 **SN-3**.

### 13.1 Anti-patterns (do not repeat)

| Mistake | Example | Do instead |
|---------|---------|------------|
| **Synonym rename** | `HostMessageButton` → `OrganizerMessageButton` | `MessageMemberButton` in `src/components/chat/` |
| **Surface prefix on shared UI** | `ExploreFooButton` used outside explore | `FooButton` in the owning context, or `explore/*` only |
| **Role in filename when route/header already scopes** | `cancelHostActivityById`, `listOperatorActivities` | `cancelActivity(tenantId, id)` in **tenant activity client**; scope = `tenantId` + `/workspace/*` |
| **Fake persona in API names** | `useOperatorStatus`, `/me/operator-status` as canonical | **`useMemberStatus`** + **`GET /me/status`**; publish under **`status.publish`** |
| **Marketing word as global prefix** | `Plan*` hooks in `src/utils` | `src/member-plan/*`, `src/components/plan/*` |
| **Second inbox route** | `/host/messages` | `/messages` only (`COMMUNICATION.md`) |

### 13.2 When a prefix is still correct

| Prefix / name | OK because |
|---------------|------------|
| **`/workspace/*` HTTP mount** (canonical) | Stable tenant publishing routes; **not** a license to prefix every TS symbol with `Operator` ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8 SN-4 drops `/host` mount). |
| **`src/publisher-workspace/desk/*`** | Console **surface** route folder; pages inside still operate on **activities**. Object names (`Overview.tsx`), not `OperatorOverview.tsx`. |
| **`src/pages/platform-ops/*`** | Ops **surface** route folder (mounted on **`admin.*`** host). Object names (`Organisations.tsx`, `Members.tsx`); do **not** prefix every file `Admin*`. |
| **Legacy shims** | `useOperatorStatus`, `usePublishingAccess`, `/me/host-status`, `/me/operator-status`, flat-only `HostStatusDTO` — **deprecated**; no new call sites. |
| Remaining `Explore*` map chrome under `src/explore/ui` | Shell files until a dedicated pass. **Do not add** new `Explore*` files — folder is the namespace. Entity lists/follows/people live in `participation-matching` / `discovery`. |
| `Plan*` under `src/components/plan`, `src/member-plan` | Member schedule surface (`/plan`) — **consumer** commitments UI only. |
| `OperatorOverview*` under `src/overview (operator host)Hub` | Operator desk home schedule — not `PlanHosted*` query helpers. |
| `List*` under `src/list/**` | Full-screen list explorer (`/discover/sessions`, segment paths). |
| Wire `hostUserId`, `HostStatusDTO` | Storage/API until dual-read migration ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8 P4–P5). |

### 13.2.1 Target tenant activity client (SN-3)

One facade (e.g. `src/hooks/tenantActivityClientApi.ts` — name TBD at implementation) exported from a single module; **ban** new imports of `hostActivityClientApi`. Preferred symbols:

| Concern | Target (tenant-scoped) | Wire (unchanged) |
|---------|------------------------|------------------|
| List tenant outings | `listActivities(tenantId)` | `GET /workspace/activities` |
| Host commitments | `getOperatorCommitments(tenantId, { activityId?, state? })` | `GET /workspace/commitments` |
| Decide commitment | `decideOperatorCommitment(tenantId, id, { wireSource, state, hostNote? })` | `PATCH /workspace/commitments/:id` |
| Roster | `getActivityParticipants(tenantId, activityId)` | `GET /workspace/activities/:id/participants` |
| Lifecycle | `publishActivity`, `cancelActivity`, `updateActivity`, `duplicateActivity` | `/workspace/activities/:id` … |

**Member capabilities** (not activity-scoped): **`useMemberStatus`** → `GET /me/status` with **`profileComplete`** + **`publish`** (`canPublish`, `canAccessOperatorWorkspace`, `ownedProfiles`, …) — no duplicate flat publish fields on the wire.

### 13.3 Communication slice (canonical)

| Need | Symbol | Notes |
|------|--------|--------|
| Open DM with a member | `MessageMemberButton` | `memberUserId`, optional `activityId`, `messageLabel` for a11y |
| Deprecated | `HostMessageButton`, `OrganizerMessageButton` | Shims only — `moduleNamingGuard.test.ts` |
| Inbox route | `MESSAGES_PATH`, `messagesToUserPath` | One inbox; no host shell variant |

### 13.4 Phased program (implementation)

Tracked in [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8 **P5** and [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) **C21** / **S11**. Order: **policy + guards** → **folder moves with shims** → **client API normalize** → **wire dual-read** → **drop legacy mounts**.

**Guards:** `src/config/moduleNamingGuard.test.ts`, `hostMemberGuard`, `publishingConsoleHookGuard`, `planHubInboundGuard`, `workspaceProductLanguageGuard`.

### 13.5 Naming backlog (NC-*)

| ID | Target |
|----|--------|
| NC-B | Normalize notification `meta` — **mostly done**; paths via `apps/api/src/lib/member-routes.ts` |
| NC-C | Surface paths via `routingCatalog` — **in progress** |
| NC-D | Remove `legacyApi` spread — **done** |
| NC-E | Optional dot-style notification `kind` migration |
| NC-F | `outdoorMap*` → `journeyMap*` **done**; explore helpers under `src/explore/` **done**; shrink `src/utils/` domain files (§12) |
| NC-G | Demand vs wishlist — **done** |
| NC-H | **Structural naming P5** — activity-centric client + **`useMemberStatus`**; `/workspace` HTTP; optional `Organisation*` file renames (storage `tenantId` unchanged) |

**Verify:** `npm run verify:system` · `moduleNamingGuard.test.ts` · `apps/api/tests/naming-coherence.test.ts`

---

## 14. External map navigation (pinned coordinates)

Any **place, venue, activity meeting point, shop, parking pin**, or other consumer surface with `latitude` / `longitude` (or map preview) must use one pipeline:

| Intent | UI | Module |
|--------|-----|--------|
| **Navigate** (Google / Waze / Apple, remembered preference) | `DirectionsControl` or `PlaceDirectionLinks` | `src/components/ui/DirectionsControl.tsx` · `src/utils/mapLinks.ts` · `src/utils/preferredNavigationApp.ts` |
| **View pin** (read-only, Google search) | `ViewOnMapLink` | `src/components/ui/ViewOnMapLink.tsx` → `buildGoogleMapsSearchUrl` |
| **In-app map tile** (Leaflet preview, no drive links on canvas) | `MeetingPointMap`, `MapPlacePicker`, explore map | No raw `google.com/maps` / `waze.com` literals in feature code |

**Explore peek:** use `discoveryCardShowPeekBodyDirections` so footer + inline directions are not duplicated (`src/discovery/discoveryCardModel.ts`).

**Guard:** `src/config/mapNavigationGuard.test.ts` (included in `npm run verify:domain`).

---

## 15. Viewer access & detail exposure (authorization model)

**Purpose:** One **standardized access-control system** for “who may see full entity detail vs map peek vs sign-in prompt.” Separate from **member capabilities** (`canPublish`, operator desk) and from **join CTAs** (`participationMode`, `joinRequestUi`).

**Related:** [`CREATE_FLOW.md`](./CREATE_FLOW.md) (discovery + participation fields) · [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) (capabilities ≠ viewer access) · [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §7 **C16** · [`API_ROUTING.md`](./API_ROUTING.md) (activity detail route)

**Cursor (agents):** `.cursor/rules/viewer-access.mdc`

---

### 15.1 Access layers (do not conflate)

| Layer | Question | Canonical source | Never use for |
|-------|----------|------------------|---------------|
| **0. Identity** | Is there a signed-in member? | `req.auth` / `viewerUserId` | Host tier, Pro, roster |
| **1. Platform role** | Admin / merchant / tenant job on JWT? | `UserRole`, `PLATFORM_ADMIN` bypass | Consumer Host / publish gates |
| **2. Member capability** | May this account **act** (Host / publish, operator desk, paid publish)? | `MemberStatusDTO` / `publish`, **`member-status.ts` only** | Reading someone else's activity |
| **3. Entity discovery** | Is this row on the explore map vs link-only? | `ActivityJoinMode` | RSVP vs approval |
| **4. Participation** | How do you join the roster? | `ParticipationMode`, demand requests | Detail payload depth |
| **5. Social viewer access** | Relationship to **this** entity (host, participant, …)? | `*-viewer-access.ts` resolvers | `canPublish`, Pro SKU |
| **6. Detail exposure** | What payload depth for this surface? | `DetailExposure`, `viewerAccess` on API | Ad-hoc FE `if (!user)` |
| **7. Entitlements (future)** | Paid / Pro / premium unlock on top? | **TBD** `entitlements` service | Replacing roster rules |

**Today:** `computeActivityDetailExposure` implements **layer 6 for activities** from **layers 3 + 5** only. That is the correct *slice* for map peek / join-to-see-detail — not the whole access system.

**UI copy:** `joinMode: open` means **listed on map**, not “open to view full detail.” Product labels: *Listed on map* / *Link-only plan* in organize audience step ([`CREATE_FLOW.md`](./CREATE_FLOW.md) § audience / join mode).

---

### 15.2 Canonical resolvers (server — single write path)

| Entity | Resolver | Tests | HTTP surfaces |
|--------|----------|-------|----------------|
| **Activity** | `apps/api/src/services/activity-viewer-access.ts` → `buildActivityViewerAccess` (`resolveActivityViewerAccess` alias) | `apps/api/tests/activity-viewer-access.test.ts` | `GET /activities/:id`, future redaction on `GET /catalog` items |
| **Member profile** | `resolveProfileViewerAccess` + `computeProfileDetailExposure` (`profile-viewer-access.ts`) | `profile-viewer-access.test.ts`, shared-types | `GET /member/:userId/profile` → `{ data, viewerAccess }`; guests `sign_in` only |
| **Place (catalog)** | Public read today — no roster | — | `GET /places/:id` |
| **Shop / operator** | **TBD** — policy in §15.4 row “shop profile” | — | Shop public pages |
| **Demand signal** | `member-availability-store`, explore availability pins | `memberAvailabilityLineageGuard`, map assembler hosted-or-unset only | `PUT /me/availability`; map `source: availability` — peek via `AvailabilityPeekActions` |

**Rule:** Routes call the resolver; they do **not** embed parallel `if (!user)` trees. Frontend **must not** invent roster/detail policy (see §15.6 interim drift).

**Access context (input to activity resolver — Phase 2):**

```ts
type ActivityAccessSurface =
  | 'explore_map'      // peek card projection
  | 'activity_route'   // /activity/:id (share link, notification)
  | 'operator_workspace'
  | 'notification_link';
```

Same activity may resolve differently by `surface` (e.g. link-only private plan vs cold map open).

---

### 15.3 Wire contract (target — implement in phases)

**Enums** (to live in `packages/shared-types` when Phase 2 ships):

| Symbol | Values | Meaning |
|--------|--------|---------|
| `DetailExposure` | `full` \| `redacted` \| `none` | Payload depth returned to client |
| `ViewerGateReason` | `sign_in` \| `join_required` \| `invite_only` \| `null` | What the UI should prompt (not authorization by itself) |
| `ActivityViewerAccessLevel` | `public`, `denied`, `host`, `participant`, `join_request`, … | Audit / analytics; already in API service |

**Activity detail response (target shape):**

```ts
{
  data: ActivityDetailDTO | ActivityRedactedDTO | ActivityPrivateStubDTO;
  viewerAccess: {
    exposure: DetailExposure;
    level: ActivityViewerAccessLevel;
    gateReason: ViewerGateReason;
    canOpenDetailPage: boolean;  // FE route + title link
    canAccessParticipantSurfaces: boolean; // meeting precision + group roster/chat (not consumer tab labels)
  };
}
```

**Legacy:** `ActivityDetailDTO.visibilityState: 'full' | 'private'` maps to exposure until clients migrate (`full` → `full`, `private` stub → `none`).

**Explore map item (target — optional field on activity/demand pins):**

```ts
viewerAccess: {
  canOpenDetailPage: boolean;
  gateReason: ViewerGateReason;
  mapPeekActions?: ActivityMapPeekAction[]; // explore map activity pins only
  mapPeekStrips?: ActivityEngagementStripsDTO; // peek Participants + Logistics zones (`pendingJoinInviteCount` for host/roster invite chip)
};
```

Computed server-side via **`resolveActivityEngagementPolicy`** → `intents` (+ `projectActivityMapPeekActions` after entitlements) on explore map; activity detail returns `policy.presentation` on `GET /activities/:id`. Client maps wire ids; do not re-derive role matrices in React (`request_join`, `pending_join`, crew/DM invite ids). **Wire vocabulary:** use **rideshare** in `ActivityMapPeekActionId` and domain fields (`link_rideshare`, `offer_rideshare`, `rideshareEnabled`, `linkedRideshareActivityId`) — not `carpool` (UI copy may still say “carpool” where product prefers plain language).

---

### 15.4 Policy matrix (product contract — lock before Phase 2 code)

**Status:** **VA-2–VA-7 shipped** for activities, demand, shops, and public venues on `GET /catalog`. Private activity `link_holder` on detail route may still differ from open-map policy — see notes column.

| Discovery (`joinMode`) | Viewer | Surface | Exposure (TARGET) | `gateReason` | Notes |
|------------------------|--------|---------|-------------------|--------------|--------|
| `open` | anonymous | map peek | listed pin; detail CTA = `guest_gate` | `sign_in` | **LIVE** — guests do not open `/activity/:id` |
| `open` | anonymous | `/activity/:id` | `none` | `sign_in` | **LIVE** — sign-in card only; no tabs / crew |
| `open` | member, not on roster | map + `/activity/:id` | `redacted` | `join_required` | **LIVE** — marketing detail; no crew surfaces |
| `open` | confirmed participant / host / staff | any | `full` | `null` | Roster on crew |
| `open` | pending / waitlisted request | detail | `redacted` | `null` | May open page; no meeting/roster/chat (`canAccessParticipantSurfaces: false`) |
| `open` | host / tenant staff | any | `full` | `null` | **LIVE** |
| `private` | anyone | map / Browse / lists | hidden | — | **LIVE** — never public-discoverable |
| `private` | anonymous | `/activity/:id` | `none` | `invite_only` | **LIVE** — lock stub, no outing title |
| `private` | signed-in, not invited | `/activity/:id` | `none` | `invite_only` | **LIVE** — host/invitee/group/roster only |
| `private` | invited friend / group member / pending request | `/activity/:id` | `redacted` | `null` | **LIVE** — may open; no crew until on roster |
| `private` | participant / host | any | `full` | `null` | **LIVE** |
| **Demand** | anonymous | map peek | `redacted` | `sign_in` | **TARGET** — align with activity peek rules |
| **Demand** | approved joiner | map / future detail | `full` | `null` | Intent request queue |
| **Place** | anyone | detail pages | `full` | `null` | Public catalog |
| **Shop** | guest | map peek + detail | `redacted` | `sign_in` | **LIVE** — shop map viewer access resolver; FE uses `viewerAccess` |
| **Shop** | signed-in member | detail | `full` | `null` | **LIVE** |

**Participation axis (unchanged):** `participationMode` only affects **how** you join (`I'm going` vs `Request to join`) and `joinRequestUi` — not map discovery. Demand never has `participationMode` ([`CREATE_FLOW.md`](./CREATE_FLOW.md)).

**Engagement CTAs (peek footer + detail footers + strips):** Same viewer state → same affordances on map peek and `/activity/:id`. Full state matrix (guest, Pro, joined, host): `activity-detail-cta-matrix.test.ts` · `mapDetailEngagementParity.test.ts` · §15 below.

**Consumer detail tabs (UI only):** **Plan · Place · friends · Transport** — not wire field names. Tab content maps to existing DTO slices (`description` / `meetingPoint` / `participants` / `rideshare*`). **`canAccessParticipantSurfaces`** gates Place body + friends roster/chat surfaces; Transport **reach-by** remains visible without crew; linked rideshare summary may be public per peek policy.

---

### 15.5 Guest presentation layer (signed-out UX only)

**Not security.** Used when `gateReason === 'sign_in'`.

| Module | Role |
|--------|------|
| `src/content/guestBrowseGateCopy.ts` | `GuestBrowseGateIntent` → title/body |
| `src/content/guestJoinCopy.ts` | Join-sheet variants (`join-activity`) |
| `ExploreGuestSignInCard` / `ExploreGuestJoinSheet` | UI |
| `openGuestSheet()` in `useActivityJoinFlow` | Trigger from peek CTAs |

| Intent | When |
|--------|------|
| `peek-details` | Guest tapped detail-adjacent surface on explore |
| `join-activity` | Guest tapped join / gated plan trip |
| `plan-hub` / `explore-people-browse` / `explore-social` | Signed-in **Plan** hub (`/plan`) / People browse (`/matching`) — **not** a map people panel |

**Rule:** Authorization outcome comes from **§15.2**; guest copy only explains **why to sign in**.

When `gateReason === 'join_required'`, use join/footer CTAs — **not** `guestBrowseGateCopy`.

---

### 15.6 Frontend mapping (target — thin layer)

**Modules:** `src/access/mapViewerAccessToUi.ts`, `src/access/resolvePeekDetailAccess.ts`

| `viewerAccess` | Peek title / detail CTA | Route guard |
|----------------|-------------------------|-------------|
| `canOpenDetailPage` + link | `<Link to={path}>` | render full page |
| `gateReason: sign_in` | button → `openGuestSheet` + `guestBrowseGateCopy('peek-details')` | gate card |
| `gateReason: join_required` | non-link title; footer join | gate card or inline hint |
| `exposure: none` | same as private stub | lock screen |

**Join UI only:** `src/utils/joinRequestUi.ts` — pending / confirmed for **buttons**, not for detail policy.

---

### 15.7 Interim drift (do not extend — migrate off)

| Location | Problem | Phase to remove |
|----------|---------|-----------------|
Peek/detail UI: `src/access/resolvePeekDetailAccess.ts` + `mapViewerAccessToUi.ts` only — no parallel policy modules. Activity detail uses **`viewerAccess.exposure`** on the response envelope (not `visibilityState` on `data`).

---

### 15.8 Viewer access (shipped)

Activity, place, and facility GET include `viewerAccess`. Peek/detail UI maps that wire through `mapViewerAccessToUi` + `resolvePeekDetailAccess` only — no parallel policy modules. Gate: `activity-viewer-access.test.ts` + `npm run verify:system:quick`.

---

### 15.9 Checklist (any PR touching peek, detail, or join)

1. Which **axis** (§15.1)? If detail/peek → **D**, not A or C alone.
2. Updated **API tests** if policy changed?
3. No new policy in React — only `mapViewerAccessToUi` + API fields.
4. Guest strings from `guestBrowseGateCopy` / `guestJoinCopy` when `sign_in` only.
5. Tier-1: this section + [`CREATE_FLOW.md`](./CREATE_FLOW.md) if discovery/participation wording changes.
6. `npm run verify:system:quick`.

---

### 15.10 Future-proof structure (Pro, tiers, admin)

Use a **pipeline** per request — do not grow one god-function or scatter checks in React.

```text
ViewerRequestContext
  → platform overrides (admin, support)
  → entity resolver (activity | profile | place | shop)
       → relationship level (host, participant, denied, …)
       → social exposure policy (computeActivityDetailExposure for activities)
       → entitlement policy (future: pro_detail, premium_place, …)
  → ViewerAccessDTO + redacted | full payload
```

**`ViewerRequestContext` (target type — introduce when adding Pro/detail SKUs):**

| Field | Purpose |
|-------|---------|
| `viewerUserId` | `null` = guest |
| `platformRole` | Coarse JWT role (`UserRole`) — shell routes, admin |
| `hostStatus` | Optional snapshot from **`GET /me/status`** — **capabilities only**, loaded server-side for mutations; avoid shipping whole DTO on every public read |
| `surface` | `explore_map`, `activity_route`, `operator_workspace`, … |
| `tenantScope` | `x-tenant-id` when acting as business host |

**Where each concern lives:**

| Concern | Layer | Example |
|---------|-------|---------|
| Guest vs signed-in | 0 | `gateReason: sign_in` |
| Platform admin sees all | 1 | Early bypass in resolver (already `platform_admin` level) |
| friend vs agency **can publish** | 2 | `canPublish`, `canHostPaidActivities` — Host FAB, `POST /host/activities` |
| Community / pro / business **labels** | 2 | `hostTiers`, `profileRoleLabel` — profile chrome only |
| Full activity because you're on the crew | 5–6 | `participant` → `exposure: full` |
| Full trail guide PDF because Pro | **7** | `gateReason: upgrade_required` + link to `PRO_MEMBERSHIP_PATH` — **not** `join_required` |
| Host sees own outing in console | 5 | `level: host` on entity, not `canPublish` |

**Extending `ViewerGateReason` (when needed):** add `upgrade_required`, `pro_membership`, `admin_only` — map in `mapViewerAccessToUi` to the right CTA (Pro page vs sign-in vs join).

**Anti-patterns:**

- Checking `canPublish` or `hostTiers.professional` to show **another member's** activity detail.
- New `explorePeekDetailAccess`-style modules per feature — add a resolver stage or entitlement rule + test.
- Using `UserRole === TENANT_GUIDE` for product gates — use `HostStatusDTO` ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md)).

**Code placement (steady state):**

| Piece | Location |
|-------|----------|
| Capability tiers | `apps/api/src/services/member-status.ts` |
| Activity social access | `activity-viewer-access.ts` + `computeActivityDetailExposure` |
| Activity detail pipeline | `activity-viewer-access-resolve.ts` (loads friend entitlement context) → social then `applyActivityViewEntitlements` |
| Profile social access | `profile-viewer-access.ts` |
| Member audience ladder | `packages/shared-types/src/member-access.ts` — `MemberAudience`, `hostPublishEntitlementDenial` |
| Future entitlements | `apps/api/src/services/member-entitlements.ts` — composes **after** social exposure |
| Wire DTO | `packages/shared-types` — `ActivityViewerAccessDTO`, later `EntitlementDenial[]` if needed |
| Guest copy | `guestBrowseGateCopy` — **presentation** for `sign_in` only |

**Refactor note:** When Pro-gated detail ships, **wrap** `resolveActivityViewerAccess` with `applyActivityViewEntitlements` — do not fold Pro into `computeActivityDetailExposure`.

---

### 15.11 Naming vocabulary (wire vs pipeline vs UI)

**Problem:** `resolve*` + sentence-long helpers (`activityViewerEntitlementsCanViewFullFriendRoster`) read like React policy and hide the HTTP contract.

| Layer | Lead with | Examples | Do not |
|-------|-----------|----------|--------|
| **HTTP / wire** | Route + DTO field | `GET /activities/:id` → `viewerAccess.entitlements.canViewFullFriendRoster`; `GET /me/status` → `publish.canPublish` | New public `resolve*` in `src/` that recomputes access |
| **Shared policy** | `compute*` / `build*` on inputs → DTO | `computeActivityDetailExposure`, `buildActivityPresentationDTO`, `computeActivityMapPeekActions`, `computeActivityViewerEntitlements` | Export `activityViewerEntitlementsCan*` — use DTO booleans in UI |
| **API composition** | One resolver per surface | `resolveActivityViewerAccess` for activity detail + map enrich; friend/host context loaded **inside** the service, not a second public loader imported from routes | Scatter `resolveActivityView*` loaders imported from routes |
| **FE presentation** | `map*` / `*Presentation` / `*ToUi` | `mapViewerAccessToUi`, `resolvePeekDetailAccess`, wire `presentation` + `mapPeekActions` → components (shim during Phase 4: `activityDetailPresentation.ts`, `activityPeekEngagement.ts`) | `computeActivityDetailExposure` in `src/`; crew gates from `isHostUser` when `viewerAccess` is present |

**Repository / store names** (`listActiveTenantMembershipsByUser`, `findTenantMembershipContext`) are **data access** — not viewer-access vocabulary; rename only with a dedicated tenant-membership pass (out of §15 scope).

**Phased cleanup:** `memberSurfacesAcceptance` · `memberBrowseRowModel` — see [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.3.
