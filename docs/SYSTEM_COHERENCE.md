# System coherence — whole product architecture

**Purpose:** One map from **north-star outcomes** → **capabilities** → **surfaces** → **modules** → **API** → **storage**. Use this before large features or refactors so work strengthens a single system instead of adding a third parallel path.

**Not a duplicate of:** [`ARCHITECTURE.md`](./ARCHITECTURE.md) (deployment & layer diagram), [`DOMAIN.md`](./DOMAIN.md) (entity glossary), [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) (naming & route builders), [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) (person vs host tier). **This file ties them together.**

**Index:** [`DOCS_INDEX.md`](./DOCS_INDEX.md) · **Checks:** `npm run verify:system` · **Manifest:** `scripts/governance/bounded-context-manifest.json` · **Generated module map:** `npm run context:map` → `scripts/dev/context-map.md` (code-first; do not duplicate by hand)

**Agents:** Treat **§1–§3** + the manifest as placement truth. **§1–§7** are architecture; **§8.4 / §8.7 / §8.9** are catalog, routing, and platform defaults. Grep guards and `wire-lexicon.ts` first. Prefer [`DOCS_INDEX.md`](./DOCS_INDEX.md) “Agent / developer” table over reading this file end-to-end.

---

## 1. North star → capabilities

From [`NORTHSTAR.md`](./NORTHSTAR.md), the product delivers five **capabilities** (not features):

| Capability | Member outcome | Primary surfaces |
|------------|----------------|------------------|
| **Discover** | See real outdoor plans near me | `/discover`, entity detail (`/activity`, `/trail`, …) |
| **Express demand** | Say what I want when nothing fits | Explore FAB → **Availability** → `member_availability` (`PUT /me/availability`; fixed pins on map `source: availability`) |
| **Connect** | Align with people before the day | **Browse — member people** (who’s going / looking / your crew on map & list) → **Chat** (`/messages`, group & outing threads) |
| **Participate** | Join or host a specific outing | Activity detail join/RSVP; host join queue |
| **Return** | Same crew, next time | `/profile`, **`/plan`**, notifications, goals |

Everything else (shops, rewards, place registry, admin, Pro agencies) **supports** these capabilities or serves a **secondary** audience (hosts, merchants, platform ops).

### 1.1 Platform engine capabilities (neutral core — pre-vertical)

Product outcomes (§1) map to **engine** capabilities. Implementation: [`packages/platform-domain/docs/DOMAIN.md`](../packages/platform-domain/docs/DOMAIN.md) · ACL `apps/api/src/lib/platform-domain/*` · **NEC complete (layer A, Dec 2026)** — §8.8.8 · **PAK-Core complete (layers C+D gate, Dec 2026)** — §8.8.9 · ongoing **PAK-Plus / C30** · schedules: `scripts/governance/pak-program.json` · guards: `neutralCoreAlignmentGuard`, `productAlignmentGuard`, `platformImportLayerGuard`.

| Engine capability | Domain primitives | Primary bounded contexts | Sole write / read choke |
|-------------------|-------------------|--------------------------|-------------------------|
| **Create (intake)** | Ephemeral create session → command | `activity_create`, `places`, `facilities`, `availability` | `?create=` (`activity:*` · `place:*`); `?signal=free`; registries in `src/explore/create/*` |
| **Supply** | Session, Program, Place catalog rows | `operator_workspace`, `places`, `facilities`, `platform_domain` | FE: `workspaceSessionPublish` + `catalogProgramPublish` / `placeSiteCatalogSubmit` · API: `/workspace/activities`, `/me/places` |
| **Discover** | DiscoverableRef, catalog projection | `discovery`, `platform_domain` | `GET /catalog` assembler + domain enrich (`attachCatalogSession`, …) |
| **Participate** | Commitment (strategy + state) | `participation`, `operator_workspace`, `platform_domain` | `POST /participations`, `GET/PATCH /workspace/commitments` |
| **Engage** | Reviews, invites, chat, wishlist (subject refs) | `engagement`, `communication`, `member_schedule` | Anchored on session/place/person — **not** supply create |

**Modules vs objects:** **Objects** = `platform-domain` nouns and resolvers. **Modules** = manifest bounded contexts + command services. **Shells** = consumer / operator / admin routes. Do not merge incompatible **lifecycles** (activity publish vs place moderate) because UI labels sound similar.

---

## 2. System map (logical)

```mermaid
flowchart TB
  subgraph surfaces [Consumer surfaces]
    M["/ guest marketing"]
    H["/home member hub"]
    E["/discover browse + FAB"]
    P["/profile /plan hub"]
    D["/activity /trail detail"]
    MSG["/messages /people /groups"]
  end

  subgraph activityCreate [Activity create session]
    FAB["create= URL contract"]
    ORG["Host wizards"]
    FIND["Demand signal wizards"]
    ADD["Add-on-map wizards"]
  end

  subgraph participation [Participation subsystem]
    JOIN["activity_requests + RSVP"]
    CREW["activity crew groups"]
  end

  subgraph identity [Member identity]
    WEL["/welcome signup gate"]
    HS["GET /me/status"]
    PUB["public member profile"]
  end

  subgraph publishing [Publishing organisations]
    TEN["tenants + memberships"]
    HOST["/operator desk"]
    PRO["/profile/pro-membership"]
  end

  subgraph platform [Platform]
    ADM["admin.* + /platform-ops"]
    MOD["reports / moderation"]
  end

  M --> E
  M --> H
  H --> E
  E --> FAB
  FAB --> ORG
  FAB --> FIND
  FAB --> ADD
  ORG --> TEN
  ORG --> JOIN
  FIND --> JOIN
  D --> JOIN
  JOIN --> CREW
  CREW --> MSG
  WEL --> HS
  HS --> ORG
  PRO --> TEN
  HOST --> TEN
  TEN --> JOIN
  P --> E
  P --> MSG
```

---

## 3. Bounded contexts (where code must live)

### 3.0 Cross-context foundations (one platform, not per-context forks)

Contexts **share** the same rules — they differ by **data and routes**, not by inventing parallel client or policy stacks.

| Foundation | Every context uses | Guards (representative) |
|------------|-------------------|------------------------|
| **HTTP surfaces** | Public read · signed-in `/me/*` · `/platform-ops/*` (staff) · tenant `/workspace/*` + `x-tenant-id` — §5.1 | `catalog-http-surface-guard`, `publishing-http-canonical-guard` |
| **FE HTTP client** | UI → `src/hooks/*ClientApi` → `src/api/domains/*` → `apiRequest` | `domainImportGuard`, `hooksApiFacadeGuard`, `apiLegacyGuard` |
| **SPA paths** | `routingCatalog` / `surfacePaths` — no ad-hoc path strings in product UI | `routingCatalogAdoption`, `routingHygiene` |
| **Member capabilities** | **`GET /me/status`** only (`memberApi` / `useMemberStatus`) | `host-member-contract`, `hostMemberGuard` |
| **Activity engagement** | `resolveActivityEngagementPolicy` + wire `viewerAccess` (map peek, list, L3) | `mapDetailEngagementParity`, `activityDetailAcceptance` |
| **Discovery catalog** | `GET /catalog` + `GET /me/catalog/overlay` — projections, not N catalogs | `explore-map-*` contracts, pin hygiene (no `demand:` ids) |
| **People browse** | `GET /me/member-discovery/*` via `accountApi` only — roster/search separate from friend **writes** | `crossContextFoundationsGuard` (CTX-FOUND-09) |
| **Chat façade** | Product inbox: `messagingApi` → `chatApi` (`/chat/*`) + `groupsApi` (crew wall) — no duplicate `/chat` clients | `crossContextFoundationsGuard` (CTX-FOUND-08, 10) |
| **API registrars** | Surface-first `register*` modules under `routes/user`, `routes/operator`, `routes/shop`, `routes/platform-ops` (+ shared `*-route-schemas.ts`) | `bounded-context-alignment` (API) |
| **Places catalog (CPC)** | `GET /places/catalog` via `placeCatalogClient`; public `/places/:id` + `/facilities/:id` in `places` / `facilities` domains only | `crossContextFoundationsGuard` (CTX-FOUND-11–12), `places-http-canonical-guard` (API) |
| **Context map** | `scripts/governance/bounded-context-manifest.json` ↔ §3.1 matrix | `boundedContextAlignment`, `crossContextFoundationsGuard` |

**Integration rule:** Cross-context features compose **entities** (`Activity`, `Place`, `Facility`) and **shared-types** DTOs — e.g. participation joins on `POST /participations` while publishing mutates the same row via `/workspace/*`; discovery reads those rows through `explore-map`, not a second activity list API.

**Operator desk writes:** Tenant-scoped participation mutations (commitment decide, desk booking enroll, roster check-in / revoke / rate) go through **`apps/api/src/services/operator-participation-commands.ts`** — `/workspace/*` registrars must not call `activity-engagement-*` stores directly.

Each context has **one write path** and **one public read model** where possible. Crossing boundaries happens through **services** and **shared-types**, not duplicate business rules in React.

