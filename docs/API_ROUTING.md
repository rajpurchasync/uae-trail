# HTTP API routing conventions

> **Shared API** for platform `template` and adapter deploys (same choke routes). Tier-1 prose here is workshop instance detail — NPS HTTP inventory: `packages/platform-domain/docs/` + `bounded-context-manifest.json`.

**Base path:** `/api` (see `apps/api/src/routes/index.ts`).

**SPA client:** `VITE_API_BASE_URL` defaults to **`/api`** (unversioned — no `/api/v1` prefix). Set in `.env` / Docker build when the API is on another origin.

Companion: [`DOMAIN.md`](./DOMAIN.md), [`CREATE_FLOW.md`](./CREATE_FLOW.md), [`MEMBER_MODEL.md`](./MEMBER_MODEL.md).

---

## Prefix rules

| Prefix | Auth | Purpose |
|--------|------|---------|
| **`/activities`** | Public read; tenant write via **`/workspace/*`** ( | Published **hosted** outings (join, RSVP, detail) |
| **`/catalog`** | Public | Guest discovery catalog (`source`: activity · place · facility · shop · agency). Home map sends `sources` (default `place,activity`) and `includeRideshare=1` only for the rideshare topic. Omit `sources` for the full catalog (`/list`). Destination is a filter (`?destination=`), not a pin. Activity **form** filter: `?form=event\|package\|campaign`. Signed-in peek is **`GET /me/catalog/overlay`**. |
| **`/agent/manifest.json`**, **`/agent/discover`** | Public (rate-limited) | **AI / agent** entry manifest and text search over published outings + registry places |
| **`/me/*`** | Signed-in member | Own profile, intents, groups, inbox, activity participation |
| **`/workspace/*`** | Verified + **tenant** (`x-tenant-id`) | **Operator desk** HTTP (any kind): publish, roster, **activity** join queue. SPA is operator-host desk paths (`/overview`, `/catalog/*`, …; retired app `/console/*` → 404). |
| **`/member/:userId/*`** | Optional auth | Public member card (`profile`, `brief`, `upcoming-activities`) — `registerPublicMemberRoutes.ts` |
| **`/me/catalog/overlay`** | Auth | Per-viewer `viewerAccess` for public map item ids (not a second catalog) |
| **`/discover/*`** | Mixed | **Discover layer** — participation matching feed (`GET /matching`, auth) · ranked recommendations (`GET /discover/recommendations`, `surface=map` optional auth · `surface=people` auth) |
| **`/me/member-discovery/*`** | Auth | People network, directory browse, quota, user search (People browse federated feed: **`GET /matching`**) |
| **`/safety/reports`** | Auth | Member **content reports** (trust/safety) — `safety.ts` |
| **`/chat/*`** | Auth | DMs |
| **`/reviews`** | Public read; auth write | Social reviews (not content reports) |
| **`/platform-ops/*`** | `PLATFORM_ADMIN` | Moderation, **Users** (`GET/PATCH /platform-ops/users*`), tenants, metrics — `platformOps.ts` mounts `registerPlatformOps*` only |
| **`/shop/*`** | Reserved mount (`shop.ts`) | **No** consumer public read — operator storefront is **`GET /publishers/:publisherId`** + SPA **`/publisher/:publisherId`**. Desk: **`/workspace/tenant-profile`** + `x-tenant-id`. Checkout/catalog mounts retired |
| **`GET /publishers/:publisherId`** | Public | Operator **brand** public profile (agency · shop · partner tenants) — `registerPublicTenantRoutes` |
| **`POST /platform-ops/platform-admins`** | Master admin only | Grant `PLATFORM_ADMIN` to an existing member by email |
| **`DELETE /platform-ops/platform-admins/:userId`** | Master admin only | Revoke platform staff (not master accounts) |

**Naming**

- **Resource paths** use kebab-case plural nouns (`member-availability` slots via `/me/availability`, not `intents` or `demand`).
- **No tab or marketing names** on `/me/*` (`plan-needs-you`, `member-hub-stats` are forbidden — use capability names like `coordination-attention`, `profile-stats`). Presentation (`label`, consumer `path`) belongs in the SPA, not JSON.
- **Crew availability** → **`PUT /me/availability`** (`member_availability`; fixed windows project to explore map `source: availability`).
- **Intent ACL** on `member_availability` persists deploy-scoped `taxonomyIds[]` (writes derive from slots; reads prefer stored tags). Legacy `kinds[]` remains for map/card wire.
- Do **not** add catch-all `/plans` or `/me/intents` (legacy plan doc paths are obsolete).

---

## Join requests (hosted activities only)

**Demand signal** map pins (`source: availability`) are **not joinable** — discover → member profile → message. Join flows apply only to **hosted** published activities.

| Step | Published activity |
|------|-------------------|
| **Create request / RSVP / save / inquire** | `POST /participations` (`kind`: `request` \| `join` \| `save` \| `inquire`) |
| **My status** | In activity detail `myRequest` |
| **Host lists** | `GET /workspace/commitments` (tenant; `OperatorCommitmentDTO`) |
| **Approve / reject** | `PATCH /workspace/commitments/:id` (`wireSource`, `state`: `confirmed` \| `declined`) |
| **Member list (Plans)** | `GET /me/participations` |

Join/request unique key is `{ activityId, userId }` on `activity_requests`. Inquire unique key is `{ kind, operatorId, userId }` on `participations`. Do not dump inquire into `activity_requests`.

**Messages (COH-06):** JSON **`note`** (joiner → host) and **`hostNote`** (host decision / revoke). HTTP, DTO, and Mongo use **`hostNote` only**.

Storage: **`activity_requests`** only for new join traffic. Legacy **`participant_intent_requests`** rows are read/migrate only.

Leftover Find-as-activity rows convert on API boot (`retired-seeking.convert-and-drop-mongo`).

---

## Member availability (`/me/availability`)

**MIG-DISCO-REG:** Demand signals = **availability registry** (open calendar + optional **fixed** map catalog). Map pins: `availability:{userId}:{slotId}`.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/availability` | My slots + kinds + visibility |
| PUT | `/me/availability` | Upsert (open days + fixed slots) |
| GET | `/me/availability/match-preview` | Suggested hosted outings for open availability |
| GET | `/catalog` | Catalog BFF (`sources=availability` for fixed crew pins) |

**Boot conversion:** leftover Find-as-activity Mongo rows → `member_availability` on API start (`convertAndDropRetiredSeekingMongo`).

---

## Member badges (`GET /me/badges`)

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/badges` | Signed-in member — earned + in-progress achievement badges |

Registration: `registerMeBadgesRoutes.ts` · service: `member-badges.ts`.  
**Removed (do not reintroduce):** `/me/rewards`, `/rewards/catalog`, `/rewards/leaderboard` — Trail Points wallet product retired; badge progress still records via `awardPoints` shim in `rewards.ts`.

---

## Activities (organize)

| Method | Path | Notes |
|--------|------|--------|
| GET | `/activities` | **410 retired** — use **`GET /catalog?lens=occurrence`** (add `featured=1` for editorial rail) |
| GET | `/activities/:id` | Detail — **`resolveActivityViewerAccess`** (social access + entitlements); response includes **`viewerAccess`** § [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) **§15** |
| POST | `/participations` | Join (`kind=join`), request (`kind=request`), activity save (`kind=save`), operator inquire (`kind=inquire`) |
| GET | `/me/participations` | Plans inbox |
| GET/PATCH | `/participations/:id` | Member participation detail / note / party |
| PATCH | `/participations/:id/cancel` | Withdraw join/request |
| GET | `/activities/:id` | Activity detail includes `myJoinInvite` when the signed-in viewer has a pending Join me invite (and is not already going) |
| GET | `/me/coordination-attention` | Member coordination read-model — `items[]` with `kind`, `count`, optional `activityId` / `inviterDisplayName` (no UI copy or routes on wire). `CoordinationAttentionStrip` + `coordinationAttentionPresentation.ts` map kinds client-side. |
| GET | `/me/profile-stats` | Profile counters (`followerCount`, `joinedCount`, `hostedCount`, `activeParticipantIntentCount`, `isCommunityHost`) |
| GET | `/activities/:id/invites` | Pending **Join me** invitee ids the caller sent for this activity |
| POST | `/activities/:id/invites` | **Join me** — host or confirmed participant invites another member (notification only; invitee still RSVPs / requests; host approval when required). Rate limit: **20 sends / activity / sender / 24h** (`ACTIVITY_JOIN_INVITE_DAILY_LIMIT_PER_ACTIVITY`) |
| GET | `/activities/:id/invites/community-roster` | **Community notify** — host-only roster of active members for the outing’s linked `discoverCommunityId` (excludes host and people already going) |
| POST | `/activities/:id/invites/community` | **Community notify** — host-only **Join me** nudge to selected members (`inviteeUserIds`) or all eligible (`all: true`); same `activity_invites` + notification spine as friend Join me |
| GET | `/activities/:id/invites/team-roster?groupId=` | **Team notify** — roster of adult active members for a user-created team (`member_groups` kind `team`); caller must be on the team and host or already going on the outing |
| POST | `/activities/:id/invites/team` | **Team notify** — **Join me** nudge to selected team members (`groupId` + `inviteeUserIds`) or all eligible (`all: true`) |
| * | `/workspace/activities/*` | CRUD, publish, history — FE: `tenantActivityClientApi` (`activities.ts` → `/workspace/…`) |
| POST | `/workspace/activities/:id/suspend` | Host soft-hide: `published` → `suspended` (off visitor map/search/browse; keep in workspace) |
| POST | `/workspace/activities/:id/resume` | Host restore: `suspended` → `published` |
| GET | `/workspace/activities/:id/participants` | Approved roster + flags (`registerPublishingActivityParticipantRoutes`) |
| POST/DELETE | `/workspace/activities/:id/participants/:participantId/checkin` | Confirm / undo attendance |
| POST | `/workspace/activities/:id/participants/:participantId/revoke` | Remove joiner (`hostNote` → notification) |
| POST | `/workspace/activities/:id/participants/:participantId/rating` | Host rates attended participant (after outing ends) |
| GET/PATCH | `/workspace/commitments` | Commitment ledger — join requests, confirmed roster lens, operator enquire (`hostNote` on decide) |
| GET | `/me/status` | Member capabilities (`MemberStatusDTO`; **`publish`** nested; `medicalSafetyProfileComplete`) |
| GET/PUT | `/me/profile` | Own profile. Safety fields: `bloodGroup`, `medicalConditions`, `emergencyContactName`, `emergencyContactPhone`. `PATCH /me/profile/medical-safety` replaces that block. |
| GET/POST | `/me/vehicles` | Owner garage (`member_vehicles`). `PATCH/DELETE /me/vehicles/:id`. Public rideshare detail embeds `rideshareVehicle` without `plateNumber`. |

Storage: `activity_invites` (`COLLECTIONS.ACTIVITY_INVITES`) · indexes in `mongo-indexes.ts`.

---

## Detail surfaces — platform alerts & partner referrals

Registered on the **`/`** user router (`composeUserPublicRoutes` — before `requireAuth`).

| Method | Path | Who | Notes |
|--------|------|-----|--------|
| GET | `/alerts/active?lat=&lng=&radiusKm=&region=` | Public | Active safety / ops banners for consumer detail pages (rate-limited per IP + resource like other catalog reads). |
| GET / POST / PATCH | `/platform-ops/alerts` | Platform admin | Create, list, update platform alerts. `POST /platform-ops/alerts/:id/expire` ends a banner. |
| POST | `/facilities/:id/condition-reports` | Signed-in | Amenity working / not_working / unknown — queued for curator confirm. |
| GET / POST | `/platform-ops/amenity-reports` | Platform admin | Review queue; `POST /platform-ops/amenity-reports/:id/confirm` sets `amenityState`. |
| POST | `/referrals/click` | Public | Fire-and-forget partner link telemetry — body `{ entityKind: 'facility', entityId, destinationUrl, source? }`; **204**; `destinationUrl` must match `facilities.partnerReferralUrl`. |

## Geo search (`/geo`)

Place autocomplete and community rideshare destinations. Registered in `apps/api/src/routes/geo-search.ts` (`apiRouter.use('/geo')`). Optional auth. Place autocomplete is cached on the API for 60s; destination search caches the public half (outings + catalog places) for 20s and loads the caller’s draft places on each request.

| Method | Path | Notes |
|--------|------|--------|
| GET | `/geo/search?q=` | Place autocomplete. Photon, then Nominatim, then Google Places when `GOOGLE_MAPS_API_KEY` is set and the free providers return nothing. |
| GET | `/geo/reverse?lat=&lng=` | Community and city for a consented point (`Al Barsha, Dubai`). The coordinates themselves are stored on the activity as `originLat` / `originLng` for later matching. |
| POST | `/geo/resolve` | `{ placeId }` or `{ query }` → one place row with coordinates. |
| GET | `/geo/rideshare-destinations?q=` | Parallel search: published outing **meeting** points (`meetingLat` / `meetingLng` / `meetingPoint`), active catalog places that have an area and a cover, and the caller’s draft place submissions. Rides are excluded. |
| POST | `/geo/rideshare-destinations/resolve` | `{ kind, id }` → one destination row by id (`activity_meeting` · `catalog_place` · `pending_place`). |
| GET | `/geo/tree` | Geographic hierarchy (country → emirate → area → venue). UUID node ids. Cache 5m. |
| GET | `/geo/counts?ids=` | Coalesced facility / place / activity counts for node ids. |
| GET | `/geo/resolve?lat=&lng=` | Pin → `geoRef` chain (distinct from POST `/geo/resolve` place autocomplete). |
| GET | `/geo/:id/summary` | Node summary + breadcrumbs + child counts. |
| GET | `/geo/:id/facilities` · `/geo/:id/places` · `/geo/:id/activities` | Cursor lists under a node (`geoRef.chain`). |
| POST | `/vitals` | Sampled web-vitals RUM. In-memory buffer; at most one Mongo batch insert per minute per instance. Never one document per vital. |

Explore map/list search: `GET /catalog?q=&country=&area=&venue=` filters pins by `geoRef` names/tokens (and existing title text). `GET /places` accepts the same `q` / `country` / `area` / `venue` params.

Member catalog suggestions (always-review): `GET/POST /me/submissions*` · admin `GET /platform-ops/submissions` · `POST /platform-ops/submissions/:id/review`.

Community host publish stores the chosen row on the activity `requirements` lines (`Rideshare destination activity:` / `Rideshare destination place:` / `Rideshare pending destination place:`). Pro hosts may pin any map destination and skip this search.

---

## friends (`/me/friends`)

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/friends` | List accepted friend relationships |
| POST | `/me/friend-requests/:id/accept` | Accept request — also upserts **mutual** `user_follows` (no follow notification) |
| GET | `/me/friends/activity-presence` | friends × **published activities** on explore map (hosting / participant previews). Query: `date` (explore date preset). |

Registration: `registerFriendRoutes.ts` · service: `friend-activity-presence.ts`.

People browse (`/matching`) is **`GET /matching`** (federated feed); network roster rows also use **`GET /me/member-discovery/network`** (see below). `activity-presence` remains for map-adjacent tooling. **Chat** is `/chat/*` and `/messages` — not these routes.

---

## Member people reads (browse)

**Bounded context:** `member_discovery` ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §3.2). Paths are **browse** (relationship + outing status), not messaging.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/member-discovery/network/preview` | Network avatars + counts for explore map people pill |
| GET | `/me/member-discovery/network` | **Network roster** — Friends / following. Query: `segment=all\|friends\|followed` (`normalizePeopleSegment`) |
| GET | `/me/member-discovery/browse` | Directory only (paginated public members) |
| GET | `/me/member-discovery/search` | User search (e.g. new chat) |
| GET | `/me/member-discovery/quota` | Free vs Pro profile-open quota |
| GET | `/catalog?sources=availability` | **Looking for** — fixed crew availability pins (`source: availability`, `member_availability`) |

Registration: `registerMemberDiscoveryRoutes.ts` · `registerPeopleDiscoverRoutes.ts` · `registerPublicPlaceRoutes.ts` (`GET /catalog`) · `availability-fixed-map-items.ts`, `member-people-engagement.ts`, `member-discovery-roster.ts`, `people-discover-feed.ts`.

---

## Discover layer reads

**Bounded context:** Coordination / `member_discovery` ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) · `NEUTRAL_PLATFORM_PEOPLE_COORDINATION.md`). Consumer SPA **`/matching`**; feed choke **`GET /matching`** (not catalog `GET /catalog`).

| Method | Path | Who |
|--------|------|-----|
| GET | `/matching` | Signed-in · federated people-matching feed (friends going, hosts, followed, directory, availability-on-map). Query: `q`, `date`, `omitDirectory`, pagination; `meta.quota`. |
| GET | `/explore/people/availability` | **optionalAuth** · date-range directory (`from`, `to`) for **Available** browse. Filters: **`taxonomyIds`** (deploy intent tags; required for modality filter), **`kind=guide`** only for guide-capacity lane, optional `destination`, `region`, `countryCode`, `friendsOnly`. |
| GET | `/discover/recommendations` | Ranked rows for a surface. Query: **`surface=map`** (`limit` 1–20) — **optionalAuth** (friend + wishlist boosts when bearer). **`surface=people`** — auth required (`limit`, `from`/`to`, `date`, `destination`, `region`, `taxonomyIds` / `kind=guide` — same as people availability). |

Registration: `registerParticipationMatchingRoutes.ts` (member router) · `registerDiscoverRecommendationsRoutes.ts` (public router · `optionalAuth`) · services `participation-matching-feed.ts`, `discover-map-recommendations.ts`, `discover-matching-recommendations.ts` · shared scorer `packages/shared-types` `map-explore-recommendation-score.ts`.

---

## Reviews (`social_reviews`)

| Method | Path | Who |
|--------|------|-----|
| GET | `/reviews` | Public list. Query: `targetType=location\|tenant\|activity\|user`, `targetId`, pagination |
| POST | `/reviews` | Signed-in · place, operator (`tenant`), person (`user`), or **activity**. Activity reviews, and a host review that sends `activityId`, require host check-in and a finished schedule (`activityInstantHasEnded` on the place `countryCode`). A person review requires `activityId`. An operator profile review omits it. |
| GET | `/me/reviews` | Signed-in member's reviews |
| PATCH | `/me/reviews/:id` | Edit own review |

Registration: `registerReviewRoutes.ts` on `userRouter` **before** `requireAuth` so `GET /reviews` stays public; writes keep per-route auth.

---

## Wishlist (`/me/wishlist`)

Private saves — **venue** (`locationId`) or **activity** (`activityId`) only. Mongo: `user_wishlist` (`COLLECTIONS.USER_WISHLIST`; migrated from `user_favorites`). Not demand, not member follows.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/wishlist` | List wishlist rows with hydrated place/activity labels |
| POST | `/me/wishlist` | Create (exactly one of `locationId`, `activityId`) |
| PATCH | `/me/wishlist/:id` | Toggle `alertOnMatch` for geographic/category alerts |
| DELETE | `/me/wishlist/:id` | Remove row |
| GET | `/me/wishlist/check` | Query `locationId` or `activityId` → `{ saved, wishlistItemId }` |

Registration: `registerMeWishlistRoutes.ts` · store: `wishlist-store.ts` · match notify: `services/matching/wishlist-match-notify.ts`. Hosted publish (`notifyWishlistForPublishedActivity`) notifies members who saved that catalog place (`locationId`, index `wishlist_locationId`) and members whose geographic/category watch matches the pin. Fixed availability save → `notifyWishlistForMemberAvailability`. Place name and host display name come from the stored place and profile; a missing place row skips the saved-place fan-out.

---

## Entity follow (`/me/entity-follows`)

Public **follow** for places, host brands, and shops — outing alerts when followed entities publish (not private wishlist).

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/entity-follows` | List follows with hydrated labels |
| POST | `/me/entity-follows` | Follow (`locationId` \| `tenantId` \| `merchantId`) |
| DELETE | `/me/entity-follows/:id` | Unfollow |
| GET | `/me/entity-follows/check` | Query one target → `{ following, followId }` |

Registration: `registerEntityFollowRoutes.ts` · store: `entity-follow-store.ts` · publish fan-out: `entity-publish-notifications.ts`.

---

## Member follow (`/me/following`)

**People** you follow for social graph and publish alerts — not entity follows (`/me/entity-follows`) or wishlist.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/following` | List followed members (summary rows) |
| POST | `/me/following/:userId` | Follow a member |
| DELETE | `/me/following/:userId` | Unfollow |
| GET | `/me/follow-state/:userId` | `{ isFollowing, canFollow }` |

Registration: `registerFollowRoutes.ts` · store: `follow-store.ts` (`user_follows`).

---

## Personal goals (`/me/goals`)

Time-bounded outdoor targets — progress from joined/hosted outings and visited map pins in the goal window. Mongo: `user_goals`. Not wishlist saves.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/goals` | List up to **3** concurrent goals (`MemberGoalDTO`) |
| POST | `/me/goals` | Create goal (`activityFilter`, `countMode`, `targetCount`, `targetDate`) |
| PATCH | `/me/goals/:id` | Update goal |
| DELETE | `/me/goals/:id` | Remove goal |
| GET | `/me/goals/active` | Legacy primary goal only |
| PUT | `/me/goals/active` | Legacy upsert primary |
| DELETE | `/me/goals/active` | Legacy clear primary |

Registration: `registerMeGoalsRoutes.ts` · store: `member-goals-store.ts`.

---

## Member journey map (`/me/journey-map`, `/me/map-pins`)

Personal visited / wishlist pins and composed journey entries — not Explore.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/journey-map` | Signed-in — `MemberJourneyMapDTO` (pins + outing entries) |
| POST | `/me/map-pins` | Create manual pin |
| PATCH | `/me/map-pins/:id` | Update pin |
| DELETE | `/me/map-pins/:id` | Remove pin |

Registration: `registerMeMapPinsRoutes.ts` · service: `member-journey-map.ts`.

---

## Account data export (`GET /me/export`)

JSON download of profile, join requests, participations, **wishlist** (venues + activities only), **entity follows**, **member following**, **goals**, **badges**, **journey map pins**, and push subscription count. Registration: `registerAccountLifecycleRoutes.ts` · `buildUserDataExport` in `data-export.ts`. Rate-limited (`sensitiveDataLimiter`).

---

## Member discovery (directory / quota)

See **Member people reads** above for the full `/me/member-discovery/*` table. Profile opens from Discover: `GET /member/:userId/profile?from=discover` (quota). Views: `member_profile_views` collection.

---

## Member status (`GET /me/status`)

Signed-in **member capabilities** — profile gates, **publish** workspace eligibility, role labels. **Publish is not its own route**; workspace fields live under **`publish`** only (root: `profileComplete`, `profileRoleLabel`). Resolved in `apps/api/src/services/member-status.ts` — do not re-derive tiers from `UserRole`.

| Field (subset) | Meaning |
|----------------|---------|
| `profileComplete` | Host/publish after `/welcome` (`signupProfileComplete` on `GET /me/profile` only) |
| `medicalSafetyProfileComplete` | Optional safety fields (blood group, conditions or `N/A`, emergency contact). Not a join/RSVP gate. |
| `publish.canPublish` | May create/publish tenant activities |
| `publish.canAccessOperatorWorkspace` | May open operator desk (operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*`); sole resolver `resolveOperatorWorkspaceAccess` |
| `publish.isPlatformStaff` | Platform operator shell — not community host tier |
| `publish.ownedProfiles` | Tenants member may publish as |
| `profileRoleLabel` | Display key for profile chrome |

Canonical client: `memberApi.getMemberStatus()` · `useMemberStatus()`. **Removed:** `/me/host-status`, `/me/operator-status` (use `/me/status` only).

Capability map: [`MEMBER_MODEL.md`](./MEMBER_MODEL.md).

---

## Pro membership apply (`/me/pro-application`)

**COH-03:** Canonical HTTP for Pro / agency / shop onboarding. UPL = **Pro membership**. Collection remains `host_applications` until optional rename.

| Method | Path | Who |
|--------|------|-----|
| GET | `/me/pro-application` | Signed-in member — latest application |
| POST | `/me/pro-application` | Submit Pro membership application |
| GET | `/platform-ops/pro-applications` | Platform admin queue |
| PATCH | `/platform-ops/pro-applications/:id` | Approve / reject |

Legacy aliases (do not use in new clients): `/me/host-application`, `/platform-ops/host-applications`. SPA: `/profile/pro-membership`.

---

## Platform admin list routes (paginated)

Shared query: `page` (1-based), `pageSize` (cap varies by route). Responses use `paginatedResponse` (`data` + `meta.total`) unless noted.

| Method | Path | Registrar | Notes |
|--------|------|-----------|-------|
| GET | `/platform-ops/activities/moderation` | `registerPlatformOpsActivityModerationRoutes` | Outing moderation queue |
| GET | `/platform-ops/places` · `/platform-ops/locations` | `registerPlatformOpsPlaceRoutes` | Catalog places (alias) |
| GET | `/platform-ops/facilities` | `registerFacilityRoutes` | Facility catalog |
| GET | `/platform-ops/groups` | `registerPlatformOpsGroupRoutes` | Platform groups (+ filters) |
| GET | `/platform-ops/pro-applications` | `registerPlatformOpsHostApplicationRoutes` | Pro / host application queue |
| GET | `/platform-ops/users` | `registerPlatformOpsUserRoutes` | Member search (`search`, `role`, `status`, …) |
| GET | `/platform-ops/reports` | `registerPlatformOpsContentReportRoutes` | Content reports (`reason`, `targetType`, date range) |
| GET | `/platform-ops/audit-log` | `registerPlatformOpsAuditRoutes` | Audit trail (`action`, `entityType`, `actor`, date range) |

SPA tables: `PlatformOpsTablePager` + `platformOpsApi` list helpers — load pages, not full tables.

---

## Platform admin tenants (`/platform-ops/tenants/*`)

Registered in `registerPlatformOpsTenantRoutes.ts` — paginated list, detail, moderation, discover flags, publishing team (same team schemas as `/workspace/*`).

| Method | Path | Who |
|--------|------|-----|
| GET | `/platform-ops/tenants` | Platform admin — paginated tenant list (`page`, `pageSize`) |
| GET | `/platform-ops/tenants/:id` | Tenant detail for Operators console |
| PATCH | `/platform-ops/tenants/:id/status` | Suspend / activate (`comment` required when suspending) |
| PATCH | `/platform-ops/tenants/:id/hidden` | Hide tenant from public discovery |
| PATCH | `/platform-ops/tenants/:id/discover-featured` | Discover featured flag |
| POST | `/platform-ops/tenants/:id/team` | Add publishing team member |
| PATCH | `/platform-ops/tenants/:id/team/:membershipId` | Patch team membership |
| DELETE | `/platform-ops/tenants/:id/team/:membershipId` | Remove team member |

SPA: **`admin.*`** `/operators` → `pages/platform-ops/Operators` (see [`NAVIGATION.md`](./NAVIGATION.md) § Admin route catalog).

---

## Catalog HTTP

[`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4.

| Method | Path | Who | Notes |
|--------|------|-----|--------|
| GET | `/places/:id` | Public + `viewerAccess` | |
| GET | `/places/catalog` | Places-only catalog (`segment=place`) | |
| GET | `/places/registry` | — | **410** — use `/places/catalog` |
| POST | `/me/places` | Member place submit | `POST /me/locations` → **410** |
| GET | `/me/places` | My submitted places | |
| GET | `/facilities` | Listed amenities (paginated) | |
| GET | `/facilities/:id` | Public facility detail + `viewerAccess` | Map `source: facility` |
| GET | `/facilities/catalog` | Map / admin filters (`destinationId`, `parentPlaceId`, `facilityKind`) | |
| POST | `/me/facilities` | Member facility submit → `facilities` only | |
| GET/PATCH/DELETE | `/platform-ops/facilities` | Platform admin facility CRUD → `facilities` only | |
| GET | `/destinations` | Public curated **Destinations** | Not a map pin |
| GET | `/destinations/:slug` | Destination hub payload (`destination` key) | |
| GET | `/publishers/:publisherId` | Brand publisher public profile (canonical) | Also `GET /publishers/by-slug/:slug`; read-compat `GET /tenants/:slug` |
| GET | `/tenants/:slug` | **Read-compat** — same payload as publishers by-slug | Prefer `/publishers/*` for new clients |

**Surface model:** Public read, member submit (`/me/*`), and platform admin (`/platform-ops/*`) are **separate registrars** — not one `/facilities` POST gated by profile. See [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §5.1 · §8.4.9.

**Provenance:** `registeredByUserId` on place/facility rows — not a `/contribute` route.

---

## Client facades (`src/api/domains`)

| Domain module | Routes |
|---------------|--------|
| `member.ts` | **`/me/status`** |
| `badges.ts` | **`/me/badges`** |
| `activities.ts` | `/activities`, `/workspace/activities` |
| `participations.ts` | `/participations`, `/me/participations` |
| `operatorPublic.ts` | `GET /publishers/:publisherId`, `/me/pro-application` (public brand profile + Pro apply) |
| `catalog.ts` | `GET /catalog`, `GET /me/catalog/overlay` |
| `explore.ts` | `/explore/communities` |
| `availability.ts` | **`/me/availability`** (+ match-preview) |
| `groups.ts`, `chat.ts` | Groups, DMs, inbox |
| `friends.ts` | `/me/friends`, `/me/following` |
| `wishlist.ts`, `entityFollow.ts`, `reviews.ts` | `/me/wishlist`, `/me/entity-follows`, `/reviews` |
| `places.ts` | `/me/places` (canonical); `GET /me/locations` read alias only |
| `facilities.ts` | `/me/facilities`, `/platform-ops/facilities` |
| `platformOps.ts` | `/platform-ops/pro-applications` (alias `/platform-ops/host-applications`) |

---

## UI component naming (related)

Manage sheets for demand should align with API (**`ParticipantIntent*`**, not `MemberDemand*`) and live under Trips/discover — see [`NAVIGATION.md`](./NAVIGATION.md) § `/plan` and [`COMMUNICATION.md`](./COMMUNICATION.md). **`src/components/activity/*`** is for **`/workspace/*`** and Plan **hosted** manage (`ActivityManageSheet`, **`ActivityParticipantsPanel`** for roster / check-in / revoke / rate).

Do **not** add `OrganisationActivity*` symbols or `*OrganisationActivity` client methods — one **Activity** model for community and business hosts; **organisation** naming is tenant storefront scope only ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Organisation in filenames). Member read-only attendance: **`ActivityParticipationStatus`** (not a host roster panel).
