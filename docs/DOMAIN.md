# UAE Trail — Domain model

> **Adapter instance doc** (`outdoors` deploy). Neutral Platform primitives: [`packages/platform-domain/docs/DOMAIN.md`](../packages/platform-domain/docs/DOMAIN.md).

This glossary maps **product concepts** to **code and routes**. Use it when naming pages, DTOs, and PRs. Routes and API paths stay stable during renames; component and file names may use `Organisation*` as a **code umbrella** for tenants.

**Canonical naming & routes (single table):** [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) · **Code:** `src/config/routingCatalog.ts` · **Check:** `npm run verify:domain`

**Product north star:** [`NORTHSTAR.md`](./NORTHSTAR.md) — people finding company outdoors; code entities below are *how* the product delivers that.

See also [`NAVIGATION.md`](./NAVIGATION.md) for browse vs personal-hub routing rules and [`CREATE_FLOW.md`](./CREATE_FLOW.md) for tab FABs **Create session · Add place · demand signal**.

### Kernel vs product words (Session, Event, bundles)

**Neutral platform authority:** [`packages/platform-domain/docs/NEUTRAL_PLATFORM_IDENTITY_AND_REFS.md`](../packages/platform-domain/docs/NEUTRAL_PLATFORM_IDENTITY_AND_REFS.md) (not this adapter glossary alone).

| Product / UPL | Kernel | Participate? |
|---------------|--------|----------------|
| Outing, **Activity** wire, `/activity/:id` | **Session** (`sessionId` = `activities` id for `form=event`) | **Yes** — RSVP / request on this id |
| **Event** (marketing / Host chip label) | Same session row today; optional **Event container** (1→many occurrences) is **future**, not on commitments | No on container |
| Package / campaign bundle | **Composition** (`occurrenceLineIds`) | On each child **session** |
| Member, host, operator desk | **personId**, **tenantId**, capabilities on `GET /me/status` | — |

Do **not** put commitments on a marketing-only Event id. Template launch may stay **1:1** (one time per card) until multi-occurrence UI ships.

## What · Where · Who · How (simple map)

Use this lens in docs and APIs — **not** extra product nouns like “destination place.”

| Lens | Question | Primary entities | Examples |
|------|----------|------------------|----------|
| **What** | What is happening? | **Activity** (+ **activity kind**) | Saturday hike, camping weekend, rideshare, “looking for crew” |
| **Where** | Where on the ground? | **Geo** + **Destination** → **Place** → **Facility** | Hatta hub · Wadi Shawka trail · picnic spot on trail · toilet at trailhead |
| **Who** | Who is involved? | **Person**, **Host**, **Operator** (tenant workspace) | Member, friend, guide/agency/shop brand — one **user** account |
| **How** | How do I take part? *(context only)* | **Participation** (join, RSVP, crew) | Request to join, I’m going, host approves, operator console |

- **Place** = the spot (trail, camp, venue) — where an **Activity** is anchored (`locationId`). Hiking and camping **are** places, not a special “destination” subtype.
- **Facility** = amenity **at or near** a place (or in an area) — rest stop, parking, water; not a substitute for Place.
- **Activity** = the plan in time; **not** stored as Place.
- **How** is context for gates (sign-in, profile, host approval, Pro depth) — implement via `viewerAccess` + `GET /me/status`, not new entity types.