| Context | Responsibility | Frontend home | API home | Storage (see `collections.ts`) |
|---------|----------------|---------------|----------|--------------------------------|
| **Discovery (Explore umbrella)** | **Explore** = discovery shell (URL, layout, chrome). **Projections:** map, list explorer (`/discover/sessions`, segment paths), search — not separate data stores. **Activity discovery** = hosted outings + fixed availability (`source: availability`) from `GET /catalog`. **Places discovery** = place / facility / shop pins from the same read (filters in explore/list). **Destination** is an admin-curated **hub name** (`?destination=` / `/destination/:slug`) — **not a pin** (parallel to **Geo** rollup). **People discovery** = roster, availability, directory (`member_discovery` APIs); *Looking for* tab composes **`selectAvailabilityFromMapItems`**. Signed-in peek is `GET /me/catalog/overlay`, not a second catalog. | Shell: `src/explore/shell/*`. Activity: `src/activity-discovery/*`, activities list in `src/explore/ui`, `src/list/*`. Places: entity detail + list filters. People: `src/participation-matching/*` | `lib/explore-map.ts`, `GET /catalog`, `GET /me/catalog/overlay` | `activities`, `locations`, `facilities`, `areas`, `tenants` (shops) |
| **Activity create** | FAB intents, create session (`?create=`), wizards, draft → publish payload | `src/explore/create/`, `src/create/`, `exploreCreateWire.ts` (wire helpers), `createWizardDraft.ts`, `createKindFlows/` | `POST /workspace/activities`, `PUT /me/availability` | `activities` (hosted); `member_availability` (person signal) |
| **Participation** | Join, waitlist, RSVP, save on **hosted Activity**; inquire on **Operator**; **Join me** invites | `useActivityJoin*`, Plans Requested, detail + explore selection | `join-request.ts`, `participation-commands.ts`, `activity-invite.ts` | **`activity_requests`** (join/request unique `{ activityId, userId }`); **`participations`** (inquire unique `{ kind, operatorId, userId }`); `activity_participants`, `activity_invites`. Join/request rejected when `Activity.form=campaign` (join the child). Demand signal pins do **not** use this spine |
| **Browse — member people** | Who can I go with? Network roster + availability + discover directory (quota). **Looking for** tab: `GET /catalog?sources=availability` + `selectAvailabilityFromMapItems` (`src/activity-discovery`). | `src/participation-matching/*` (`ParticipationMatchingBrowsePanel`, tabs), `ListDiscoveryExperience` | `availability-fixed-map-items.ts`, `member-people-engagement.ts`, `member-discovery-roster.ts`, `registerMemberDiscoveryRoutes` | Composes `friend_*`, `user_follows`, explore catalog (read), `member_profile_views` |
| **Member identity** | Profile, welcome gate, visibility, public card | `src/pages/Profile*`, `src/member/*` | `registerProfileRoutes`, `public-member-profile`, `profile-viewer-access` | `auth_users` profile fields |
| **Member publish capabilities** | Who may Host / publish & open operator desk (tier + `profileComplete`) | `useMemberStatus`, `memberPublishGate` | **`services/member-status.ts` only** | `tenants`, `tenant_memberships` |
| **Operator desk** | Tenant-scoped CRUD, check-in, activity join queue | `src/publisher-workspace/desk/*`, `components/activity/` | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*` + `x-tenant-id` | same + `activities` |
| **Communication** | DMs, inbox, group & outing chat (product label **Chat**) | `Messages.tsx`, `src/messaging`, `@/chat` | `routes/chat.ts`, `activity-group-chat`, `member-inbox` | `chat_messages`, `social_groups`, wall collections |
| **Social graph** | Relationship **writes** & group metadata (not browse roster UI) | `PeopleHubHomePage`, `Groups.tsx`, `/people` | `registerFriendRoutes`, `friend-activity-presence.ts`, `registerGroupRoutes`, `registerFollowRoutes` | `friend_*`, `user_follows`, `member_groups*` |
| **Places** | Place catalog read, place detail, **member place submit** | `src/places-discovery/*`, `PlaceDetail*`, FAB Add→place wizard (`compose` UI) | `place-catalog`, `place-submit`, `GET /places/catalog`, `POST /me/places` | `locations` (place rows) |
| **Facilities** | Facility catalog read, facility detail, **member facility submit** | FAB Add→facility wizard; `platformOpsFacilityPlaceAdapter` | `place-catalog` (facility half), `GET /facilities/catalog`, `POST /me/facilities`, `GET/PATCH /platform-ops/facilities` | **`facilities`** |
| **Destinations** (bounded id `destinations`) | Admin-curated outdoor hub (Mongo **`destinations`**, stable ids → **`destinationId`**). **Not a map pin** — country / state / city labels come from **Geo** (`geoRef`). Hub `/destination/:slug` + filter `?destination=`. Children via **`place.destinationId`** / **`facility.destinationId`**; facilities on trail via **`parentPlaceId`**. | `/destination/:slug`, compose **Destination then site**, admin **Destinations** console | `destinations-store`, `explore-map-destination-lens.ts` (hub rollups), `createPublishDestination.ts` | **`destinations`**; **`locations.destinationId`**; **`facilities.destinationId`** + **`parentPlaceId`**; hosted geography = **`activity.locationId` → `place.destinationId`** |
| **Operator public profile** | Business operator brand read + desk profile edit (NPS module; flag `operatorProfile`) | `TenantStorefrontPage` (`/publisher/:publisherId`) | `GET /publishers/:publisherId` · `registerPublishingTenantProfileRoutes` | `tenants` (+ legacy `merchant_profiles` wire until cut) |
| **Engagement** | Goals, map pins, wishlist, follow | explore wishlist save, entity/member follow | `registerMeGoalsRoutes`, `registerMeWishlistRoutes`, `registerEntityFollowRoutes`, … | `user_goals`, `user_wishlist`, `entity_follows`, `user_follows` |
| **Platform ops** | Admin console, audit, applications, master-granted staff | `src/pages/platform-ops/*` (`/users` **Users** nav on admin host) | `routes/platformOps.ts` + `routes/platform-ops/registerPlatformOps*` | `host_applications`, `audit_logs`, `auth_users` (staff role) |

**Rule:** If a change touches “who can do X,” find the row above first. Do not add a second resolver in a route file or a random hook.

**Viewer access (read vs act):** **Capabilities** = may organize/publish / open operator desk (`member_publish_capabilities`). **Detail exposure** = may see full entity payload (`activity-viewer-access`, `profile-viewer-access`). **Guest sheets** = sign-in copy only — not authorization. Canonical model: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §15.

### 3.1 Context alignment matrix (API · FE · storage)

Pick a **context id** when changing code; touch registrar + `src/api/domains/*` + UI roots together. Machine-readable paths: `scripts/governance/bounded-context-manifest.json`.

| Context | Collections (wire) | Key HTTP | FE domain module | UI roots |
|---------|-------------------|----------|------------------|----------|
| discovery | `activities`, `locations`, shop tenants | `GET /catalog` (`q`, `country`, `destination`, `venue`) · `GET /me/catalog/overlay` · browse also `/discover/sessions` (segment paths) | `exploreApi` | `src/discovery` (card VM), `src/explore/shell`, `src/activity-discovery`, `src/places-discovery`, `src/explore/*`, `src/list/*` — pin UI §6.1 |
| activity_create | `member_availability`, `activities` (hosted) | `PUT /me/availability`, `POST /workspace/activities` | `exploreApi`, `availabilityApi`, `operatorPublicApi` | `src/explore/ui/*` |
| participation | `activity_requests` (`note`, `hostNote`), `participations` (inquire), `activity_participants`, `activity_invites` | **`POST /participations`**; **`GET /me/participations`** (Plans); tenant **`GET/PATCH /workspace/commitments`** (operator desk + Plan manage host actions) | `participationsApi` | Activity detail, Plan Requested tab, `JoinRequestDetail` (`/participations/:id`) |
| *(cross-cut)* | — | `GET /activities/:id` (`viewerAccess`, `myJoinInvite`) | — | **`activity-viewer-access.ts`**, **`activity-invite.ts`** |
| member_discovery | `member_profile_views` (+ read-only compose from map) | `/me/member-discovery/*` (roster, network, browse, quota, search); profile `?from=discover` | `accountApi` (`getMemberPeopleNetwork*`, discovery roster) | `src/participation-matching` — People browse (`/matching`), map `ParticipationMatchingBrowsePanel`, `MemberProfile` discover |
| member_identity | `auth_users` profile | `/me/profile`, `/users/:id` | `accountApi`, `memberApi` | `Profile*`, `src/member/*` |
| member_publish_capabilities | `tenants`, `tenant_memberships` | **`GET /me/status`** (`profileComplete` + nested `publish`) | `memberApi` | **`useMemberStatus`** |
| operator_workspace | + `activities` | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*` + `x-tenant-id` (incl. `/workspace/tenant-profile`); public **`GET /publishers/:publisherId`** | `operatorWorkspaceApi`, `operatorPublicApi`, `publisherWorkspaceClientApi`, `operatorTenantProfileClientApi` | `src/publisher-workspace/desk/*`, `src/operator/public/*`, `components/activity/*`, `activity/*` |
| communication | `chat_messages`, group wall | `/chat/*`, group wall | `messagingApi` (`chatApi` + wall via `groupsApi`) | `Messages.tsx`, `src/messaging` |
| social_graph | `friend_*` (Mongo), `user_follows`, `social_groups*` | `/me/friends`, `/me/friend-requests`, `/me/groups`, `/me/following`, … | `friendsApi`, `groupsApi` | `MyCrews`, `Groups` — relationship admin; **not** the explore people browse panel |
| places | `locations` (places), `submissions` | `GET /places/catalog`, `/places/:id`, `POST /me/places`, `POST /me/submissions` | `placeApi`, `placeCatalogClient`, `memberCatalogSubmitClientApi`, `geoHierarchyApi` | `PlaceDetail*`, `/profile/submissions` suggest form |
| facilities | `facilities` | `GET /facilities/catalog`, `/facilities/:id`, `POST /me/facilities`, `/platform-ops/places/facility` | `facilityApi`, `memberCatalogSubmitClientApi` | Facility submit wizard, `PlatformOpsPlaces` (`catalogSegment=facility`) |
| destinations | `destinations`, `geo_nodes`, `geo_stats`, `geo_outbox` | `GET /destinations/:slug`, `GET /geo/tree`, `GET /geo/:id/summary`, `GET /geo/resolve` | `destinationsApi`, `geoHierarchyApi` | `/destination/:slug`, `/geo` tree, `/geo/n/:id` summaries, IndexedDB + Redis/in-process geo cache, explore country/state/destination/venue search |
| shop_profiles | *(retired BC — `merchant_profiles` data lives under `operator_workspace`)* | — | — | Consumer `/shop/*` public read removed; use `GET /publishers/:publisherId` |
| engagement | `user_badges`, `user_goals`, `user_wishlist`, `entity_follows`, `social_reviews`, … | `/me/badges`, `/me/goals`, `/me/wishlist`, `/me/entity-follows`, `/reviews` | `badgesApi`, `goalsApi`, `wishlistApi`, `entityFollowApi`, `reviewsApi` | `ProfileBadges`, goals, `entityFollowApi`, wishlist guards |
| matching | (reads compose; side-effect notify) | `GET /discover/recommendations` — **no** consumer `/matching` mount | — | `apps/api/src/services/matching/*` (import `services/matching/index` only) |
| platform_ops | `host_applications`, `audit_logs` | `/platform-ops/*`, `POST/DELETE /platform-ops/platform-admins` (master) | `platformOpsDomainApi` | `admin.*` host — `src/pages/platform-ops/*`, `WorkspaceLayout` (admin), `PLATFORM_OPS_LINKS` — **ops tables**, not discovery L1/L2 |
| platform_domain | *(none — types only)* | — | — | `packages/platform-domain` + `apps/api/src/lib/platform-domain` (Trail ACL). Product wire unchanged until cutover. |

**API mounts:** `/auth`, `/platform-ops`, `/workspace`, `/chat`, `/shop`, `/media`, `/safety`, `/` (`user.ts`, including public `/reviews`) — see `apps/api/src/routes/index.ts`.

### 3.2 Browse — member people vs communication (do not conflate)

| User question | Bounded context | Surfaces | Not this |
|---------------|-----------------|----------|----------|
| Who can I go with? Who’s on an outing? Who’s marked available? | **member_discovery** + **discovery** map | `/matching`; `MatchingBrowseTabContent` rows | `/chat`, group walls |
| Who do I talk to? What did the crew say? | **communication** | `/chat` (**Chat** tab; legacy `/messages` → `/chat`), `/groups` → Message → thread | Explore people panel, roster APIs |

**One member model, two jobs:** browse reads show **relationship + outing status** (friend/following, trip hint, looking-for row, directory card). Chat surfaces use the **social graph** for eligibility but are a separate transport ([`COMMUNICATION.md`](./COMMUNICATION.md)).

**Naming for new code:** prefer `memberDiscovery`, `memberPeople`, `browsePeople` — reserve **social** for `social_graph` mutations and **reviews** (`/reviews` on root router). Guest gate intent `explore-social` means **browse people panel**, not inbox.

**Target consolidation (implementation):** one map-enriched **member people read** with views (`networkRoster`, `discoveryRoster`) behind stable routes; UI label **Browse people** vs wire `peopleTab` can diverge from code module names (`participation-matching`).

**Catalog discovery ≠ company matching:** supply browse (`GET /catalog`, `/discover`, discover segment list paths) is **what** to join; `/matching` (`GET /matching`) federates **who fits the viewer’s intent** (going, availability, quota directory, pros) — coordination tab, not Discover IA. Platform map: `packages/platform-domain/docs/NEUTRAL_PLATFORM_PEOPLE_COORDINATION.md`.

---

## 4. Surfaces vs routes (contract)

Canonical navigation: [`NAVIGATION.md`](./NAVIGATION.md). Structural rules:

| Surface | Route anchor | Never confuse with |
|---------|--------------|-------------------|
| Marketing | `/` | Product home (`/home`); discovery (`/discover`) |
| Browse + create | `/discover?create=…` | `/workspace/activities/new` as consumer default |
| Personal hub | `/profile`, **`/plan`** | Legacy `/trips` redirects; not `/activities` browse |
| Entity | `/activity/:id`, place URLs | “Trip” entity (does not exist) |
| Operator desk | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*` | friend **Host** (map FAB) + **Plan hosted** manage (same APIs, consumer surface) |
| Pro / business | `/profile/pro-membership` | `/become-host` as product entry (redirect only) |
| Messaging | `/chat` (+ `?group=` / `?to=`; legacy `/messages` redirects) | A second inbox route or host-only messages shell |
| List layout (browse) | `/discover/sessions?…` (etc.) · mobile **List** pill on `/discover` | A second product home, `/map`, `/list` SPA route, or **List bottom-nav tab** |
| **Operator desk** | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`) (legacy `/host/*` · `/workspace/*` SPA → operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)) | Consumer **Host** on `/discover` (same APIs, different shell) |
| **Platform admin** | **`admin.*` host** — host-relative `/inbox`, `/places`, …; HTTP `/api/platform-ops/*` | Consumer peek/detail, Explore chrome, or `ConsumerShell` on **app** host |
| **Public person** | `/member/:userId` | `/profile` (self hub). Individual Pro is the same page |
| **Tenant storefront** | `/publisher/:publisherId`, `/publisher/:publisherId` (kind selects template on `/publisher/:publisherId`) | Business brand pages only. Activity **host row** uses `resolveActivityPublisherProfilePath` |

**Auth shells:** `ProtectedRoute` uses **`UserRole`** for coarse access (admin, operator desk shell). **Product gates** (Host / publish, paid host, profile chips) use **`MemberStatusDTO`** from **`GET /me/status`** (`useMemberStatus`). See [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) — mixing these layers is a top source of incoherence.

### 4.1 Browse routing strategy (scalable default)

Aligned with [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §4.1 and [`NORTHSTAR.md`](./NORTHSTAR.md):

- **Few browse surfaces, many filterable views** — `/discover` map-first; **list explorer** (`/discover/sessions`, segment paths) shares filter vocabulary (`src/list/browse/browseListRouting.ts` ↔ `explorePath()`). **Mobile bottom nav — five tabs** — Home · Discover · My crew · Plans · Chat (search compose `/search` off-tab); Activities | Places are Discover map lenses; tab contract `src/config/mobileFiveTabNav.ts` ([`NAVIGATION.md`](./NAVIGATION.md) § Mobile bottom bar).
- **One discovery catalog on the server** — `GET /catalog` (+ query). Map stage, explore list sheet, and list discovery UI are **projections**; avoid separate “catalog” endpoints per category unless a new bounded context is approved in Tier-1. Signed-in peek/engagement is **`GET /me/catalog/overlay`** (`viewerAccess` by item id) — not a second catalog. Product writes bust the Redis map via **`scheduleCatalogCacheInvalidation`** (durable outbox in production — §8.9).
- **Many entity URLs where identity matters** — `/activity`, place paths, `/publisher/:publisherId`, `/member`: sharing, notifications, per-id cache and `viewerAccess`. These are **not** browse department homepages.
- **Private engagement off the public map** — wishlist, entity follow, member follow, goals: `/me/*` and trips/profile UI ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Follow · Wishlist · Goal).

**Scale levers (prefer before new route trees):** bbox/region or cursor on explore map (**production default target** — §8.9); normalized query cache keys; **`GET /catalog?projection=list`** for discover segment list paths (same Redis catalog, stripped nested fields); admin tables use **server pages** (`page` / `pageSize`, no client concatenation); **optional** HTML prerender for **`/`** guest marketing and **entity detail** routes only — not a whole-SPA framework rewrite (§8.9 out of scope).

---

## 5. API shape (how the backend stays one system)

**Mount order:** `apps/api/src/routes/index.ts` — `auth`, `admin`, `host`, `shop`, `chat`, `media`, `reports`, `social`, **`user`** (broad public + `/me`).

**Thin routes:** `apps/api/src/routes/user/register*.ts`, `routes/host/register*.ts`, and `routes/platform-ops/registerPlatformOps*.ts` — validate, call **service**, map DTO. Mount shells: `user.ts`, `host.ts`, `platformOps.ts`.

**Domain rules:** Prefer `apps/api/src/domain/*` (pure) + `apps/api/src/services/*` (orchestration). Avoid new business rules in `lib/*-store.ts` without a service façade.

**Contracts:** `packages/shared-types` — wire DTOs, explore projection, participation enums. API `domain/` may mirror rules but **shared-types** is what the SPA imports.

**Explore read model:** Single aggregator `GET /catalog` (guest catalog) — clients should not reconstruct the map from three legacy catalog calls. Signed-in members merge `GET /me/catalog/overlay`.

**Async side effects:** Notifications, explore map cache bust, and roster fan-out use the **side-effect outbox** in production (default on when `NODE_ENV=production`; drain in `side-effect-outbox-processor.ts`). Non-production may use fire-and-forget unless `SIDE_EFFECT_OUTBOX=1`. **`scheduleSideEffect`** remains for best-effort work in test/dev only — see `DEV_RUN.md`. **Chat inbox:** non-friend partners use batched policy (`batchCanMessagePartnersFromViewer`); policy failure surfaces `directConversationsDegraded` (not silent empty inbox); regression `apps/api/tests/chat-policy.test.ts`. **Media:** private-bucket kinds deny anonymous presign (`media-access.test.ts`). **Search:** user substring search escapes via `regex-search` (`regex-search.test.ts`, `naming-coherence.test.ts`). **Read paths:** activity assembly, `/me/reviews`, `/me/entity-follows`, member browse + people rows (`countCheckedInParticipationsForUserIds`, `filterInboxMessageablePartnerIds`, read-only `batchResolveMemberProfileRoleLabelsForDirectory`), active tenant memberships (`tenant-access` + `findTenantsByIds`), host join-queue locations, wishlist profile hydration, group wall unread aggregation, publish fan-out actor labels (`resolveNotificationActorDisplayNamesForRecipients`); legacy demand map pins batch hide (`batchShouldHideFromMapMemberDiscovery`) — `naming-coherence.test.ts`. **Mount fetches / explore hygiene:** `useSafeAsyncEffect` (**S10a–b**), browse URL + pin-deep-link deps (**S10d**) — `systemCoherenceGuard.test.ts`. **Release (S10e/f):** bbox promote + manual QA — [`PRE_DEPLOY_CHECKLIST.md`](./PRE_DEPLOY_CHECKLIST.md), `npm run consumer-detail:qa-routes`; tracker **§8.1**.

Detail: [`API_ROUTING.md`](./API_ROUTING.md).

### 5.1 HTTP entrypoints — surface-first, not profile-first

**One domain entity does not imply one route registrar.** Catalog (and most cross-audience resources) use **parallel HTTP surfaces** that share **services + stores** underneath. **Do not** collapse member submit and platform admin CRUD into a single path (e.g. `POST /facilities`) and branch on `GET /me/status` or profile “user type.”

| Surface | Mount | Auth gate | Catalog examples | Capability source |
|---------|--------|-----------|------------------|-------------------|
| **Public read** | `userRouter` (before `requireAuth`) | Optional auth for `viewerAccess` | `GET /places/:id`, `GET /facilities/:id`, `GET */catalog` | `*-viewer-access` assemblers |
| **Member write** | `userRouter` (after `requireAuth`) | Signed-in member | `POST /me/places`, `POST /me/facilities` | Auth only — **not** `publish.canPublish` |
| **Platform ops** | `platformOpsRouter` | `UserRole.PLATFORM_ADMIN` | `GET/PATCH/DELETE /platform-ops/places`, `/platform-ops/facilities` | Role on mount — **not** `/me/status` |
| **Operator desk** | `workspaceRouter` | Tenant membership + publish gates | `POST /workspace/activities`, operator place submit | `GET /me/status` → `publish` |

**Registrar naming (API):** `registerPublic*`, `registerMe*`, `registerPlatformOps*` — Express **route mount** modules ([§8.4.9](#849-implementation-alignment-map-anti-drift)), not “who may sign up.” **`registerPublic*`** = **read-only** `GET` catalog/detail (guests + members); **no** public `POST` for place/facility submit — that is **`registerMe*`** only (`POST /me/places`, `POST /me/facilities`). **Guards:** `catalog-http-surface-guard.test.ts`, `cpc-terminology-guard.test.ts`.

**Anti-patterns:** `registerFacilityRoutes` / `registerPlaceRoutes` monoliths; `resolveMemberStatus` inside catalog submit handlers for admin CRUD; using `publish.canPublish` to gate **Add on map** place/facility submit or **join** flows.

---

## 6. Frontend shape (how the SPA stays one system)

| Layer | Role |
|-------|------|
| `src/pages/*` | Route shells — lazy in `App.tsx` |
| `src/explore/*` | **Discovery shell** — map stage, compose, browse chrome, join overlays |
| `src/discovery/*` | **Discovery read models** — card VM from `GET /catalog` (pins, list, posters) |
| `src/publisher-workspace/desk/*` | **Operator desk** (operator-host desk paths (`/overview`, `/catalog/*`, …)) — shell, hub stats (`PublisherDeskHubSections`), join queue |
| `src/operator/apply/*` · `src/operator/public/*` | Pro onboarding + public operator storefront (wire: organisation) |
| `src/api/domains/*` | HTTP clients per context — composed in `services.ts` as `api` |
| `src/config/*`, `src/content/*` | Routes helpers and canonical copy |
| `src/member/*` | Host-status display helpers and guards |

**API client:** Prefer `api.getMemberStatus()`, `exploreApi.*`, `operatorPublicApi.*`. Domain modules only — `legacyApi.ts` removed; see `apiLegacyGuard.test.ts`.

**Publish payload:** Single builder `sessionPublishPayload.ts` for explore Host and operator desk forms (shared across surfaces).

### 6.1 Discovery UI stack (methodology)

**Explore** names the **route and shell** (`/discover`, `ExploreMapStage`, filter pills). It is **not** a prefix for entity UI. Consumer discovery follows one vertical stack:

| Layer | Responsibility | Canonical modules |
|-------|----------------|-------------------|
| **L0 Wire** | Map/list DTO from API | `ExploreMapItemDTO` (`shared-types`), `GET /catalog` + overlay `GET /me/catalog/overlay` |
| **L1 Card VM** | Projection for peek + list + poster | `src/discovery/discoveryCardModel.ts`, `buildDiscoveryCardViewModel`. Headlines come from map `presentation`; the client reapplies clock strings. |
| **L2 Map peek** | Minimized card on map/list | `MapPeekShell` + `peek/{entity}/*` + `*PeekCard` |
| **L3 Entity detail** | Marketing depth, join, tabs | `src/activity/detail/*`, `*PlaceDetailPage`, `/destination/:slug` |

**Naming (L2):** One shared shell — **`MapPeekShell`**. Per entity — **`{Entity}PeekCard`**, **`{Entity}PeekBody`**, **`{Entity}PeekActions`**. Activity membership buttons are **`ActivityPeekStandardFooter`**, the same resolver as the activity page (`resolveActivityDetailStandardFooter`). Do **not** stack extra prefixes (`PinSummary`, `Explore`) on entity parts.

**Routing rule:** `ExploreMapStage` mounts one host: geography (place and facility) → `PlaceMapPeekHost`; activity → `ActivityMapPeekHost`; shop and area → `CatalogMapPeekHost`. `mapPeekSlots` branches shop, area, and activity only inside the catalog card. Facility actions are directions plus the facility page (`FacilityPeekActions`). New logic goes under `peek/{activity|place|facility|area|shop}/`, not new `Explore*Peek*` files.

**Demand signal**:** Registry = **`member_availability`** fixed slots; map wire `source: availability`, pin `availability:{userId}:{slotId}`. Summary surface = **`AvailabilityPeekActions`** (profile + message; optional **Offer rideshare** when `canOfferTransport` — dispatch in `discovery/discoveryOfferRideshareDispatch.ts`; people browse rows deep-link to the same pin). Assembler: `catalog-assembler.ts` publishes hosted or unset `activityMode` only. Leftover Find-as-activity rows convert on API boot (`retired-seeking.convert-and-drop-mongo`). Leftover `pin=demand:` is not a product path (`seekingPinHygieneGuard`).

**Parity rule:** Engagement affordances on L2 must match L3 for the same viewer state (`resolvePeekDetailAccess`, activity engagement policy) — §6.1.

**Folder rule:** `src/explore/ui/Explore*.tsx` remaining files are **map chrome** (stage, pills, sheets) until a dedicated pass. **Do not add** new `Explore*` files for entity lists, follows, or people rows — those belong in `participation-matching` / `discovery`. Folder is the namespace.

**Geography vocabulary (do not mix):** **Geo** = automatic ladder country → state → **area (city)** → optional L4 locality (`geoRef`, `/geo/n/:id`; storage still `kind: venue` / `geoRef.venueId`). **Destination** = admin-curated outdoor hub (Mongo `destinations`, wire **`destinationId`**) — **not a map pin**. **Place (site)** = trail, camp, spot, shop, event venue (`locations`, map `source: place`, id `place:{id}`) — children of Destination via **`destinationId`**. **Facility** = amenity pin (`facilities`, `destinationId` + optional `parentPlaceId`). Product **venue** = event PlaceKind (`/venue/:id`) only — not Destination, not the Discover Places tab, not geo L4. Do **not** use “area” for curated hubs — that word is **geo L3 city** in `geoRef.names.area`. Hub URLs: `/destination/:slug` then Geo city `/geo/n/:areaId` — not L4. `source: area` and `/area/:slug` are gone (410 / no rewrite). FE anchor: `src/place/geographyVocabulary.ts` · guards: `geographyTerminologyGuard.test.ts`.

Canon table: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) (Discovery UI file names). Guards: `mapPeekNaming.test.ts`, `discoveryUiMethodologyGuard.test.ts`, `geographyTerminologyGuard.test.ts`.

#### 6.1.1 API vs UI vocabulary (keep the backend small)

**Problem:** When SPA layout names (`ListExplorer`, `ListingCard`, `embedMode`, five-tab ids) leak into `domain/`, stores, and non-catalog services, the API grows parallel concepts for every UI rename — without new product capability.

**Rule:** The server exposes **entities + catalog projections + viewerAccess**. Clients choose map vs list vs thumbnails.

| Layer | May say | Must not become |
|-------|---------|-----------------|
| **HTTP (stable)** | `GET /catalog`, `GET /me/catalog/overlay`, `GET /activities/:id`, `GET /me/member-discovery/*` | `/list/*` catalog routes, per-layout duplicate reads |
| **Discovery read-model** (`explore-map-*`, overlay, engagement wire) | `projection`, `presentation`, `mapPeekActions` / `mapPeekStrips` (L0 engagement on pins) | `listExplorer`, component filenames, tab chrome |
| **Core stores / domain** | `activities`, `locations`, `activity_requests`, `hostUserId` | Trip/listing/thumbnail as types or endpoints |
| **FE** | Explore · Trips · Venues · Crews (copy); browse cards in `src/list/browse/*` (`TripBrowseCard`, `VenueBrowseCard`, …); shell chrome may stay `ListExplorer*` until renamed | New `exploreApi.listExplorer*` clients; `*ListingCard` component names |

**Guards:** `apps/api/tests/api-ui-vocabulary-guard.test.ts`, `src/config/apiUiVocabularyGuard.test.ts`.

#### 6.1.2 Browse & peek card composition (do not merge into one mega-card)

**One card VM, composed surfaces.** L1 is always `DiscoveryCardModel` (wire → `buildDiscoveryCardViewModel`). UI is **not** one React component with every field; it is **shared primitives + bucket composers + action slots**.

| Piece | Role | Canonical |
|-------|------|-----------|
| **Copy / meta** | Pure projection from L1 (testable) | `src/list/browse/*Copy.ts`, `browseCardMeta`, `browseCatalogLabels`, `venueBrowseFacts` |
| **L2 frame** | Shared hero · meta · chip rows (list + peek) | `src/discovery/browse/*` — composers stay thin (`TripBrowseCard`, peek bodies) |
| **Media hero** | Cover + type icon; **no** when/where on photo (§6.1.3) | `DiscoveryBrowsePosterBanner` (map peek); list → `DiscoveryBrowseThumbnailPoster` via `DiscoveryBrowseCardHero` |
| **Browse bucket body** | Trips vs venues layout rules | `TripBrowseCard`, `VenueBrowseCard`, `BrowseCompactRow` |
| **Peek shell** | Dismiss, embed vs map summary, routes entity body | `MapPeekShell` + `peek/{activity,place,shop}/*` |
| **Engagement** | Join / wire / directions — policy-driven | `resolveListFeedFooterModel`; render → `DiscoveryCardWireEngagementFooter`, `DiscoveryBrowseListEngagementFooter`, `DiscoveryCardMapPeekEngagementFooter`, `ActivityPeekStandardFooter` |

**Why split CTAs, images, and catalogue lines:** Activity join state and venue wishlist/directions differ by entity and viewer; list thumbnails virtualize hundreds of rows; map peek needs dismiss chrome and bubble layout. Share **poster + meta**, not one `DiscoveryCard` that branches on every prop.

**Parity rule:** Same L1 + same footer resolver as L3 for activities (`listMapPeekEngagementParity`). Venue peek may use `PlacePeekHero` on catalog pins while list uses `DiscoveryBrowsePosterBanner` with venue overlay — entity-specific L2 is allowed; duplicate copy logic is not.

#### 6.1.3 Discovery card contract (map peek + list browse)

**Product job (L2):** One **decision card** per map pin or list row — answer *what is this, is it for me, who runs it, what do I do next* in a few seconds. **Map peek** and **list browse** are the **same contract**, **different presentation** (bubble vs thumbnail/row). **Entity detail (L3)** proves and deepens; it does not repeat the card’s job.

**Do not treat peek as a mini detail page.** Scroll-heavy peek = users lost before they tap Details.

| Presentation | Surface | Shell / composer | Density |
|--------------|---------|------------------|---------|
| **P-A Map peek** | `/discover` pin bubble | `ActivityPeekCard` / `PlacePeekCard` → `MapPeekShell` | Tight; footer always visible; max ~40% viewport |
| **P-B List thumb** | `/discover/sessions` activities · places | `TripBrowseCard`, `VenueBrowseCard` | Same slots; body under hero; virtualized |
| **P-C List row** | `/discover` list column · compact bucket | `ExploreListRow`, `BrowseCompactRow` | Same slots; single row where possible |

**L1 input:** `DiscoveryCardModel` only (`buildDiscoveryCardViewModel`). **No second card VM** for list vs map. Presentation differences are layout/chrome only (§6.1.2).

##### Activity card — slots (order fixed)

| Slot | User question | Required | Cap | P-A peek | P-B list | L3 detail owns |
|------|---------------|----------|-----|----------|----------|----------------|
| **S1 Media** | What kind of outing? | Cover + type icon; optional corner pill (price / sold out) | **3:2** hero | Banner in bubble | Thumbnail poster (`aspect-[3/2]`) | Full gallery |
| **S2 Identity** | What is it? | Title (+ tappable → L3) | 1–2 lines | `MapPeekBrowseTitle` / headline | Card title | H1 + full description |
| **S3 Schedule / place** | When & where? | **One muted meta line under title:** when · place tail · price/spots (not on photo) | 1 line | `DiscoveryBrowseCardMetaLine` | Same meta resolver as list | Full schedule, meeting point map |
| **S4 Policy** | Am I allowed / is it a fit? | Audience & rules chips | **≤5 on L1** · **≤3 visible on L2** | Shared middle / published body | `DiscoveryBrowseCardChipRow` | Full requirements text |
| **S5 Hosted by** | Who do I trust? | Label **Hosted by** (or **Tour operator**) · avatar · name · **trust line** (verified host/business, guide count) — **not** “view profile” as the trust message | 1 block | Compact row in `ActivityPeekBody`; optional strip when not compact | `DiscoveryCardHostedByRow` (`layout="inline"` on list) | Host section, reviews, guides roster |
| **S6 Logistics hook** | How do I get there / ride? | **One** of: linked rideshare affordance · inherited place access line (parking · 4x4 · toilet) | 1 row | `ActivityPeekLinkedTransport` + optional place projection | **Carpool link row in body** (not on photo); place logistics ≤2 chips | Transport tab, parking map, facility pins |
| **S7 Join state** | Where am I in the flow? | Joined / Pending / spots (when changes CTA) | chips only | `ActivityPeekBody` status chips | `BrowseActivityStatusChips` | Participation, chat gates |
| **S8 Engagement** | What’s my next step? | Primary join/wire + Details | 1 footer | `ActivityPeekStandardFooter` | `DiscoveryBrowseListEngagementFooter` / wire footer | Sticky footer + full tab layout |

**S4 source of truth:** `enrichExploreActivityRequirementBadges(activity.requirements, …)` on L1 (`discoveryCardModel`). List browse must not invent a parallel policy vocabulary (align `listFeedPosterStandard` with the same extractor over time).

**S6 place inheritance:** When `activity.locationId` / `locationCard` exists, at most **two** logistics chips on the card (e.g. parking · toilet · sedan/4x4) from `venueBrowseFacts` — not a facility directory. **Nearby shops/facilities** = **map pins** + L3 **Nearby facilities** on place detail, not prose on the activity card.

##### Place / facility / shop cards — slots (abbreviated)

| Entity | Core job | Required slots | Card cap | L3 owns |
|--------|----------|----------------|----------|---------|
| **Place** (trail/camp) | Worth planning? | S1 hero · S2 name · S3 **breadcrumb tail** (`area · destination` from `geoRef` / catalog) · S4 kind + access facts · Plan trip + Details | **≤3 fact chips on L2** (full set on L3) | Maps, amenities, scheduled activities, nearby facilities list |
| **Facility** | Can I use this amenity? | S1 pin · S2 label · Directions + facility page | 2 CTAs | Condition reports, full amenity detail |
| **Shop** | Relevant gear? | S1 hero · S2 name · region · wishlist/follow · Details | minimal | Catalog, hours, contact |

##### Parity rules (enforce in code)

1. **Same L1** → map peek and list row show the **same** policy chips and **same** hosted-by trust line for a given `card.id` (modulo Pro entitlements hiding roster).
2. **Same engagement policy** as L3 for activities (`resolveActivityEngagementPolicy`, `mapPeekActions`, `ActivityPeekStandardFooter` ↔ detail footer).
3. **Copy resolvers live outside composers** — `*BrowseCardCopy`, `discoveryHostTrustPresentation`, `venueBrowseFacts`, `listFeedFooterActions`; composers only layout.
4. **Forbidden on L2:** participant walls, long descriptions, parking maps, “shops nearby” lists, GPS travel distance chips, duplicate mega-card components.

**Guards (orientation):** `mapPeekNaming.test.ts`, `listBrowseNamingGuard.test.ts`, `activityDetailAcceptance.test.ts`, `mapDetailEngagementParity` · **Nav summary:** [`NAVIGATION.md`](./NAVIGATION.md) § Explore map pin summaries → this section.

### 6.2 Frontend surface architecture (system methodology)

**Purpose:** One **object-centric** stack (wire → projection → shell → page composer) across **all** user-facing families — not only map peek and entity detail.

#### 6.2.0 Consumer UI platform (five layers + route chrome)

Separate **product IA** (hub, Plans — `NAVIGATION.md`) from **route chrome** (how the route is framed). Code: `src/consumer/chrome/routeChrome.ts` → `resolveRouteChrome(pathname)` → `RouteChromeKind` (`tabRoot` · `tabCompanion` · `stackPush` · `stackChild` · `entityDetail` · `chromeHidden` · `workspace` · `marketing`). **Stack push** (`/calendar`, `/member/:id`) uses `StackScreen` + `StackScreenHeader` — no bottom tab bar. In-route sheets/dialogs are overlays, not chrome kinds.

| Layer | Owns | Location (target) |
|-------|------|-------------------|
| Tokens | canvas, type, space, detail | `src/consumer/tokens` (`canvas.ts`, `type.ts`, `space.ts`, `detail.ts`) |
| Primitives | button, card, empty, sheet frame | `src/consumer/primitives` (`AppButton`, `ConsumerCard`, `ConsumerEmpty`, `ConsumerCloseButton`, `ConsumerSheetFrame`) |
| Objects | outing, person, place row VMs | `src/consumer/objects` (`OutingRow`, `outingRowFromActivity`, `PersonIdentity`, `PeopleHubRow`, `PlaceRow`, `placeRowFromPlace`); discovery L1 for map/list |
| Sections | ordered blocks on a screen | domain folders (`plan/`, `member/`) |
| Page | thin route → screen hook → template | `src/pages/*`, `use*Screen` hooks |

**Exemplars:** `/calendar` — `useCalendarScreen` · `StackScreen`. `/member/:id` — `useMemberProfileScreen` · `StackScreen`. Person header — `PersonIdentity` (hub + persona). Crew lists — `PeopleHubRow` (browse · matchingList · hub). Place lists — `PlaceRow` (list · pick · detail). Cards / empties — `ConsumerCard` · `ConsumerEmpty`. Consumer action sheets (invite, share, manage, wishlist pick, guest-join, publish-success) — `ConsumerBottomSheet` (`ConsumerSheetFrame` + `header="closeOnly"` when children own the headline). Entity detail — `MobileDetailShell` / `MobileDetailScrollShell` (mint canvas token on banner shells). Map compose / pin peek stay on `ExploreResponsiveSheet`. Guard: `consumerUiArchitectureGuard.test.ts`. Program debt: **C30** (below).

#### 6.2.1 Surface families (layout chrome)

| Family | Routes (anchor) | Shell / layout | Uses L1–L3 discovery stack? |
|--------|-----------------|----------------|----------------------------|
| **Marketing & auth** | `/`, sign-in, `/welcome` | Marketing layout · guest rules on `/` | No — CTAs hand off to `/home` or `/discover` |
| **Member Home** | `/home` | `src/home` intent hub in ProductShell — Discover | No — navigates into discovery |
| **Discovery shell** | `/discover`, `/discover/sessions`, … | `ExploreExperience` + map stage; `ListDiscoveryExperience` explorer | **L1–L2** on pins; list explorer → L3; not L3 on the map |
| **Personal hub** | `/profile`, `/settings/*` | `ConsumerShell` + app settings stack | Launcher only — not a second browse home |
| **Plan & commitments** | `/plan` | `ConsumerShell` — Coming soon, then plan tabs | Embeds manage sheets; may deep-link L3 |
| **Communication** | `/chat`, `/messages`, `/groups` | Tab chrome / inbox | No peek; people **names** link to `/member` or storefront |
| **Entity detail (L3)** | `/activity`, place URLs, `/area`, `/publisher/:publisherId`, `/member` | `MobileDetailShell` / `EntityPublicDetailShell` | L3 — parity with L2 via `resolvePeekDetailAccess` |
| **Member & participation matching browse** | `/member/:id`, `/matching` | **`StackScreen`** (`/member/:id`, stack push) · `MatchingListExplorer` | **People rows** = `memberBrowseRowModel` / participation-matching VM; fixed intents = availability L1 |
| **Operator desk** | operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*` | `WorkspaceLayout` (operator) + `PublishingContext` | Preview may embed consumer L3 — **manage** is separate |
| **Platform admin** | **`admin.*`** host-relative paths; HTTP `/api/platform-ops/*` | `WorkspaceLayout` (admin) + `PLATFORM_OPS_LINKS` | **Never** reuse `MapPeekShell` or consumer detail footers |

#### 6.2.2 Profile & publisher identity matrix

One **person account**; **one consumer profile page** (`/member/:userId` — `MemberProfile` / `MemberProfileView`). `/people`, participation matching browse, host rows, and chat link here; browse **lens** is query only (`memberProfilePath(…, { lens })`). Full lens × audience table: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §3.2.2. Capabilities (`GET /me/status` → `publish`) gate **organize/workspace** — not profile read ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md)).

| Viewer intent | Canonical route | Primary module | `viewerAccess` / policy |
|---------------|-----------------|----------------|-------------------------|
| **Self** | `/profile`, `/profile/edit` | `Profile*` | N/A (authenticated `/me/*`) |
| **Another member** | `/member/:userId` | `MemberProfile` | `resolveProfileViewerAccess` on `GET /member/:userId/profile` |
| **Discover directory** | Same + `discover=1` / `lens: discover` | `MemberProfile` | Public visibility + discovery quota (Pro unlimited) |
| **Friends / Going** | Same + `lens: friends` (optional) | `MemberProfile` | `accepted_friend` → full exposure |
| **Available tab** | Same + `lens: available` (optional) | `MemberProfile` | Signed-in → public card at minimum |
| **Host / Looking for** | Same + `lens: host` (optional) | `MemberProfile` | Participant + host-of-activity levels |
| **Host on activity** | Activity Plan tab **host row** | `ActivityDetail*` publisher strip | Link **person** (`/member`) vs **operator brand** (`/publisher/:publisherId`) via `resolveActivityPublisherProfilePath` |
| **Individual Pro** | `/member/:userId` | `MemberProfile` | Same person card + Pro membership — no `/guide` storefront |
| **Agency / partner** | `/publisher/:publisherId`, `/publisher/:publisherId` | Same | Workspace team ≠ consumer friend graph |
| **Operator profile (shop kind)** | `/publisher/:publisherId` | `TenantStorefrontPage` | `operator_workspace` (`GET /publishers/:publisherId`) |
| **Available / roster / directory** | People browse facets `available`, `friends`, `everyone` (`peopleFacet`) | `MatchingBrowseTabContent` | Roster + browse APIs (`member_discovery`); **not** full L3 until tap through |
| **Owner preview** | Eye from profile / console | Consumer L3 with `preview` / manage affordances | Same wire as public; extra actions only in workspace |

**Target:** One **member browse row** projection (directory / availability / network roster) shared by `CrewsBrowsePanel` and list `listCat=people` — distinct from **`DiscoveryCardModel`** (map catalog entities). Keep **member** for person ids and profile routes; **people** for the browse surface name only.

#### 6.2.3 Discovery projections (one catalog, many lenses)

**Server:** `GET /catalog` (+ query filters) is the default catalog; people directory and rosters compose from **`member_discovery`** + map read ([§3.2](./SYSTEM_COHERENCE.md#32-browse--member-people-vs-communication-do-not-conflate)).

**Client — same filter vocabulary everywhere:**

| Projection | Entry | Row/card builder | Deep link |
|------------|-------|------------------|-----------|
| Map pins | `/discover` | L1 `buildDiscoveryCardViewModel` → L2 peek | `pin=` / selection |
| List explorer | `/discover/sessions`, … | Same L1 → thumbnails / list / calendar | Entity routes (back to segment list URL) |
| Header search | Explore search modal | `exploreItemSearch` taxonomy | Entity or filtered explore |
| People browse — available | `peopleFacet=available` (+ `open=` sub-lens) | Availability + fixed intent catalog VM | `memberProfilePath(id, { lens: 'available' })` |
| People browse — friends | `peopleFacet=friends` | Roster / going VM | `/member`, message |
| People browse — everyone | `peopleFacet=everyone` | Directory VM | Discover quota on profile open |

**URL sync:** `explorePath()` ↔ `listDiscoveryPath()` ↔ `exploreBrowseUrlSync` / hydrate — do not add parallel query dialects per surface ([`NAVIGATION.md`](./NAVIGATION.md) § Explore URLs).

#### 6.2.4 L0–L3 by bounded context (extension of §6.1)

| Context | L1 (card VM) | L2 (peek / row) | L3 (detail composer) |
|---------|--------------|-----------------|----------------------|
| Activity (hosted) | `discoveryCardModel` | `peek/activity/*` | Kind **page composers** (`*ActivityDetailPage` → shell) — **not** one `ActivityDetailBody` with kind `if` chains |
| Place | L1 place slice | `peek/place/*` (`PlacePeekHero`, `PlacePeekBody`, …) | `buildPlaceDetailPageModel` → `PlaceDetailPage` → `PlaceDetailPageShell` → `PlaceDetailSections` |
| Destination | **Not a pin** — `destinationId` / slug on Place/Facility (and activity via place) | Hub chrome / `peek/destination/*` (hub page only — do not emit `source: area` on the map) | `DestinationDetailPage` sections/tabs |
| Operator storefront map pin | L1 `source: shop` | `OperatorMapPinPeekActions` → `PeekDetailLink` | `TenantStorefrontPage` (`/publisher/:publisherId`) |
| Member (browse) | `memberPeople*` row VM | Optional mini-card in people panel | `MemberProfile` |
| Tenant storefront | Org list cards (browse) | — | `OrganisationPublicProfile` |

#### 6.2.4.1 Shared L3 kind pattern (activity + place)

One methodology for catalog **detail templates** — not one URL for every entity:

| Step | Activity (`/activity/:id`) | Place (`/trail` · `/camp` · `/venue`) |
|------|----------------------------|----------------------------------------|
| Route loader | `ActivityDetail.tsx` (wire, modals, SEO) | `PlaceDetailPage.tsx` |
| Kind key | `ActivityDetailKind` from `activityType` | `PlaceDetailKind` from route wrapper |
| Kind route file | `*ActivityDetailPage` → `ActivityDetailPageShell` | `*PlaceDetailPage` → `PlaceDetailPageShell` |
| L1 | `buildActivityDetailPageModel` | `buildPlaceDetailPageModel` |
| Public body | `ActivityDetailSections` (peek L1 card) | `PlaceDetailSections` (peek-native hero parity) |
| **Presentation wire** | `GET /activities/:id` → `presentation.sections` (+ `engagement`, `mapPeekActions` via `viewerAccess`) | Place: catalog fields on `GET /places/:id` (no `sections` wire yet — page sections local) |
| Kind-specific facts / plan | `*ActivityDetailPlanSections` → `ActivityDetailBody` (hiking / camping / rideshare / other) | `PlaceDetailKindFacts` + shared scroll (`PlaceDetailSections`); contribute preview still uses `PlaceDetailTabs` |
| Shared core | `ActivityDetailView` + `MobileDetailShell` | `MobileDetailShell` via `PlaceDetailSections` |

Host preview (`previewMode`) and `ActivityManageSheet` (`isEmbedded: true`) use `ActivityDetailView` with the same `presentation.sections` and `footerByTab`. They skip `ActivityDetailByKind`.

#### 6.2.5 Cross-cutting kits (one implementation per concern)

| Concern | Canonical location | Surfaces |
|---------|-------------------|----------|
| Guest sign-in / browse gate | `guestBrowseGate*`, `ActivityDetailGuestGate`, `ExploreGuestJoinSheet` | Peek details, L3, people tabs (non-public) |
| Join / RSVP / request | `useActivityJoinFlow`, wire footers | L2 actions, L3 footers, Plan manage |
| `viewerAccess` → UI | `mapViewerAccessToUi`, `resolvePeekDetailAccess` | L2–L3 parity guards |
| Participation modals | Activity manage / invite sheets | Explore host on map, L3, operator desk Bookings (`/workspace/commitments`) |
| **Location pick (write)** | `CreatePlacePicker` + `CreatePlacePickerOverlay` + `CreateMapEntryRow` (`src/explore/create/interactions/`) | FAB Host / Seek / Add, participant intent, Pro application — **not** admin `MapPinPicker` |
| **Compose wizard frame** | `CreateWizardShell` + `CreateWizardStepChrome` · step modules in `createWizard/` `addWizard/` | FAB Host / Add / Facility — map session first, then sheet |

#### 6.2.6 Admin & operator (out of consumer methodology)

- **Platform ops (`admin.*` + `/platform-ops/*`):** CRUD tables, moderation queues, metrics — `platformOpsDomainApi` + `WorkspaceLayout` (admin). Does **not** adopt discovery card VM or entity tab footers; may link **out** to consumer URLs for inspection only.
- **Operator desk (operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)):** Tenant-scoped publishing — `WorkspaceLayout` (operator), `PublishingContext`, join request queue, activity forms. HTTP stays `/workspace/*`. **Host** on the map remains consumer shell; shared **publish payload** (`sessionPublishPayload.ts`) is the cross-surface write contract.

**Program:** **S13** (§8) — implementation waves; activity kind page split is **S13d**, not a standalone architecture.

---

## 7. Incoherence register (honest debt)

Track consolidation here; sub-roadmaps link out but **this table is the system-wide backlog**.

| ID | Symptom | Why it hurts | Target state | Tracker |
|----|---------|--------------|--------------|---------|
| **C1** | Three permission notions (`UserRole`, `HostStatusDTO`, tenant middleware) | Wrong gates in UI; workspace confused with Host | Roles = shell; **`GET /me/status`** / `MemberStatusDTO` = product; tenant header = **`x-tenant-id`** on **`/workspace/*`** | [`MEMBER_MODEL.md`](./MEMBER_MODEL.md), `host-member-model.mdc`, `hostMemberGuard.test.ts` (no `isHostRole` in product gates) |
| **C2** | Organisation/Host naming mix in UI | New code uses wrong copy or imports | `Host*` + `Activity*` for publish/roster; `Organisation*` only for tenant storefront wire; host user copy | §8.8 (this doc) P2 · [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Organisation in filenames |
| **C3** | ~~Large `host.ts` / `platformOps.ts` monoliths~~ | — | **Mitigated (Oct 2026):** host + platform-ops mount shells with `register*` registrars | §8.8 (this doc) P2 |
| **C4** | Parallel place detail pages (`Trail` / `Camp` / `Event`) | Duplicate SEO/loading patterns | `PlaceDetailCore` + thin kind wrappers (`placeDetailCore.test.ts`) | **R3 done** — routes unchanged for SEO |
| **C5** | `components/activities/*` modals vs explore wizards | Two create UX paths | Explore compose only for consumer create | Mostly done — audit `components/activities` |
| **C6** | Shop = `tenant` + `merchant_profile` | Two writes for one brand | **Mitigated:** one desk HTTP `PATCH /workspace/tenant-profile`; shop brand dual-write internal in `shop-store` | [`DOMAIN.md`](./DOMAIN.md) |
| **C7** | Premium location unlock + old membership page | Legacy freemium copy vs north star | Product TBD | [`NORTHSTAR.md`](./NORTHSTAR.md) |
| **C8** | `/community`, `/membership` routes | Secondary surfaces vs explore-first IA | Retired — no SPA or nginx rewrite. Club detail is `/clubs/:slug`; discover clubs via `/matching` | [`NAVIGATION.md`](./NAVIGATION.md) |
| **C9** | Notification + privacy matrix incomplete | Rare group/private actor QA | API `notification-actor-label`; FE `notificationConsumerGuard` + `notificationRouting.test`; API route side effects → `scheduleSideEffect` / `scheduleNotification` | **Eng done (Oct 2026)** — manual QA for edge notification kinds |
| **C10** | 100+ markdown files, multiple “plans” | Agents read wrong doc | **Tier 1** only for truth; experiment cap + stubs (**C27**, §8) | [`DOCS_GOVERNANCE.md`](./DOCS_GOVERNANCE.md) |
| **C11** | Long flat `api.*` surface | Wrong facade | Domain modules in `src/api/domains/*` | [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §10–12 |
| **C12** | Notification meta dialects | Routing sprawl | `NotificationMeta` + `actorUserId` | §11 |
| **C13** | Many `*Routing.ts` helpers | Import confusion | `routingCatalog` + `inferNotificationPath` | §10 |
| **C14** | Doc corpus duplication | Contradictory terms | **Update Tier-1 only** — [`DOCS_GOVERNANCE.md`](./DOCS_GOVERNANCE.md) | |
| **C15** | Friend vocabulary | Fake entity ids | User ids only | [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Naming vocabulary |
| **C16** | ~~Parallel detail policy~~ | — | **Mitigated (Oct 2026):** API `viewerAccess`, map enrich, `mapViewerAccessToUi`; FE shim is wire-only | [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §15 |
| **C17** | Discovery card projection sprawl | Optional API `DiscoveryCardProjection` on map wire | `src/discovery` VM + `buildDiscoveryEnrichedCard`; detail wire footers (`activityDetailAcceptance` AD-PRES-02, R6) | **R1 + R6 done (FE)** — slim map DTO promotion is R5 ops |
| **C18** | `ExploreExperience` orchestration hub | Was ~900 LOC monolith | Shell hooks + `exploreBrowseUrlSync` / `exploreBrowseUrlHydrate` / apply-handlers + selection sub-hooks | **R2 done** — wiring & browse URL hook under guard budgets; public browse/selection contracts unchanged |
| **C19** | Global explore map blob | Full fetch on `/list`; discover uses viewport bbox | `BrowseGeoScope` in `browse-listing-visibility` — wire `countryCode`, `geoPath`, `bbox` — [`operations/EXPLORE_MAP_RUNBOOK.md`](./operations/EXPLORE_MAP_RUNBOOK.md) § bbox | **R5 shipped** — no env-gated bbox flags |
| **C20** | Find-as-activity **read** paths (closed) | leftover `demand:` pin ids | Hosted activity pins + `source: availability`; pin hygiene | **R4 done** — leftover `demand:` dual-read dropped |
| **C21** | **Surface/role prefixes in shared components** (`Host*`, `Explore*`, `Plan*` outside owning folders; Host→Organizer synonym renames) | Same mistake as C2; blocks reuse and coherent refactors | Module names = bounded context; props = neutral ids; copy in labels/`workspaceVocabulary` | [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §13 · §8.8 (this doc) P5 · `moduleNamingGuard.test.ts` |
| **C22** | **Find vs Organize split in UI** (legacy host-manage peek, `participantIntentId` publish paths, transport vs `link-activity`) | Same map activity, different chrome and wrong transport link | **S12** in [`CREATE_FLOW.md`](./CREATE_FLOW.md) — one host peek; parent `linkToParentActivityId` for transport | **S12 done** |
| **C23** | ~~**Activity L3 monolith**~~ | — | **Done (S13-W7)** — thin `ActivityDetailBody` + `ActivityDetailPlanColumn` / `ActivityDetailSidebarColumn`; kind `planSections` on plan column | **S13-W7** |
| **C24** | **People surfaces split** (`CrewsBrowsePanel`, `ListDiscoveryExperience`, `friends`, activity host row) without shared people card VM | Inconsistent roster masks, duplicate friend CTAs | `memberBrowseRowModel` + one `MatchingBrowseTabContent` — §6.2.2 | **S13-W3 done** |
| **C25** | ~~Admin / platform_ops FE roots under-documented~~ | — | **Done (S13-W9)** — `NAVIGATION.md` admin table, `platformOpsSurfacesAcceptance`, manifest `feRoots` | **S13-W9** |
| **C26** | Catalog POI model flat (`locations` + `place-kind` amenities); area-wide “nearby facilities”; FAB **Create session·Add place·Demand signal** (retired **Host·Find crew·Add on map**); `?create=` (`offering` \| `place` \| `intent`); contribute/submit/registry jargon split | Wrong trail amenities; organize picker pollution; duplicate shop semantics (member pin vs operator storefront) | **Place** + **Facility** entities; catalog queries; `viewerAccess` on places; create wire offering/place/intent only | **Done** — leftover `submittedById` copies to `registeredByUserId` on API boot |
| **C27** | ~~**Doc corpus sprawl**~~ | — | **Mitigated** — `experiment/README` only; no extra plan markdown | [`DOCS_GOVERNANCE.md`](./DOCS_GOVERNANCE.md) · `verify:docs` |
| **C28** | **Multi-quarter refactor without program spine** | Half-migrations, lost context mid-flight | **`scripts/governance/platform-governance.json`** + §8.6 phase gates; manifest + migration IDs; strangler rules | §8 + `platform-governance.json` |
| **C29** | ~~**Write-surface UI lag**~~ | — | **Done (S14-W5)** — location kit, compose shell, pillar steps, Host bodies, UAE destination modes | **S14** §8.3.6 |
| **C30** | Consumer UI built per feature (pages as design system; hub/overlay naming) | Inconsistent rows, sheets, chrome; agents invent shells | **Horizon A–G** — `src/consumer/*`, `resolveRouteChrome`, `StackScreen`, object composers, screen hooks | §6.2.0 · `consumerUiArchitectureGuard.test.ts` |
| **C31** | ~~**Neutral engine strangler incomplete**~~ | — | **Done (Dec 2026):** **MIG-NEUTRAL-CORE-2026** closed; §8.8.8 enforced by `neutralCoreAlignmentGuard` | **NEC** · `platform-domain` ACL |
| **C32** | ~~**Product bleed into foundation**~~ (UAE Trail nouns in neutral modules; NEC closed before shell neutralization) | — | **Mitigated (Dec 2026):** **PAK-Core** closed — PAK-GRAPH, loop contract, operator core/product split, vertical smoke (`verify:domain:journey`) | **PAK** · §8.8.9 · **PAK-Plus** → **C30** |

**Not debt (intentional):** Mongo `locations` collection name (wire **Place**); `x-tenant-id` header; `getOperatorPublicProfile` for **storefront** — not activity roster. Retired pathnames are not rewritten (no nginx 301s, no canonicalize tables). `PlaceDetailPage` may **`Navigate`** when API kind disagrees with URL segment (`/venue` vs hiking place) — data fix, not a redirect hub.

---

## 8. Catalog, routing, and platform defaults

**Truth order:** `wire-lexicon.ts` → `bounded-context-manifest.json` → guard tests → running code → factual Tier-1 deltas only ([`DOCS_GOVERNANCE.md`](./DOCS_GOVERNANCE.md)).

Do **not** recreate phase tables, PR checklists, or delivery JSON. Staging smoke: bbox env flags, `s10f:ops:print-routes`, **P5** SLO — [`PRE_DEPLOY_CHECKLIST.md`](./PRE_DEPLOY_CHECKLIST.md).

| Need | Read |
|------|------|
| Placement & surfaces | **§3**, **§6** (this file) |
| Catalog / compose | [`CREATE_FLOW.md`](./CREATE_FLOW.md), **§8.4.9** below |
| Routing canon | **§8.7** |
| Vocabulary | `upl-glossary.ts`, `wire-lexicon.ts` |
| Ship | `PRE_DEPLOY_CHECKLIST.md` |

**Machine state (regenerated, not step history):** [`platform-governance.json`](../scripts/governance/platform-governance.json) (ops gates), `npm run shim:baseline` → `shim-burn-down-baseline.json`, `discovery-import-audit.json`. **No** closed MIG archive JSON.

### 8.4 Catalog & publishing (**C26**)

**Status:** **Shipped.** Place + Facility catalog; member-status nested `publish` only.  
**Read:** this §8.4 + [`CREATE_FLOW.md`](./CREATE_FLOW.md) + [`DOMAIN.md`](./DOMAIN.md) § **What · Where · Who · How** + Place · Facility · Shop layers + [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §1.7.

#### 8.4.1 Architecture snapshot (agreed)

**Lens:** **What** = Activity · **Where** = Destination (hub) / Place / Facility · **Who** = Person / Host / Operator · **How** = participate (**context only** — gates, join/RSVP; not a fourth entity) — [`DOMAIN.md`](./DOMAIN.md). Never “destination place”; trails and camps **are** Places.

| Layer | Decision |
|-------|----------|
| **North star** | People + plans + outdoors together — catalog supports *where* and *comfort*; activities support *who + when* ([`NORTHSTAR.md`](./NORTHSTAR.md)). |
| **Auth actor** | One **person** (`users`); capabilities `GET /me/status`; **operator** = tenant-scoped **workspace HTTP** (guide, agency, shop, partner, hospitality) — not a separate login entity ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md)). |
| **Place** | Trail, camp, venue, outdoor spot (**place kind**). Storage: `locations` (place rows after CPC). Host registry picks **places only**. |
| **Facility** | **Amenity** POI (toilet, rest_area, parking, …; member **outdoor_shop** pin ≠ operator shop). Storage: **`facilities` collection**. Optional **`parentPlaceId`** (rest stop on a trail); required **`destinationId`**. |
| **Activity** | Scheduled outing; `activityMode: hosted` only (new writes).| **Host** | **Demand signal** = **`member_availability`** fixed slots · **Host** on explore FAB (no separate legacy **Find** menu). |
| **Destination** | Curated outdoor hub (not a map pin); places and facilities link via **`destinationId`**; activity geography via `activity.locationId → place.destinationId` only (no `activity.destinationId` on write). |
| **Shop operators** | Pro tenant + `/publisher/:publisherId` + operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`) — **not** FAB **Add → Shops** (`add.place.shop` community **place**). No product catalog or shop checkout HTTP. |
| **Add / submit** | **Not** an API or table — **provenance** `registeredByUserId` (leftover `submittedById` copies on API boot) on place/facility rows. |
| **Registry** | **Named catalog queries** — `GET /places/catalog` (places), `GET /facilities/catalog` — not separate Mongo “registry” collections. |
| **Lifecycle (catalog)** | **Moderation** (`pending` \| `approved` \| `rejected` \| `suspended`) + **publication** (`listed` \| `unlisted` \| `anchor_only`) — migrate from `LocationStatus` + `registryListed`. **No member-facing draft editor** — profile **submissions** + pending copy. |
| **Policy** | Parity with activities: `viewerAccess` + `allowedActions[]` + `presentation` on **place** and **facility** GET (and peek). |
| **FAB (UI)** | **Create session** · **Add place** · **Demand signal** (`signal=free`, per map/list tab). Bottom nav **My Plans** = **`/plan`** (commitments hub — not FAB). |
| **Create (wire)** | `activity:*` \| `place:*` emit; person calendar `signal=free`; leftover `offering`/`intent`/`host`/`seek`/`add` rejected ([`CREATE_FLOW.md`](./CREATE_FLOW.md)). |
| **URLs (target)** | `/place/:id` (all place sites); `/venue/:id` (event PlaceKind); `/facility/:id`; `/profile/submissions`. Retired `/trail` · `/camp` · `/event` aliases are not rewritten. |

#### 8.4.2 Geography (why Facility is separate)

```text
Destination (curated destinationId) — parallel to Geo; not a pin
  ├── Place: Trail X                    ← where; host anchor
  │     └── Facility (parentPlaceId=X)  ← rest @ km 3, toilet @ trailhead
  ├── Place: Camp Y
  ├── Place: Spot / event venue
  ├── Place: Shop (community pin)
  └── Facility (parentPlaceId=null)     ← destination-scoped gas, etc.

Geo tree (geoRef on coords): country → state → area (city) → optional L4 locality (storage kind: venue). Search and Want to go walk this graph for nearby areas when a typed city/area has no exact catalog hit (`src/geo/geoGraphNearby.ts`) — they do not dump the whole UAE.
```

**Retire:** facility queries that only matched **destination siblings** — **CPC-3** queries **`parentPlaceId`** first. **Graph model:** [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §12.1.0.

#### 8.4.3 Shop — three layers (do not merge)

| Layer | Who | Surface |
|-------|-----|---------|
| **A** Community map pin | Member Add → facility `outdoor_shop` | Map peek (`CatalogProfileExposure: peek`) |
| **B** Catalog place | Admin / import | Claim path toward Pro |
| **C** Operator shop | Pro tenant | `/publisher/:publisherId`, operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`), `Consumer EntityKind.publisher` on detail shell |

#### 8.4.4 Terminology — retire vs use

| Retire (new code & copy) | Use instead |
|--------------------------|-------------|
| FAB **Find** / **Organize** (legacy) || **Host** | **Demand signal** (fixed) / **Host** |
| FAB **Add** (legacy) | **Add on map** |
| Bottom nav **Plan** (word) | **My Plans** tab **`/plan`** only — not FAB |
| **contribute** modules / API noun | **place submit**, **facility submit**, `registeredByUserId` |
| Facility as `PlaceKind` on place rows | `FacilityKind` on `facilities` collection |
| `submitUserLocation` / `/me/locations` (new call sites) | `submitUserPlace` / `/me/places`, `POST /me/facilities` |
| **Map contributions** (target) | **Your submissions** / `/profile/submissions` |
| Separate “contribute API” | Same catalog write paths + moderation |

#### 8.4.5 Locked decisions (architecture review)

| ID | Decision |
|----|----------|
| D1 | Facilities in **`facilities` collection** |
| D2 | Member gear pin = **facility `outdoor_shop`**, not `EntityKind.shop` |
| D3 | `parentPlaceId` when amenity belongs to a trail; optional for destination-only amenities |
| D4 | Trail detail amenities: query **`parentPlaceId`**, not destination siblings only |
| D5 | Operator = **desk identity** (any `PublishingProfileKind`); SPA **operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)**; tenant lifecycle HTTP **`/workspace/*`** + `x-tenant-id` (single mount; no `/publishing` alias) |
| D6 | Pending catalog UX: **submissions list**, no public draft URL for unlisted rows |
| D7 | Cutover: optional `CATALOG_V2` read flag → single deploy → redirects **CPC-6** |
| D8 | **Storefront + optional site anchor:** every business tenant may link **zero or one** primary map anchor (`placeId` / `facilityId`, `destinationId` on geo rows) — shop, agency office, hotel, partner venue; never “shop-only” pin logic in supply APIs |
| D9 | **Compose ≠ workspace:** `?create=` is ephemeral create UX on discovery surfaces; **workspace** is ongoing tenant CRUD (activities, requests, team, storefront fields) — not a subset/superset relationship |
| D10 | **One brand-operator URL; kind is template axis:** `/publisher/:publisherId` + `PublishingProfileKind` (vertical labels); **one** workspace module registry + desk + `GET /publishers/:publisherId` |
| F1–F6 | FAB **Create session · Add place · Demand signal**; compose wire `activity` \| `place` \| `signal=free` ([`CREATE_FLOW.md`](./CREATE_FLOW.md)) |


#### 8.4.6 Catalog status

Catalog HTTP and submit paths shipped. Gate: `npm run verify:system` · `cpc-terminology-guard` · `catalog-http-surface-guard`.

#### 8.4.9 Alignment map (anti-drift)

**Rule:** Product says **Add on map**; code and HTTP say **catalog** + **submit**. Leftover `contribute:place:*` compose tokens are not accepted.

| Concern | Read (catalog) | Write (submit) | Provenance | Do **not** add |
|---------|----------------|----------------|------------|----------------|
| **Place** | `GET /places/catalog` · `GET /places/:id` | `POST /me/places` · operator place submit | `registeredByUserId` | `/contribute`, `contributeApi`, `submitUserLocation` (new) |
| **Facility** | `GET /facilities/catalog` · `GET /facilities/:id` | `POST /me/facilities` · `POST/PATCH /platform-ops/facilities` | same | Facility rows as primary `PlaceKind` on `locations` (new) |
| **FAB UI** | — | Wizards call facades below | — | Server modules named `*Contribute*` |

**Frontend facades (canonical):**

| Facade | Role |
|--------|------|
| `src/api/domains/placeCatalogClient.ts` | `fetchPlaceCatalog` → `/places/catalog` |
| `src/api/domains/facilities.ts` | facility catalog HTTP + admin |
| `src/platform/placeGraphWriteClient.ts` | `submitPlaceGraphRow`, `submitPlaceGraphFacilityRow` (member + workspace scope) |
| `src/hooks/memberCatalogSubmitClientApi.ts` | `fetchMyPlaceSubmissions` (reads only) |
| `src/hooks/placeCatalogReadsClientApi.ts` | picker/list reads |

Legacy shim (one release, no new imports): `placeRegistry.ts`. `placeCatalogApi.ts` removed — use `memberCatalogSubmitClientApi` / `placeCatalogReadsClientApi`.

**API services (canonical):**

| Service | Role |
|---------|------|
| `services/place-catalog.ts` | `buildPlaceCatalog` |
| `services/place-registry.ts` | organize picker merge (transitional name; calls catalog builders) |
| `services/location-submit.ts` | `buildPlaceSubmitPayload` |
| `services/facility-submit.ts` | `buildFacilitySubmitInput` |
| `services/catalog-submit-notifications.ts` | admin notify on catalog submit |

**Route registrars (`registerMe*`, `registerPublic*`, `registerPlatformOps*`):** HTTP **mount layer only** (auth + path) — see **§5.1**. Domain logic lives in services + stores — not duplicated “user type” domain modules and **not** a single `registerPlaceRoutes` / `registerFacilityRoutes` that branches on profile. Prefer extending `place-catalog` / `facilities-store` over new `register*Contribute*` files.

| Context | Public read registrar | Member submit registrar | Admin CRUD registrar |
|---------|----------------------|-------------------------|----------------------|
| **places** | `registerPublicPlaceRoutes` | `registerMeSubmittedPlaceRoutes` | `registerPlatformOpsPlaceRoutes` |
| **facilities** | `registerFacilityPublicRoutes` | `registerFacilityMemberRoutes` | `registerFacilityRoutes` |

**Admin UI:** `PlatformOpsPlaces.tsx` is a **catalog console** with `catalogSegment` (`outdoor` \| `facility`); outdoor → `/platform-ops/places`, facility → `/platform-ops/facilities` API.

---

#### 8.4.10 Creation lifecycles — activities vs catalog (Host vs Add on map)

**Not “lifestyle”** — use **lifecycle**: what state the row is in, who transitions it, and what appears on the map.

| FAB branch | Entity | Member “register” (create row) | Member “publish” (go public on map) | Admin / platform |
|------------|--------|----------------------------------|-------------------------------------|------------------|
| **Host** | `activities` (hosted) | `POST /workspace/activities` → **DRAFT** | `POST /workspace/activities/:id/publish` → **PUBLISHED** | Moderation suspend |
| **Demand signal** | `member_availability` | `PUT /me/availability` (open + optional fixed slot) | Fixed slot → explore map `source: availability` when visible | Hide visibility / prune past slots |
| **Add → place** | `locations` (place row) | `POST /me/places` → **DRAFT** + moderation **pending** | **No member publish** — inventory = `/profile/submissions` | Approve → `status: active` + `moderationStatus: approved` + `publicationStatus: listed` (`/platform-ops/places`) |
| **Add → facility** | `facilities` | `POST /me/facilities` → same pending pattern | **No member publish** | `/platform-ops/facilities` (`facilities` only — §5.1) |
| **Host side-effect** | Place **anchor** (not catalog) | `submitPlaceGraphRow` with `activityAnchor` (ACTIVE, **not** registry-listed) | Tied to activity publish, not catalog | — |
| **Operator / admin create** | Place / facility | Admin or operator POST | Admin can create **active** immediately; operator paths use tenant headers | Audit + map cache |

**Do not** mirror hosted **draft + publish** for member catalog submits: §8.4.1 — **no member-facing draft editor**; one wizard submit, then moderation. Vocabulary: **submit** (member) · **approve / list** (admin) · not “publish” in consumer copy for places.

**Frontend pattern (mirror activities, different steps):**

| Layer | Activities (hosting) | Catalog (place / facility) |
|-------|----------------------|----------------------------|
| Wizard UI | `CreateWizardFlow` + `createWizardDraft.ts` + `createKindFlows/` | `CreateAddFlow` + `addFlow.ts` / `addFacilityFlow.ts` |
| Create session shell (map + list) | `src/explore/create/` — `useCreateWizardRoute`, `CreateFlowShell`, `useCreateWizardPrefill` (**not** `useExplore*` on create paths) | same FAB host |
| Orchestrator | `sessionPublish.ts` (`createActivity` → `publishActivity`) | **`publishAddVenue`** → `placeSiteAddWizardSubmit` / **`facilityIntakeCatalogPublish`** → `facilityCatalogSubmit` (facility launcher) — supply chokes `placeSiteCatalogSubmit` / `facilityCatalogSubmit` → `memberCatalogSubmitClientApi` only; **no** second publish call |
| Console edit | `/workspace/activities` drafts | **None** for members — only `/profile/submissions` read + admin queue |
| Pickers | `placeCatalogReadsClientApi` | same |

---

#### 8.4.8 Bounded contexts (target manifest)

| Context id | Responsibility | Storage |
|------------|----------------|---------|
| `places` | Place catalog, place detail | `locations` (place rows) |
| `facilities` | Amenities, facility catalog, facility detail | `facilities` |
| `shop_profiles` | Operator shop storefront (profile only) | `tenants`, merchants |
| `operator_workspace` | Operator activities, tenant place submit | `activities`, places |
| `activity_create` | FAB create session + wizards | — |

§3 **Places** / **Facilities** rows and §8.4.9 are the living alignment source.

### 8.5 Destination geography (**MIG-DESTINATION-GEO-2026**)

`destinationId`, `parentPlaceId`, `GET /destinations`, `/destination/:slug`, `?destination=` only. **Canon:** [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §12.1 · [`DOMAIN.md`](./DOMAIN.md) § Geography · `packages/shared-types/src/destination.ts` · `geographyTerminologyGuard`.

### 8.6 Platform program

**Eng complete.** Ops: **S10e/S10f**, **P5** staging SLO. **Governance JSON only** (not living markdown schedules):

| File | Role |
|------|------|
| [`platform-governance.json`](../scripts/governance/platform-governance.json) | Open ops phases + WIP cap (`verify:platform-governance`) |
| [`platform-touchpoint-registry.json`](../scripts/governance/platform-touchpoint-registry.json) | In-flight programs only — **empty** after **MIG-PRODUCT-ALIGNMENT-2026** (PAK-Core) closed (Dec 2026); §8.8.8–§8.8.9 retained in guards |
| [`routing-canonical-map.json`](../scripts/governance/routing-canonical-map.json) | Routing canon (**§8.7**) |
| [`authority-matrix.json`](../scripts/governance/authority-matrix.json) | Capability resolvers (DMCP) |

**CTO authorization (synced with JSON):** CTO coherence program (PCOH): complete (`MIG-COH-00`…`12`). DMCP eng verify complete (phases 0–8). F11 independence C1–C6 engineeringComplete (Dec 2026). NPS skeleton phase complete in this file. P4b/P5 engineeringStatus complete — ops: S10f staging QA, P5 SLO smoke only. O-3 Activity compat sunset remains leadership-gated (activity-compat-sunset-contract). MIG-DISCO-REG leftover storage converts on API boot.

**CTO audit baseline:** `npm run system:audit` → `system-audit-baseline.json` (pillar config: `cto-audit-pillars.json`) — inventory metric, not a product spec. **GW-1…GW-16** and **DMCP** checklist tables removed; invariants live in `governanceSurfaceGuard` and domain guards.

#### 8.7 Routing alignment (end-to-end — no redirect shims)

**Machine map:** [`scripts/governance/routing-canonical-map.json`](../scripts/governance/routing-canonical-map.json) · **Gate:** `npm run verify:routing-canon`. Operator HTTP is `/workspace/*`; operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`). Closed routing cuts (including **MIG-ROUTING-CANON-P1** host→operator) live in that JSON — not a markdown schedule.

**Doc corpus:** `docs/experiment/README.md` stub only — no per-plan markdown.

### 8.8 Coherence program 2026 (PCOH) — vocabulary pointer

**Status:** **Complete** (PCOH — enforced by `wire-lexicon.ts`, `upl-glossary.ts`, and domain guards). Use those modules — not duplicate glossaries.

**Code contracts:**

| Layer | Module | Role |
|-------|--------|------|
| **UPL** | [`src/content/upl-glossary.ts`](../src/content/upl-glossary.ts), [`workspaceVocabulary.ts`](../src/content/workspaceVocabulary.ts), [`productNorthStar.ts`](../src/content/productNorthStar.ts) | Member-visible labels |
| **BWL** | [`packages/shared-types/src/wire-lexicon.ts`](../packages/shared-types/src/wire-lexicon.ts), [`collections.ts`](../apps/api/src/lib/collections.ts) | HTTP, JSON, Mongo |
| **Presentation** | shared-types `*-display`, `viewer-access` | BWL → UI |

**Rules:** UPL only in `src/content/*` · BWL changes via `MIG-COH-*` PRs · one write path per entity (§3) · `npm run verify:system`.

**MIG-COH-01** (demand signal): product storage is `member_availability`; leftover `participant_intents` convert-and-drop on API boot (`retired-seeking-mongo-cut.ts`).

**Removed products (do not restore):** trail-points wallet, `/host` API/SPA tree, `/social` graph mount, bare rewards domains, shop **product catalog** routes (`manifest.removedProducts`).

#### 8.8.7 Definition of done (PCOH — complete)

One demand-signal model (`member_availability`) · one join pipeline · one place HTTP prefix · one publishing HTTP prefix · UPL in content modules · BWL in wire-lexicon · no `socialApi` / `socialRouter` · `verify:domain` + `npm run verify:system`.

#### 8.8.8 Neutral core definition of done (MIG-NEUTRAL-CORE-2026 — before vertical deploy)

**Program:** governance phase **`NEC`** **complete** (Dec 2026). Registry row closed; guards remain: `src/config/neutralCoreAlignmentGuard.test.ts` · `npm run verify:domain:fe` (NC-*). Vertical UI still defers to product gates — see `deployVerticalGuard`.

| ID | Exit criterion | Enforced by |
|----|----------------|-------------|
| **NC-SUPPLY** | Single FE workspace supply choke (`workspaceSessionPublish`); program + session adapters only | `activityPublishSeamGuard`, NC-02 |
| **NC-PLACE** | Place/facility submit only via `placeSiteCatalogSubmit` / `facilityCatalogSubmit` (terminals: `placeSiteAddWizardSubmit`, `facilityIntakeCatalogPublish`, `addFacilityFlow`) | create lifecycle §8.4.10, NC-03 |
| **NC-CREATE** | `createFlowCatalog` + activity/place **registry routers**; `CreateFlowShell` without kind/facility forks | `createFlowCatalogRouterAlignmentGuard`, NC-01 |
| **NC-DISCOVER** | Catalog rows attach `session` / `program` / `intent` refs where applicable; `DomainSessionRef.commitmentStrategy` | `platform-domain-catalog` tests, NC-04 |
| **NC-PARTICIPATE** | Operator desk ledger `GET/PATCH /workspace/commitments`; commitment projection on hot join/read paths | `verify:participation-spine`, operator commitment tests |
| **NC-NAMING** | No deprecated route aliases or `Organize*` publish seams in create spine | `activityCreateNamingGuard`, NC-06 |
| **NC-MATRIX** | Authority actions for create wire, supply publish, catalog assembler, commitment ledger, session ref | `authority-matrix.json`, NC-05 |

**Defer until PAK (§8.8.9) closes:** optional future adapter product surfaces beyond `outdoors`, Truelysell desk modules as aggregates, inventory materialization when a deploy enables it.

#### 8.8.9 Product alignment kit (MIG-PRODUCT-ALIGNMENT-2026 — after NEC)

**Program:** governance phase **`PAK`** **complete** (PAK-Core, Dec 2026). **NEC closed the spine** (single create / supply / discover / participate chokes). **PAK-Core delivered** the C+D gate: **domain-agnostic engine + shared shells/loops**, with **UAE Trail (outdoors deploy) as the first aligned product** — not co-mingled product nouns in foundation layers. **PAK-Plus** (broader consumer horizon, desk product modules, wire migrations) continues under **C30** — not a registry blocker.

**Registry:** `MIG-PRODUCT-ALIGNMENT-2026` **closed** (Dec 2026) — [`platform-touchpoint-registry.json`](../scripts/governance/platform-touchpoint-registry.json) empty. **Guards:** `productAlignmentGuard.test.ts` (PAK-*) · retain `neutralFoundationRoleBleedGuard` · `consumerUiArchitectureGuard`.

**Truth order for “what is engine”:** [`packages/platform-domain/docs/DOMAIN.md`](../packages/platform-domain/docs/DOMAIN.md) → `wire-lexicon.ts` (`BWL_*` neutral vs `BWL_PRODUCT_DEPLOY_PROJECTIONS`) → ACL `apps/api/src/lib/platform-domain/*` → bounded-context manifest → **product** `src/content/*` + deploy `DEPLOY_VERTICAL_ID`.

##### Platform capability model (A–D) — vocabulary for approvals

| Layer | Name | What “done” means for UAE Trail first deploy |
|-------|------|-----------------------------------------------|
| **A** | **Domain kernel** | `platform-domain` nouns + strategies; single write/read chokes (NEC **complete**) |
| **B** | **Platform runtime** | Auth, Redis, outbox, one Mongo — **one deploy / one brand runtime** (not multi-tenant SaaS portfolio unless explicitly scoped later) |
| **C** | **Product shell library** | Shared loops + chrome: discover → detail → participate → return; operator **core** desk; admin workspace |
| **D** | **Vertical adapter** | `DeployVerticalId` + taxonomy + UPL + optional desk modules — **outdoors = UAE Trail** |

**PAK delivers C + D on top of A.** B unchanged. Do not conflate “kernel complete” (A) with “platform ready to skin” (C + D).

##### CTO decision record (approved approach)

| Decision | Choice | Rejected for now |
|----------|--------|------------------|
| Runtime shape | **Modular monolith** (this repo) | Microservices, Next.js rewrite, second consumer app |
| Kernel extraction | **In-repo boundaries first** | New git repo / npm org split before import graph is clean |
| Product strategy | **UAE Trail = first adapter on shared spine** | Freeze UAE Trail features until PAK-Core ships (feature freeze only during **Phase 0** — see below) |
| Program split | **PAK-Core** (shippable gate) then **PAK-Plus** (continuous) | Single 16-week “alignment” blob without exit |
| Second in-repo vertical | **Out of scope** — `template` + `outdoors` only; future adapters via pack manifest | Extra in-repo deploy verticals or forked API |
| Participation truth | **Commitment ledger canonical** | Parallel roster / guides graph / duplicate join stores |
| Authorization | **Capabilities from `GET /me/status`** for product gates | New `UserRole` / `isHostRole` product branches |

##### Kernel contract (frozen — changes require NEC-style review)

**Owns:** Session, Program, SessionOrigin, Intent, Commitment (strategy + state), PlaceRef role in catalog, DiscoverableRef, engage **subject refs** (not copy).

**Owns relations:** human account; org tenant + `x-tenant-id` workspace writes; session `hostId` (lead) + session delegates; participation commitments **separate** from staffing.

**Does not own:** outdoors taxonomy strings, trail/camp marketing, commerce/campaign desk modules, “guide” display nouns, shop catalog SKUs, rewards.

##### Kernel anti-goals (do not add to A during PAK)

- Second catalog assembler, join pipeline, or publish choke for the same aggregate.
- Product vertical words in `packages/platform-domain/src` or ACL mappers (labels live in UPL / adapter).
- Folding operator commerce/campaigns into “neutral core” — they are **desk product modules** (optional per vertical).
- Declaring multi-brand **platform B** (hosted SaaS for arbitrary third parties) without a separate program and isolation design.

##### Product loop contract (layer C — minimum loops)

Every deploy must implement these **once** (shared chrome + hooks); entities plug in via L1 VM + viewer access:

1. **Discover** — map and/or list from one catalog projection.  
2. **Understand** — entity detail (session or place) with policy + hosted-by block.  
3. **Commit** — participate (strategy-aware footer / sheet).  
4. **Coordinate** — plan hub + messages/thread entry when entitled.  
5. **Publish** (operators) — create session → workspace supply → publish gate.  
6. **Operate** — commitments queue + session staffing (delegates) on **core** desk.

**PAK-Core loop routes (canonical set):** `/discover`, `/discover/sessions`, `/activity/:id`, place detail family, `/plan`, `/profile`, `/messages`, `/overview (operator host)`, `/requests`, `/catalog/occurrences`, `/welcome` (gate only).

##### PAK-Core vs PAK-Plus

| Program | Goal | Target window | Closes registry? |
|---------|------|---------------|------------------|
| **PAK-Core** | Boundaries + loop contract + adapter smoke | **8–10 weeks** | **Yes** — `MIG-PRODUCT-ALIGNMENT-2026` |
| **PAK-Plus** | Full C30 coverage, desk module taxonomy polish, wire alias migrations | Ongoing after Core | No — tracked as **C30** / product backlog |

##### Neutral engine inventory (shared by any platform deploy)

Use this table when placing work — **engine** rows must stay free of brand/vertical display nouns.

| PAK domain | Neutral primitives / package | API ACL / wire choke | Consumer / workspace shell | Adapter pack only (`outdoors` / UAE Trail — not `template`) |
|------------|------------------------------|----------------------|------------------------------|----------------------------------------|
| **Identity & auth** | `PersonId`, `AccountId`, sessions (httpOnly refresh) | `/auth`, `/me/*` profile routes | Marketing `/` guest; `/welcome` gate | North-star outdoors copy; `uaetrail_*` cookie names |
| **Capabilities & roles** | `PublishCapabilitySnapshot`, org `MembershipRef` | `GET /me/status`, `x-tenant-id` on `/workspace/*` | Profile portal; desk acting-as | `tenant_guide`, `pro_guide`, Host copy (UPL) |
| **Session supply** | `Session`, `SessionOrigin`, `Program` | `platform-domain` + session ref enrich | Create registries; operator activity forms | Activity kinds, trail/camp place kinds |
| **Session staffing** | `lead`, `co_host`, `credited_lead`, `group_moderator` | `session_delegates`, session collaborator commands | Desk delegates panel; publish collaborators field | `sessionDelegateVocabulary.ts`; wire `creditedLeads` projection |
| **Place & facility catalog** | `Place`, `PlaceRef`, `PLACE_ROLES` | Place/facility submit services; catalog assembler | `PlaceRow`, place detail shells | Taxonomy `outdoor.*`; geography destination hubs |
| **Demand / intent** | `Intent`, availability pins | `member_availability`, intent catalog enrich | demand signal sheets | “Looking for a guide” copy |
| **Discover** | `DiscoverableRef`, catalog projection | `GET /catalog`, `attachCatalogDomainRefs` | `/discover`, `/search`, L1 card VM | Hosted-by trust line outdoors wording |
| **Participate** | `Commitment`, strategy + state | Participations + `/workspace/commitments` | Join footers; plan hub | “I'm going” / booking copy |
| **Engage & connect** | `InviteKind`, `ReviewSubjectRef`, engage module | Engage domain enrich; friends/groups/chat | `/messages`, crews, coordination | Legacy `activity_guide_invite` read normalization |
| **Communication** | Chat threads (SSE + tickets) | `/chat` | Tab `/messages` | Thread labels tied to outings |
| **Operator workspace** | Organization publish, commitment ledger | `/workspace/*` | `WorkspaceLayout` + operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`) | Full desk modules (deals, campaigns, commerce) |
| **Platform admin** | Moderation, catalog ops | **`admin.*`** SPA + `/platform-ops/*` | `WorkspaceLayout` admin | UAE-specific admin screens |
| **Deploy vertical** | `VerticalId`, feature flags — **`template`** = platform product CI | `deploy.ts` | `VITE_DEPLOY_VERTICAL_ID` (must match API) | **`outdoors`** = UAE Trail (explicit env per deployment) |
| **Consumer UI platform** | `RouteChromeKind`, object rows | — | `src/consumer/*` tokens/primitives/objects/chrome | Most pages still outside consumer kit (**C30**) |

##### PAK implementation phases (do not skip — order fixed)

**Phase 0 — Plan lock (no feature work)** · ~1 week  
Deliverables: this section current; `scripts/governance/pak-phase-completion.json` ledger; operator **core vs product** in manifest + `publisher-workspace-modules.json`; **import-layer guard** in CI; loop route list in `pak-core-route-files.json` + `consumerUiArchitectureGuard`; Phase 0 checklist in `productAlignmentGuard` PAK-P0.  
Exit: CTO sign-off on PAK-Core scope; `npm run verify:platform-governance` green.

**Phase 1 — Structural boundaries** · weeks 2–3  
Deliverables: CI **import graph guard** (platform-domain, ACL, neutral `shared-types` modules, API session services — no `src/content`, no product-only shared-types barrels); extend `neutralFoundationRoleBleedGuard`; catalog enrich documents projection fields at boundary.  
Exit: **PAK-GRAPH** guard green; no new NF violations.

**Phase 2 — Authorization model** · weeks 3–4  
Deliverables: audit + shrink `UserRole` / `isHostRole` product usage; document subjects/actions/resources in `MEMBER_MODEL.md` § capabilities (minimal delta).  
Exit: **PAK-C1-EXIT** — zero new product gates on raw role enum (guard allowlist only shrinks).

**Phase 3 — Loop contract (layer C)** · weeks 4–8  
Deliverables: PAK-Core routes use `resolveRouteChrome` + consumer primitives/rows/sheets for **discover peek/list, activity detail footer, plan, profile hub, messages shell**; operator core nav stable (`WorkspaceLayout`).  
Exit: **PAK-LOOPS** — guard threshold ≥ **80%** of PAK-Core route files (listed in guard) migrated or explicitly waived with ticket id.

**Phase 4 — Operator core IA** · weeks 6–8 (overlaps 3)  
Deliverables: manifest `operator_workspace.core` vs `operator_workspace.product`; desk nav reflects core; product modules gated by `VerticalFeatureFlags` default **off** for non-`outdoors`.  
Exit: **PAK-OPERATOR-CORE** + `publisherWorkspaceCreateSurfacesGuard` / nav tests updated.

**Phase 5 — Adapter proof** · weeks 8–10  
Deliverables: staging build `VITE_DEPLOY_VERTICAL_ID=template` or `outdoors`; journey test catalog → activity detail → participate intent; labels from template shell or adapter pack.  
Exit: **PAK-VERTICAL-SMOKE** automated or scripted checklist in `verify:domain:journey`.

**Phase 6 — Close PAK-Core**  
Registry empty; governance `PAK.status` → `complete`; **C32** → mitigated in §7; PAK-Plus continues under C30.

##### PAK exit criteria

**PAK-Core (closes MIG-PRODUCT-ALIGNMENT-2026):**

| ID | Criterion | Enforced by |
|----|-----------|-------------|
| **PAK-P0** | Capability model A–D + phases documented; Phase 0 complete | `productAlignmentGuard` |
| **PAK-GRAPH** | Import-layer boundaries CI-enforced | `platformImportLayerGuard` (Phase 1) |
| **PAK-LAYER** | Foundation modules: no vertical display / UPL imports | `neutralFoundationRoleBleedGuard` |
| **PAK-WIRE** | Product projections only in `BWL_PRODUCT_DEPLOY_PROJECTIONS`; enrich boundary documented | `wire-lexicon.ts`, review |
| **PAK-C1-EXIT** | Product gates use `GET /me/status` only | `hostMemberGuard`, shrinking allowlist |
| **PAK-LOOPS** | PAK-Core routes meet consumer kit threshold | `consumerUiArchitectureGuard` |
| **PAK-SURFACES** | Consumer · operator · admin shells tested | `workspaceSurfacesAcceptance`, `routeChrome.test.ts` |
| **PAK-OPERATOR-CORE** | Core vs product desk modules in manifest + flags | manifest + operator desk guards |
| **PAK-VERTICAL-SMOKE** | Non-outdoors thin journey | `verify:domain:journey` target |
| **PAK-DOCS** | §8.8.9 synced | `productAlignmentGuard` PAK-00 |

**PAK-Plus (after Core — does not block registry close):**

| ID | Criterion | Tracker |
|----|-----------|---------|
| **PAK-C30** | Broader consumer horizon A–G | **C30** · `consumerUiArchitectureGuard` |
| **PAK-WIRE-RENAME** | Optional DTO alias migrations | Breaking-change program TBD |
| **PAK-PKG-SPLIT** | Optional `@…/wire-core` package split | Only if import graph still couples adapters |

**Not in PAK scope (separate programs):** extract repo to standalone npm org; microservices; Next.js rewrite (§8.9 rejected list); platform multi-tenant **B** without isolation design.

##### Pre-implementation gate (before Phase 1 code)

- [ ] Team agrees: **A done (NEC)**, **PAK = C + D**, not a spine rewrite.  
- [ ] **PAK-Core** route list and **80%** threshold accepted.  
- [ ] **Feature freeze** only for Phase 0 (plan artifacts); Phase 1+ allows UAE Trail features that respect PAK-GRAPH / no second write paths.  
- [ ] External messaging: “unified spine live; adapter alignment in progress” — not “platform finished.”

#### 8.8.10 Neutral platform skeleton (NPS) — pointer only

**Standalone neutral doc bundle (copy with platform):** [`packages/platform-domain/docs/README.md`](../packages/platform-domain/docs/README.md) · manifest: [`NEUTRAL_PLATFORM_DOC_MANIFEST.md`](../packages/platform-domain/docs/NEUTRAL_PLATFORM_DOC_MANIFEST.md) · [`neutral-platform-doc-manifest.json`](../scripts/governance/neutral-platform-doc-manifest.json).

**Program:** `MIG-NEUTRAL-PLATFORM-SKELETON-2026`. **NPS ≠ NEC/PAK complete** — tracks `template` vertical + neutral core shells; UAE Trail (`outdoors`) is the first **adapter**. Compose step skeletons (session + place): `packages/platform-domain/docs/NEUTRAL_PLATFORM_CREATE_COMPOSE.md` · `session-create-compose.ts` · `place-create-compose.ts`. Do not duplicate NPS prose here (avoids Tier-1 bleed with product voice). **Platform spec coherence:** `npsPlatformSpecCoherenceGuard` in `npm run verify:neutral-platform-foundation`. **Surface routing unification (Dec 2026):** `MIG-SURF-ROUT-UNIFY-2026` **complete** — discover segment paths, staff host split, retired `/discover/list` · plan: `NEUTRAL_PLATFORM_SURFACE_ROUTING_UNIFICATION_PLAN.md` · tracker: `scripts/governance/neutral-platform-surface-routing-unification.json`.

### 8.9 Architecture north star (Nov 2026 — platform defaults)

**Purpose:** Single target for **tech stack, performance, security, and code practice** so future work strengthens the current monorepo — not a parallel platform. **Do not add** new Tier-1 files for this; update this section + `ARCHITECTURE.md` + ops checklists when defaults change.

#### Target shape (keep)

| Layer | Choice | Rule |
|-------|--------|------|
| **Client** | Vite SPA + React 19 + TanStack Query | Domain modules in `src/api/domains/*`; hooks facades; `routingCatalog` for paths |
| **API** | Express 5 + Mongo driver (no Mongoose) + Zod | Surface-first `register*` → services → stores (stores not imported from routes) |
| **Contracts** | `packages/shared-types` | One wire lexicon; hand-written domains until OpenAPI generation ships |
| **Edge** | **Canonical:** nginx same-origin → `api:4000` | Vercel = static SPA + thin `/api` proxy only — **not** Express on serverless |
| **Realtime chat** | SSE + Redis pub/sub + short-lived tickets | Terminate **`/chat/stream` on the API origin** (avoid long-lived streams through Vercel proxy) |
| **Mobile** | Capacitor WebView over `dist/` | Same API/session rules as web until native push is a product requirement |
| **Capabilities** | `GET /me/status` only | Not `UserRole` / `isHostRole` for product gates |

#### Production defaults (must match code)

| Default | Expected | Ops / env |
|---------|----------|-----------|
| **Outbox** | Durable notifications + explore cache bust | On when `NODE_ENV=production`; do not set `SIDE_EFFECT_OUTBOX=0` |
| **Redis** | Rate limits, SSE tickets, explore blob, presign owners | `REDIS_URL` required in production |
| **Explore map** | Discover: viewport `bbox` + browse lens; `/list`: full catalog | `BrowseGeoScope` wire (`countryCode`, `geoPath`, `bbox`) — no feature flags |
| **Session** | httpOnly refresh cookie + **in-memory access token** | No bearer in `localStorage`; profile hint `uaetrail_user` is non-secret |
| **Assets** | Hashed chunks immutable; `index.html` no-store | Vercel/nginx cache policy — entry chunk must not be `no-cache` |

#### Out of scope — do not propose or document as roadmap

These are **rejected** for UAE Trail unless the CEO explicitly reopens platform strategy:

- Rewriting the consumer app in **Next.js / Remix / Nest** or splitting into **microservices**
- **WebSockets** for chat (use SSE on API origin first)
- **Mongoose**, **Kafka**, or a second activity/join storage path
- **OpenAPI-first** client before route schemas stabilize (after P4b)
- **SSR/SSG for `/discover`** or the map shell (optional prerender for `/`, `/activity/:id`, place detail only)
- New **`AUDIT_*` / `PLAN_*` / `ALIGNMENT_*`** Tier-1 markdown (use §8.9 + `platform-governance.json`)
- Adding SPA `<Navigate>` shims, nginx 301s, or bookmark rewrite tables for retired URLs

#### Horizontal change rule (unchanged)

One bounded context per PR: API registrar + `src/api/domains/*` + UI root + guard when the invariant must not regress. Gate: **`npm run verify:system`**.

---

## 9. Change checklist (any substantial PR)

1. Which **engine capability** (§1.1) and **bounded context** (§3) does this touch? Which **domain primitive** (Session / Intent / Commitment / Place)?
2. Does it introduce a **second write path** for the same entity? If yes, stop and extend the existing service.
3. Update **Tier 1** doc(s): `CREATE_FLOW`, `NAVIGATION`, `API_ROUTING`, or `MEMBER_MODEL` — not only experiment plans.
4. Catalog / explore / FAB: run **`npm run verify:system`** (or `verify:system:quick` before push); explore/FAB also needs `test:explore-alignment`.
5. If touching [`platform-governance.json`](../scripts/governance/platform-governance.json), update manifest roots in the same PR.
6. **Architecture defaults (§8.9):** do not add rejected stack items (Next.js rewrite, WebSockets for chat, microservices) to Tier-1 “future” lists.

---

## 10. Related documents

| Question | Read |
|----------|------|
| Why we build this | `NORTHSTAR.md` |
| What entities exist | `DOMAIN.md` |
| Who can publish / operator desk | `MEMBER_MODEL.md` |
| FAB and join behavior | `CREATE_FLOW.md` |
| Who sees full detail vs peek | `DOMAIN_CANONICALS.md` §15 |
| HTTP paths | `API_ROUTING.md` |
| Deploy & monorepo layers | `ARCHITECTURE.md` |
| Shared platform domain (multi-vertical) | `packages/platform-domain/docs/DOMAIN.md` |
| System-wide debt register | §7–8 (this file) |
| Platform north star (defaults + rejected stack) | **§8.9** (this file) |
| Neutral platform skeleton (NPS) | `packages/platform-domain/docs/NEUTRAL_PLATFORM_*.md` · §8.8.10 pointer |
| PCOH closure | `platform-governance.json` + guards (§8.8 pointer) |
| Schedule / guide / calendar (shipped) | `MEMBER_MODEL.md` · `CREATE_FLOW.md` · `NAVIGATION.md` · `migScheduleGuideGuard` |
| UPL vs BWL | `src/content/upl-glossary.ts` · `packages/shared-types/src/wire-lexicon.ts` |