[`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4 splits **Place** rows and **Facility** rows in storage; product language stays **Place** and **Facility** only.

## Core objects

| Domain | What it is | Code / storage | Public URL | Explore map |
|--------|------------|----------------|------------|-------------|
| **Place** | One map/catalog POI — typed, not a separate “venue” or “location” product | `locations`, `PlaceDTO` / `LocationDTO` | See [Place kinds](#place-one-entity-placekind) | Yes (venue / shop pins) |
| **Activity** | A scheduled outing hosted at a place | `activities`, `ActivityDTO` | `/activity/:id` | Yes |
| **Event (Host chip)** | **Host** FAB label — public happening; default **I’m going** RSVP | Same **Activity** row (`activityType: event`) | `/activity/:id` | Yes |
| **Activity (Host chip)** | **Host** FAB label — generic friend plan (run, jog, …); default **request to join** | Same **Activity** row (see CREATE_FLOW for `activityType`) | `/activity/:id` | Yes |
| **Host** (publishing) | Always a **signed-in user** who publishes; may act **as self** or **on behalf of a business** they’re linked to | `createdById`, `hostId`, `tenantId` on activities; `tenants`, `publishingProfileKind` | See [Publishing profiles & map lenses](#publishing-profiles--map-lenses-where-vs-who) | Via activities / availability pins |
| **Person** | A member's identity (member card at `/member/:id`) | `users` (profile fields) | `/profile`, `/member/:id` | Via availability pins |
| **User** | Auth account (login, roles, suspension) | `users`, `UserDTO`, `AuthContext` | `/signin`, `/signup` | — |

**Participation** links **Person ↔ Activity ↔ Place**. **Publishing** always has a **user** actor; activities may also reference a **business tenant** when published on behalf of a brand.

### Account funnel (product)

Everything starts with **sign-in** as a **user**. Guests may browse parts of the map; member profiles, friends, and Pro flows require authentication.

```text
Guest → Sign in → Auth user (participate; hosting disabled until profile complete)
  → Profile complete → hosting enabled (community Host / publish)
  → Optional Pro (/profile/pro-membership)
        ├─ Individual Pro   → Guide / Pro host — public face on /member/:userId
        ├─ Business Pro     → Shop | Tour agency | … → User + operator (tenant); operator profile + map pin (shops only)
        └─ Partner Pro      → campaigns (detail later)
```

Business capabilities attach to **operator tenants** (shop/agency), each with **≥ one linked user**. Those users’ **member profiles** show the **operator name** (clickable) → agency or shop profile. Canonical vocabulary: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §1.1–1.5 · [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) § Naming vocabulary.

### Publishing profiles & map lenses (Where vs Who)

| Lens | Examples | Not the same as |
|------|----------|-----------------|
| **Where** | Trail, camp, **shop pin**, future partner/hotel pin | Tour **agency** (join trips without visiting a pin) |
| **Who** | Activity, availability pins, **`/member/:userId`**, **brand operators** at **`/publisher/:publisherId`** (operator **kind** labels such as agency/shop are per-vertical — not URL prefixes). **No agency/guide map pins**; **shops** may use an optional operator or community gear **place** pin | Calling a gear **shop** a “partner” |

**Publish as:** when a user is linked to a business (`tenant_memberships`), Host / operator desk should offer **self** vs **{business}** (dropdown). The **host on the activity is still the user**; `x-tenant-id` scopes the brand. See [`MEMBER_MODEL.md`](./MEMBER_MODEL.md).

### Member profile visibility

| Setting | Signed-in strangers | Guests |
|---------|---------------------|--------|
| **public** | **Public member card** (target; P3 API) | Sign in to view — **no** public card |
| **group_members** / **private** | Denied or trusted per relationship rules | Sign in to view |

“Public” in settings means **visible to other signed-in members**, not the open internet. Profile preview in settings should show that card, not the owner’s full self view.

### Scheduled outings — one entity, many labels (avoid “Trip” in code)

There is **no** `Trip` table, `TripDTO`, or trips API. Everything on the map that members join or hosts publish is an **Activity** (`activities`, `ActivityDTO`, `/activity/:id`).

| Word | Layer | Meaning | Use in new code |
|------|--------|---------|-----------------|
| **Activity** | Domain | Scheduled outing (hike, camp, rideshare, run, …) | `ActivityDTO`, `activityId`, org/host activity APIs |
| **Outing / plan** | Product copy | Same as activity — emotional, member-facing | UI strings, north star |
| **Host** | Action (FAB) | Host flow that **creates or edits** an activity | `create=activity:*`, hosting wizards — not an entity |
| **Event** | Overloaded — read context | (1) **Place kind** → venue page `/venue/:id` (2) **Host chip** → scheduled outing `activityType: event` → `/activity/:id` (3) Legacy JSON `event` on some payloads → use **`activity`** | Never a fourth entity; prefer **place** vs **activity** in code |
| **Trip / Trips** | **Legacy UI label** | Redirects to **`/plan`** (My Plans) and **`/profile/history`** — not a domain type | `planRouting.ts`, `components/plan/*`, `components/profile-history/*` — **not** API module names |
| **Hosted** | Relationship | You publish/manage an activity as a host tenant | `HostedActivitiesSection`, org hub — not a type of outing |
| **Joined** | Relationship | You RSVP’d or have a pending join request | `getMeActivities`, `getMeRequests` |
| **Self / My plans** | Relationship | Demand or self-started compose (not host publish) | Trips tab slice; still activities or demand when persisted |

**Host menu labels** (Hiking, Camping, Event, Activity, Rideshare) are **kinds of activity** (`activityType` / compose intent), not separate products. **“Hosted activities”** in conversation means activities created via **Host** — still one `Activity` row.

### Hosted outing vs demand signal vs join (do not conflate)

| Member move | Domain | Map / compose | Join mechanism |
|-------------|--------|---------------|----------------|
| **Host a scheduled outing** | **`Activity`** (`activityMode: hosted` or omit) | `source: activity`, create `activity:*` | Others **join this activity** — RSVP / `activity_requests` on **`/activity/:id`** |
| **Open to company / time window** | **`member_availability`** (open days) or thin **Activity** (time+place) | Open: `source: availability`, pin `availability:{userId}:{slotId}`, **`signal=free`** → `PUT /me/availability`. Time+place: `create=activity:*` | Open peek → **profile + message**; outing → join on **`/activity/:id`** |
| **Join someone else’s published trip** | Participation on **Activity** | Opens hosted activity detail | Same join spine as row 1 — tied to one `activityId` |

Leftover Find-as-activity rows convert on API boot (`retired-seeking.convert-and-drop-mongo`).

### Geography (Geo · Destination · Place catalog)

**Program:** [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.5 **MIG-DESTINATION-GEO-2026** — wire: `packages/shared-types/src/destination.ts`.

**Target hierarchy:** **Geo** (country / state / locality from coordinates → **`geoRef`**) → **Destination** (curated outdoor region, e.g. Hatta — **not a map pin**) → **Place (site)** (trail, camp, outdoor spot) + **Facility** (amenity with coords) → **Activity** (geography only through a place).

| Layer | Who maintains | Assignment rule |
|-------|----------------|-----------------|
| **Geo** | Geo resolver on write | **`geoRef`** from lat/lng — not hand-picked emirate as SoT (P4+) |
| **Destination** | Platform staff **`/platform-ops/destinations`** (Mongo **`destinations`**) | Curated **name** + slug; bounds for hub camera. **`destinationId`** on places/facilities. **No** explore map pin — editorial grouping under the same country/state/city labels as pins (`geoRef`), not a replacement for the geo tree |
| **Place (site)** | Admin places + member **Add** | Hostable trail/camp/spot; **`destinationId`** required for listed catalog. Flat **`/place/:id`**; optional **`parentPlaceId`** for sub-sites only |
| **Facility** | Admin + member **Add** | **`destinationId`** + optional **`parentPlaceId`** (parent place row for on-trail amenities) |
| **Activity** | Host | **`activity.locationId` → place site**; destination derived from place — **no `activity.destinationId` on write** |

**Consumer wire:** **`GET /api/destinations`**, hub **`/destination/:slug`**, explore **`?destination=`**, **`resolveDestinationId`** (reads **`destinationId` only**). Retired **`/area/*`** hub bookmarks are not rewritten — **`/destination/:slug`** is canonical. **Geo tree** (`geoRef`, `/geo/n/:id`) = country → state → **area (city)** → optional L4 locality (storage `kind: venue`). **Destination** is the separate curated outdoor hub. **Place (site)** rows (trails, camps, spots, shops, event venues) and **facilities** hang off **`destinationId`**, not off geo L4. Product **venue** = event PlaceKind (`/venue/:id`) only.

**Explore map lenses:** Activities · Spots (place) · Facilities · **Shops**; **Destination** is filter + hub only. Detail: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §12.1.

**Curated destination catalog (seed + tests):** 12 regions in `CURATED_DESTINATION_CATALOG` (ids `destination-seed-*` as **`destinationId`**).

**My Plans** (`/plan`, UI tab **Plan**) groups **your** forward layer — Up next, Joined, Hosted, Requested, Saved, goals — plus relationships to activities. Month view is **`/calendar`**. Past outings and journey map live on **profile history**, not `/plan`.

| My Plans UI | Domain data |
|-------------|-------------|
| Upcoming list (joined / hosting filters) | `GET /me/participations` (Plans); host: `listHostActivities`, join queue. Rows open `/activity/:id`; back restores this list |
| Upcoming **calendar** (`/calendar`) | **Member schedule projection** (`memberScheduleProjection`) — intent slots + session commitments; separate page from `/plan` list. Row opens via `memberScheduleRowOpen`. Guests: read-only catalog month |
| Wishlist tab (`tab=wishlist`; legacy `lens=saved`) | Private venue + activity saves (`/me/wishlist`, place rows keyed by `locationId`) — not demand, not Follow. A published outing at a saved place notifies those members |
| Goals (on Wishlist tab) | `GET/POST /me/goals` |
| Open demand signal (person signal) | `PUT /me/availability` — People browse **Available** facet; inbound `?lens=availability` → explore `signal=free` |
| Journey map (`/profile/history/map`) | `memberJourneyMapApi` → `GET /me/journey-map`; pin CRUD → `/me/map-pins` |

Do **not** add `trips*` API clients or `Trip*` domain types for hosted/joined lists — reuse **activity** and **member engagement** APIs.

**Trips → chat:** Opening **crew chat** from hosted/joined manage is a **navigation** to Messages (`/messages?group=`), not a Trips API. See [`COMMUNICATION.md`](./COMMUNICATION.md).

## Communication (not separate domain entities)

| Concept | Storage | UI |
|---------|---------|-----|
| **Direct message** | Chat messages collection | `/messages?to=` |
| **Family / friends group** | `social_groups` + `social_group_wall` | `/groups` manage · `/messages?group=` chat |
| **Activity crew chat** | Same wall; `social_groups.type === 'activity'`, `activityId` set | `/messages?group=`; roster from `activity-group-chat` service |
| **Fixed demand signal** | **`member_availability`** | No activity crew chat until someone hosts a separate **Activity** |

Wall post policy (`all_members` | `admins_only`) applies to group/roster threads. Unread for group threads uses membership `wallLastReadAt` + `chatPreview` on `GET /me/groups`.

## Place — catalog (`PlaceKind`)

**Place** = a real spot on the map (trail, camp, venue, outdoor_other). **Do not** use “venue” or “location” as product nouns (`LocationDTO` is storage; explore query is `?panel=places`). **Do not** say “destination place” — a trail **is** a Place.

| Say | Meaning |
|-----|---------|
| **Place** | Where outings happen — organize picker, trail/camp detail, `activity.locationId` |
| **Place kind** | `hiking` \| `camping` \| `event` \| `outdoor_other` (`PLACE_CATALOG_KINDS` in code) |
| **Place catalog / registry** | Approved **place** rows — `GET /places/catalog` (organize picker) |
| **Activity anchor** | Minimal place row for `activity.locationId` only (`publication: anchor_only`) |

**Activities** are not places — they reference a place via `locationId`.

| Place kind | Product | Public URL (today → CPC target) |
|------------|---------|----------------------------------|
| `hiking` | **Trail** (not “hiking spot”) | **`/place/:id`** |
| `camping` | Camping spot | **`/place/:id`** |
| `event` | Event / meetup venue | **`/venue/:id`** |
| `outdoor_other` | Parks, beaches | **`/place/:id`** |

**Storage:** Mongo `locations` (place rows). Amenity rows live in **`facilities`** — trails/camps stay **places** ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4).

---

## Facility — amenity catalog (`FacilityKind`)

**Facilities** are **not** places. They are amenities (toilet, rest area, parking, water, viewpoint, …) and **member outdoor shop pins** — separate from **operator shop** storefronts.

| Field | Meaning |
|-------|---------|
| `destinationId` | Required — published Destination (Hatta, …) |
| `parentPlaceId` | Optional — amenity **on** a trail/camp (rest stop along route); `null` = destination-scoped only |
| `facilityKind` | `toilet`, `rest_area`, `parking`, `outdoor_shop`, … |
| `registeredByUserId` | Member or admin provenance (no “contribute API”) |

**Place detail** lists facilities with **`parentPlaceId = this place`** first — not “every facility in the same `destinationId`” when scoped by parent site (`apps/api/src/lib/place-nearby-facilities.ts`).

**Public URL (target):** `/facility/:id`. **FAB:** **Add → Facility** ([`CREATE_FLOW.md`](./CREATE_FLOW.md)).

---

## Shop — three layers (operator vs map pin)

| Layer | Who | Product | Surface |
|-------|-----|---------|---------|
| **A — Member-submitted shop place** | Member **Add → Shops** (`add.place.shop`) | Gear shop **on the map** (informational Place) | `POST /me/places` — public `/place/:id` when approved; **no** operator desk; **no** product catalog |
| **B — Catalog place** | Admin / import | Listed shop place; claim toward Pro | Admin places; optional pin |
| **C — Operator shop** | Pro **tenant** (shop owner) | Operator **storefront** + desk; publish activities to join | `/publisher/:publisherId`, `GET /publishers/:publisherId`, **operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)** / **`/workspace/*`** |

**Operator** umbrella: same person may run **guide**, **agency**, or **shop** tenant — all publish via **`/workspace/*`** ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md)). **Do not** create a shop tenant from FAB Add.

**Shop listing lifecycle (layer B → C):** catalog → claimed (Pro) → managed — see [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §1.4.

**Wire today:** community pins may still use `locations` + `community-shop` tag until **CPC-2** backfill.

## Accounts, members, and hosts (canonical)

**Full tier / role / route map:** [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) (community · professional · business).

One **user** account. Capabilities stack — they are not separate products.

### Join as a member (everyone)

Anyone can explore and join outings after **basic signup**:

| Requirement | Product | Code / route |
|-------------|---------|----------------|
| Account + verify | Email/password or Google + **OTP** | `/signup`, `/verify` |
| Member details | **Age** (DOB), **gender**, **location consent** (GPS city; GCC country inferred when possible) at signup | `/welcome` → primer + browser geolocation; `PATCH /me/profile/signup-details` |
| Languages | Optional on profile (member details) | `PATCH /me/profile` · Profile / Settings |
| Default role | **Participant** — browse map, RSVP, request to join, demand posts, friends, follow | `UserRole.PARTICIPANT` |

**Profile completion** = member details above (DOB, gender, location consent) — `signupProfileComplete` on `GET /me/profile`; **`profileComplete`** on **`GET /me/status`**. Required before **Host** (community host). Seeking and Add do not require it beyond signed-in member.

This is **not** hosting. No tenant is created until profile is complete and the member opens Host (API provisions a personal guide tenant).

### Publish trips (organizer / operator)

The **publishing actor is always a user** (human on the activity). They publish **as themselves** (friend / individual pro) or **on behalf of a business** they own or belong to (`x-tenant-id`). Businesses are **tenants** with a **storefront** — not a substitute for the user account.

| Path | Product | Paid trips? | Code (today) |
|------|---------|-------------|--------------|
| **Community (friend)** | Free / shared-cost outings after profile complete | **No** | `publishingPurpose: community`, `canPublish` |
| **Pro — Individual** | Licensed-style **guide** brand | **No** (free + shared only) | `hostProfileType: individual`, `publishingPurpose: professional` |
| **Pro — Business** | Must pick **subtype** (Shop, Tour agency, E-commerce, Hospitality, …) | Agency / business rules | `hostProfileType` + `TenantBusinessMode` |
| **Pro — Partner** | Campaign / hospitality partner (detail later) | Campaign-linked | Planned |

**Do not conflate:** **Shop** = outdoor retail + directions (often a map pin). **Tour agency** = operator you join remotely. **Partner** = campaign/hotel-style host — not a gear shop.

**Shop listing lifecycle:** **catalog** (admin-added place/shop) → **claimed** (Pro verification) → **managed** (owner console). See `DOMAIN_CANONICALS` §1.4.

**friend host (Host on map):** **`profileComplete`** on `/me/status` → `publish.canPublish`; API auto-provisions a community tenant. **Host** badge → `publish.isCommunityHost` after first hosted activity **or** Demand signal pin.  
**Pro:** `/profile/pro-membership` — Individual, Business (subtype required), or Partner applications via `host_applications` where required.

### Business account from profile

Any member may add a **business hosting identity** without replacing their personal account:

| Concept | Product | Code |
|---------|---------|------|
| Business creator | Becomes **tenant owner / admin** | `MembershipRole.TENANT_OWNER` on new tenant |
| Team | Owner invites **admins** and **guides** | `/host/team`, `POST` org team APIs; roles `TENANT_ADMIN`, `TENANT_GUIDE` |
| Publish on behalf of business | Same **user** publishes with **tenant** scope (`x-tenant-id`); picker in console / Host when linked | `/host/activities` |
| Publish as self | Individual or community tenant | Same user; no business header |

Entry UI: Profile → **Pro Membership** (`/profile/pro-membership`) or **`/profile (operator host)?kind=agency`** (and shop variant). There is not yet a single “create business” toggle that skips the host-application flow.

### Public surfaces (do not merge)

| Surface | Who it represents | Route |
|---------|-------------------|-------|
| **Member profile** | The **person** (participant or host human) | `/member/:userId` |
| **Operator brand profile** | The **business** publisher (tenant) | `/publisher/:publisherId`, `/publisher/:publisherId` (`PublishingProfileKind.shop` → `/publisher/:publisherId`) |
| **Self hub** | Signed-in account settings | `/profile` |

**Follow** and **map publish notifications** attach to the **user id** of whoever published (owner or guide user on the activity), not to the tenant slug. See [`COMMUNICATION.md`](./COMMUNICATION.md) and `profile-viewer-access` for peek visibility rules.

### Participation modes (planned — see [`CREATE_FLOW.md`](./CREATE_FLOW.md))

| Mode | Member action | Host |
|------|---------------|------|
| **`rsvp`** | **I’m going** — instant; adds to Up next | See who’s going |
| **`approval`** | **Request to join** — host approves | Approve / reject queue |

**Not** the same as `joinMode` (`open` \| `private`), which controls map visibility only.

**Who may see full activity detail vs map peek** is **detail exposure** (viewer access), not `participationMode` or `joinMode`. Resolvers and policy matrix: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §15.

**Host defaults:** Event → `rsvp`; Hiking, Camping, generic Activity → `approval`. Creator can toggle on all Host paths.

## Host vs Operator vs organisation in copy

| Context | Say | Avoid |
|---------|-----|--------|
| Umbrella (any publisher) | **Operator** (desk identity), **operator desk** (operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)) | **Organisation** in UI |
| Individual on this outing | **Host**, **Hosted by** | Organizer; organisation |
| Individual guide | **Guide**, **guide profile**, **guide desk** | — |
| Licensed business | **Agency**, **agency profile**, **agency desk** | — |
| Gear seller | **Shop**, **shop profile**, **shop desk** | — |
| Code / filenames / API | `tenantId`, `/workspace/*`, `x-tenant-id`, operator desk modules | Product copy uses **operator**, **host**, **shop** — not organisation |

Helpers: `src/content/workspaceVocabulary.ts` — `publisherDeskSurfaceLabel()`, `workspaceProfileLabel()`, `normalizeWorkspaceBrandKind()`.

### Internal code identifiers (Phase 14)

| Prefer in new code | Deprecated alias | Notes |
|--------------------|------------------|-------|
| `hostTenants`, `canPickHostTenant`, `eventHostName` | `hostOrganizations`, `canPickHostOrganization`, `eventHostOrganization` | Activity publish forms |
| `BecomeHostFormState` | `BecomeOrganisationFormState` (deprecated) | Become-host wizard |
| `HOST_CONSOLE_LINKS` | `ORGANISATION_CONSOLE_LINKS` | Console nav constant |
| `resolveProfileHostKind()` | `resolveProfileOrganisationKind()` | Profile hub |
| `hostName` (signup) | `organizationName` | Wire field on `/auth/register` |
| `hostDetails`, `shopId` (tenant profile JSON) | — | GET tenant profile sends `hostDetails` and `shopId` |
| `GET /platform-ops/places` (staff CRUD) | `GET /platform-ops/locations` | Deprecated alias (OpenAPI) |
| `shopId`, `PATCH /workspace/tenant-profile` + `x-tenant-id` (desk) | — | Mongo collection stays `merchant_profiles` (C6 internal dual-write) |
| `GET /publishers/:publisherId` (operator brand profile) | — | One public operator storefront read |

### Capabilities by host kind

| Kind | Paid trips | Typical trips |
|------|------------|---------------|
| **Guide** (individual) | No | Free / shared-cost community trips |
| **Agency** | Yes | Licensed guided adventures |
| **Shop** | N/A (no in-app checkout) | Outbound website + map/contact profile |

## Person vs User

| Term | Meaning | Use in new code |
|------|---------|-----------------|
| **Person** | Who someone is on the trail — profile, bio, explore card | Product copy, `PersonPublicProfileDTO`, `personProfilePath()` |
| **User** | Auth account — email, roles, suspension | `UserDTO`, `AuthContext`, admin auth actions |

The route `/member/:userId` uses a user id in the URL (storage key). In UI, prefer **member** or **person** over **user** unless discussing login or admin.

## Host subtypes (same tenant row)

| Subtype | Role | Map pin? | Manage |
|---------|------|----------|--------|
| **Individual Pro** | Member with Pro membership; public intro at `/member/:userId` | No | `/overview` (operator entry) desk; community host / publish via `canPublish` |
| **Agency** | Business host; paid trips | No | operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`) (agency modules) |
| **Shop operator** | Outdoor retail storefront + optional map pin | Pin optional; online-only allowed | operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`) + `/publisher/:publisherId` |
| **E-commerce** (Business Pro) | Online-first retail | Optional pin | TBD |
| **Hospitality** (Business Pro) | Hotels / venues | Often pin + campaigns | TBD |
| **Partner** (Partner Pro) | Campaign host | Pin + feeds (future) | TBD |

Shop identity: **tenant** (Pro Membership onboarding) + **merchant profile** (`/profile (operator host)?kind=shop`), linked via `merchant_profiles.tenantId`.

## Legacy → domain naming

| Legacy term | Prefer in new code | Keep unchanged |
|-------------|-------------------|--------------|
| Location | **Place** (entity) | HTTP **`/places`** (legacy `/locations` alias); collection `locations`; `LocationDTO` — storage name only |
| Venue | **Place** (word) | Explore panel `?panel=places` — not a second entity; map `source: venue` normalizes to `place` |
| `/host/*`, `/workspace/*` SPA | Inbound redirects | Canonical operator-host desk SPA (`NAVIGATION.md` § Operator console; HTTP `/workspace/*`); HTTP `/workspace/*`; `/publisher/:publisherId` is not a storefront |
| Merchant | Shop | `merchant_profiles`, `/merchant/:id` redirect |
| Organizer | Host (outing) or operator (desk) | — |
| Tenant | Operator storefront row | `tenants`, `x-tenant-id` |

## Page renames (routes unchanged)

| File / export | Route | Notes |
|---------------|-------|-------|
| `TenantStorefrontPage` | `/publisher/:publisherId`, `/publisher/:publisherId` | Public business brand profile |
| `src/publisher-workspace/desk/Overview` (`Overview`) | `/overview (operator host)` | **Operator desk** hub (HTTP `/workspace/*`) |
| `src/publisher-workspace/desk/Activities` (`Activities`) | `/catalog/occurrences` | Tenant activity list + manage sheet |
| `src/publisher-workspace/desk/Bookings` (`Bookings`) | `/requests` | Commitment ledger (Bookings) |
| `src/publisher-workspace/desk/PublishingProfilePage` | `/profile` (operator host) | `PublishingProfilePanel` by `PublishingProfileKind` (`?kind=`) |
| `ProfileProMembership` | `/profile/pro-membership` | Pro / agency / shop applications — **not** community host / publish (`canPublish` via profile complete) |
| `TenantStorefrontPage` | `/publisher/:publisherId`, `/publisher/:publisherId` | Operator brand public profile |
| `pages/platform-ops/Operators` | `admin.*` `/operators` | Admin **Operators** — publishing applications and tenant rows |

**Code folder:** `src/operator/{desk,public,apply}/`. **UI:** Host / Guide / Agency / Shop desk per `workspaceVocabulary.ts`.

## Place catalog vs activity anchors

| Concept | Meaning | API | On explore map? | In organize picker? |
|---------|---------|-----|---------------|---------------------|
| **Catalog place** | Admin-published or member-submitted place (approved) | `GET /places/catalog`, `GET /places/:id` | Yes (`source: place`) | Yes |
| **Pending contribution** | Member/host submitted, awaiting admin | `status: draft` | No | Yes (caller’s drafts in registry) |
| **Activity anchor** | `locationId` for custom outing label only | Created with `activityAnchor: true` | **No** (`registryListed: false`) | No |

**Host hiking/camping** picks a **catalog place** (`registryPlaceId` wire field) or uses a **custom label** + **activity anchor** row. **Member-submitted shop places** use `PlaceKind.shop` on the map (`/place/:id`). **Shop operators** are **tenants** at `/publisher/:publisherId` (+ optional map pin).

**Publish pipeline (frontend):** `src/services/sessionPublish.ts` → `POST /host/activities` via `buildSessionPublishPayload`.

## Explore browse — `OutingCategory` and `OutingTopic`

Scheduled hosted outings on the **Activities** map layer carry plan metadata (not used on the Places catalog layer):

| Field | Values (examples) | Set by |
|-------|-------------------|--------|
| **`outingCategory`** | `hiking`, `camping`, `events`, `rideshare`, `activities` | Host flow catalog on publish; derived on read when missing |
| **`outingTopic`** | `climbing`, `trail_run`, `workshop`, `community`, … | Host **Activity** type chip → Mongo; leftover rows may derive from `requirements` (“Activity type: …”) |

**Browse filters:** map pills (`filter=hiking`, …) use category; under **Others**, `subtype=events|activities` then optional `outingTopic` for general activities. See [`NAVIGATION.md`](./NAVIGATION.md) § Browse defaults.

**Compose intents (separate lifecycles):** **Host** (`host:*`) → hosted `activities`;| **Host** | **Demand signal** (`signal=free` / fixed slot) → `member_availability`; **Add on map** (`add:*`) → place + **facility** catalog submits. Product detail: [`CREATE_FLOW.md`](./CREATE_FLOW.md) · [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4.

## Identity, routing, and audit

Every durable entity has a **stable UUID** in Mongo and a **canonical public route** (see `packages/shared-types/src/entity-path.ts`).

| Entity | Collection / store | Primary id | Public route |
|--------|-------------------|------------|--------------|
| **User** (auth + profile) | `users` | `user.id` | `/member/:userId`, `/profile` (self) |
| **Operator** (publishing tenant) | `tenants` | `tenant.id` | `/publisher/:publisherId`, `/publisher/:publisherId`; individuals `/member/:userId` |
| **Place** (catalog) | `locations` | `location.id` | `/place/:id`, `/venue/:id` — map `source: place` |
| **Facility** (amenity) | `facilities` | `facility.id` | `/facility/:id` — map `source: facility` |
| **Destination** (curated hub) | `areas` | `destinationId` (= legacy ids) | `/destination/:slug` — **no map pin** |
| **Activity** (hosted outing) | `activities` | `activity.id` | `/activity/:id` — map `source: activity` (`activity:{id}`) |
| **Demand signal** | `member_availability` | `userId` + slot id | Map `availability:{userId}:{slotId}` — not `/activity/:id` |
| **Leftover Find-as-activity** | Converted on API boot then dropped | — | Not a product path (`retired-seeking.convert-and-drop-mongo`) |

**Registration:** members via `/signup` + OTP; Pro / agency / shop via `POST /me/pro-application` (collection `host_applications`) → tenant provision; catalog places/facilities via **member submit** (`POST /me/places`, `POST /me/facilities`) + admin approval — FAB label **Add on map**, not an API noun.

**Audit:** `audit_logs` records actor, action, `entityType`, `entityId`, optional `tenantId`, and `metadata`. Host activity lifecycle actions include `activity.create`, `activity.publish`, `activity.duplicate` (server draft copy, new id), `activity.cancel`, etc. Admin UI: **`admin.*`** `/audit-log`.

**Reorganize vs duplicate:**

| Flow | What happens | New activity id? |
|------|----------------|------------------|
| **Publishing workspace · Duplicate** | `POST /workspace/activities/:id/duplicate` → draft in workspace | Yes — audit `activity.duplicate` + `metadata.sourceActivityId` |
| **Explore · Reorganize on map** | `?create=activity:…&hostFrom=:activityId` → FAB wizard prefill → publish | Yes — `activity.create` with optional `metadata.sourceActivityId` (`clonedFromActivityId` on create body) |

Reorganize never updates the source row; venue registry ids are **reused** when the draft still points at the same registry place.

## Product rules (stable)

1. Typed place URLs — `/trail`, `/camp`, `/event`.
2. Activities stay at `/activity/:id`.
3. No agency/guide **person** map pins; **Shops** may use an operator **map pin** (Shops lens) plus `/publisher/:publisherId`.
4. Operator public profile — description, contact, listed activities to join, outbound website; no product catalog or in-app checkout on this seam.
5. API paths may say `locations` / `merchant`; product copy says place / shop.
6. FAB compose taxonomy and participation — [`CREATE_FLOW.md`](./CREATE_FLOW.md).

**Naming adoption:** complete for frontend symbols — see [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md). Deferred: tenant/merchant collapse (shop dual-write) in [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §7 **C6**.
