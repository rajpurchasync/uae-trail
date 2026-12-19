# Create flow — trip, place, and crew registry

> **Monorepo / adapter instance spec** for create/registry UX in this workshop. **NPS create seam:** `packages/platform-domain/docs/NEUTRAL_PLATFORM_CREATE_COMPOSE.md` — neutral intake kinds and compose skeletons.

**Canonical map** for **create / registry flows** (publish an outing, submit a place, post a demand signal). Read this before changing intent sheets, create wizards, join CTAs, or participation behavior on the full instance.

**Explore is discovery** (`/discover` map, `/discover/sessions` and sibling segment catalog paths). It is **not** the create product. Per-tab **FABs are launchers** into these flows; `?create=` is the create-flow session on the **current surface** (`/discover`, segment list paths, later `/plan`).

**Canon:** [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4 + **`MIG-PLATFORM-COMPOSE-OPERATOR-2026`** ([`platform-governance.json`](../scripts/governance/platform-governance.json)).

**Create wire (shipped emit):** `?create=` → **`activity:*`** \| **`place:*`** only (leftover `offering` / `intent` / `host` / `add` / `availability` / `seek` tokens are **rejected**). Parser: [`packages/shared-types/src/create-route.ts`](../packages/shared-types/src/create-route.ts). Create URL **kind** (`hiking` · `camping` · `event` · `rideshare`) is not Activity **form** (`event` · `package` · `campaign` on `ActivityDTO` — UPL “outing” is member copy for the Activity, never a form value). **Person calendar** is **`?signal=free`** ([`person-signal-route.ts`](../packages/shared-types/src/person-signal-route.ts)) → **`PUT /me/availability`**. **Wishlist** → **`POST /me/wishlist`** only ([`saveWishlistTarget`](../src/wishlist/saveWishlistTarget.ts) — not create). **Operator** schedule + workspace → SPA **operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)** (tenant HTTP **`/workspace/*`**). Guards: `createWireEmitGuard`, `migPlatformComposeOperatorProgramGuard`.

**Vocabulary (UI):** Tab FABs **Create session** · **Add place** · **Demand signal** (`signal=free` — open or fixed slots; not create compose). No stale top-level Host · Find crew · Add menu. **Compose** stays reserved for **message / email compose** later. **My Plans** (`/plan`) **Add a Plan** sheet = **Set a Goal** · **Want to go** only; publish an outing uses **`?create=`**; post demand uses **`?signal=free`** → **`PUT /me/availability`** (wire).

**Vocabulary (wire):** See [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §1.7. Legacy `host` / `seek` / `add` tokens are **not** emitted from `src/`.

**URL updates:** Browse/list filters and My Plans hub query (`?planSheet=`, tabs) commit via `applyProductSearchMutation` (`src/routing/productSearchMutation.ts`); explore browse also uses `syncExploreUrl`. Query reads use React Router `useSearchParams` (via `useProductSearchParams`). Do not call raw `history.replaceState` for product navigation.

**Domain lens** ([`DOMAIN.md`](./DOMAIN.md) § What · Where · Who · How): **Host (create `activity:*`)** → hosted **Activity** only. **Fixed time+place demand** can be a **thin Activity** (`activity:*`) or a fixed **`member_availability`** slot (map `source: availability`). **Open demand signal** (`signal=free`) → **`member_availability`** open calendar — **not** an Activity row. **Add on map (`place:*`)** → **Where** (Place or Facility). **Joining a trip** is **How** on a hosted **`activityId`** (RSVP / request) — separate from posting a demand signal. **Who** (Person / Host / Operator) is chosen when publishing or on detail — not a FAB branch.

**Publishing:** The **host is always a signed-in user**. **Host** shows **Publish as** when the member has multiple activity-capable tenants (`ActivityPublishAsField`); wire uses `x-tenant-id` ([`MEMBER_MODEL.md`](./MEMBER_MODEL.md)). **Operator desk** (any publishing kind) is SPA **operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)** (HTTP **`/workspace/*`**) — not on the FAB.

Companion docs: [`DOCS_INDEX.md`](./DOCS_INDEX.md), [`NORTHSTAR.md`](./NORTHSTAR.md), [`MEMBER_MODEL.md`](./MEMBER_MODEL.md), [`DOMAIN.md`](./DOMAIN.md), [`NAVIGATION.md`](./NAVIGATION.md), [`COMMUNICATION.md`](./COMMUNICATION.md), `src/explore/exploreCopy.ts`.

Code (today): `src/create/` (session + kind tiles) · `src/explore/exploreCreateWire.ts`, `CreateKindSheet.tsx`, `PersonSignalOpenSheet.tsx` (`signal=free`), `createWizardDraft.ts` / `createKindFlows/*`, `addFlow.ts`. **`/plan` has no create FAB** — goals/wishlist are engagement on Saved tab (`planSavedCopy.ts`).

**Status:** Create writes **activity · place** + person signal **`signal=free`** + operator **operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`)** shipped (see [Shipped create surfaces](#shipped-create-surfaces)).

**Last updated:** 2026-11-28

---

## Voice

**Nomadtable-style:** warm, plain, crew-first â€” not host-console or architecture language.

| Prefer | Avoid |
|--------|--------|
| I would like toâ€¦ | Create (OK in casual copy) |
| **Create session** · **Add place** · **Demand signal** | **Compose** (FAB), legacy Host · Find crew · Add on map in new copy |
| I'm hosting / I'm looking for people | Separate top-level **Find** menu |
| Add a place or facility on the map | **Contribute** as API name; backend = place/facility **submit** |
| Going from | Meeting point Â· Leaving from (in activity flows) |
| Iâ€™m going | Request to join (when RSVP mode) |
| Request to join | Host approval workflow (in consumer copy) |
| Do people need my OK to join? | Participation mode Â· joinMode architecture |

---

## FAB entry (per tab — skip to options)

Tab context is known. **Do not** show `I would like to…` / legacy Host · Find crew · Add menus from tab FABs. Resolver: `src/explore/create/createFabEntry.ts`.

| Tab FAB | Opens first | Wire |
|---------|-------------|------|
| **Create session** (Activities map/list) | Hiking · Camping · Rideshare · Others | `create=activity` (kind grid) |
| **Add place** (Places map/list) | Hiking Trail · Camping Spots · Facilities · Others | `create=place` |
| **Post open demand signal** (coordination tab / matching) | Open or fixed demand (`PersonSignalOpenSheet`) | `signal=free` |

Kind pick → wizards: `createWizardDraft` (activity), `addFlow` (place). Demand FAB → `PersonSignalOpenSheet` (`signal=free`). Optional fixed time+place can also flow through hosting wizard (`activity:*`) when product requires an Activity row.

**My Plans** (`/plan`) has **no tab FAB**. Supply create/publish and person **demand** (`signal=free`) launch only from surfaces with a create FAB (Discover, list, Home handoff) via **`?create=`** / **`?signal=free`**. Goals and **Want to go** are inline on **Saved** (`POST /me/goals`, `POST /me/wishlist`); optional deep link `?planSheet=goal|wishlist`.

Optional combined menu: `create=menu` (`CreateKindSheet`) — not used from tab FABs.

**Disambiguation:** Bottom nav **Plans** (`/plan`) = Up next, Joined, Hosted, Requested, Saved, goals, availability. Explore/list FABs start create/publish or demand; `/plan` only lists commitments and engagement (goals/wishlist).

**Layout:** Mobile stays a peek sheet you pull up to full screen. Tablet and desktop (`md+`) use **one scrollable form page** for all text/choice fields, then separate full screens for map pins, photos (when needed), and publish/review. Warm tone; section headings on wide forms. See [`NAVIGATION.md`](./NAVIGATION.md) § Explore FAB.

## Level 2 — Host (activity kinds)

Kind grid (hiking, camping, rideshare, event, other activity) → hosting wizard. Wire: `activity:<kind>`.

## Product pillars vs create wire

| Product pillar | FAB / Plan entry | Wire |
|----------------|------------------|------|
| **Activity** (Create Trip) | Trips tab FAB; create from Plan | `create=activity:<kind>` |
| **Place** (hub/site — event venue, generic site) / **Facility** (trail, route, camp spot, shop unit, amenity) | Places tab FAB | `create=place:<kind>` \| `place:facility:<kind>` — catalog `catalogWriteTarget: facility` **units** → **facilities** (SG-8) |
| **Demand signal** | Coordination tab FAB; Plan demand section | `signal=free` (open days). Fixed slot → `PUT /me/availability`; optional time+place Activity → `activity:<kind>` |

**Compose route guard:** sign-in only before wizards open. **Host** `publish.canPublish` runs at the hosting wizard **publish** step; Add / availability never use publish gate on the route layer.

### Create entry vs post-publish links

| Layer | When | Mechanism | Examples |
|-------|------|-----------|----------|
| **Compose entry** | User starts a wizard | `?create=…` + optional `writeCreateWizardSession` scope (`launchCreateWizard`) | Host from place card · linked rideshare from parent activity · map offer ride (explore bridge prefill) |
| **Activity graph** | After publish / host tools | API updates on `activities` | `linkParentToRideshareActivity`, paste link panels, `linkedActivityId` / `linkedRideshareActivityId` |
| **Plan / social** | Commitments, not map create | `/plan`, wishlist, goals | Want to go (`POST /me/wishlist`); mark availability → explore `signal=free` |

Do not bounce consumers to `/discover` for compose when `createFlowPath` can keep the current surface (`/home`, `/discover/sessions`, `/plan`, `/activity/:id`).

**Demand signal** (`signal=free`) entry: FAB **Post open demand signal** · `planAvailabilityPath()` · `/matching` **Available** facet. Optional time+place Activity opens the hosting wizard (`activity:*`).

## Level 2 — Demand signal (member_availability pillar)

| Mode | User meaning | Wizard | Gates |
|------|--------------|--------|-------|
| **Post on map** (fixed) | Time/place window for company | Hosting wizard → **Activity** (`create=activity:*`) | Sign-in; publish gate at publish step |
| **Open demand signal** (flexible) | Days + activity modalities — **open to join** (participant lane). *Transitional:* optional **guide** capacity + `engagementTerms` until **operator offerings** ship; paid hire → desk offerings, not availability. | `AvailabilitySlotEditor` → `PUT /me/availability` (`signal=free`) | Sign-in; guide capacity → `guideProfileComplete` (legacy path) |

**NPS target (offerings seam):** Professional guide / mentor / consultancy listings are **operator desk offerings** (`packages/platform-domain/docs/NEUTRAL_PLATFORM_OFFERINGS.md`) — parallel to **sessions** (trips, classes, workshops). Intent stays a simplified personal signal only.

**Demand signal browse (Available facet on `/matching`):** directory of everyone who saved demand signals with slots in the selected date range (`GET /explore/people/availability`) — optional map area / activity filter only; **not** personalized match to the viewer. Day + activity-type **notifications** and optional post-save **hosted outing** preview are separate.

**Map read path (fixed demand signal):** id **`availability:{userId}:{slotId}`**, `source: availability` on explore map; manage via **Plan** / **`PUT /me/availability`**; peek **View profile** + **Message** (no activity join). Hosted outings remain `activity:{id}` with participation on **`POST /participations`**.

### Hosting (was Organize)

| UI label | Maps to | Default participation |
|----------|---------|------------------------|
| **Hiking** | `activityType: hiking` | Host approval |
| **Camping** | `activityType: camping` | Host approval |
| **Event** | `activityType: event` | Open RSVP (**I'm going**) |
| **Activity** | Generic friend plan (see below) | Host approval |

**Hiking and camping** take the meeting point from the chosen place. Edit opens search, a map pin, or coordinate edit. **Hiking host wizard** starts with the title, when, an approved catalog place, and the meeting point. **Hiking and event** **What to bring** is a packing checklist (must-have vs nice-to-have, with typical hiking kit defaults). **Strict** join requires ticking every must-have and a full-name digital signature; **Lenient** only shows the list. The last step before publish is where you live or start the drive. **Use my location** or an optional pin names the community and city (for example Al Barsha, Dubai). The consented coordinates are stored as `originLat` / `originLng` with `originLabel` so later matching can find people leaving from the same place. The label is what the host sees.

**Host / publish** requires **profile completion** (`profileComplete` on `GET /me/status` — same member details as `/welcome`). `publish.canPublish` provisions a community tenant on first check. Gate failure → `/welcome?redirect=…` (not Pro Membership). **Join / participate** requires **sign-in**, not profile completion or a safety profile. **Rideshare host** selects a saved car (`/profile/vehicles`, `GET /me/vehicles`); riders see make, model, color, and year. **Community rideshare destination** (wizard **To** step) searches outing meeting points and approved catalog places (`GET /geo/rideshare-destinations`). A new place needs a hike/camp/spot kind, **a photo**, and a pin inside a published area (region and country come from that area) via `POST /me/places`; the ride stays in review until the place is approved. **Pro** hosts pin any destination on the map. Back from **My cars** or **Safety** during the wizard returns to the host step at the same scroll position with that control focused. **Pro membership** (`/profile/pro-membership`) adds a **guide**, **agency**, or **shop** public profile — not community Host / publish. **Paid** pricing (`canHostPaidActivities` = linked business tenant) requires publish-as **agency, shop, or partner**. Individual professionals (no business license on platform) stay **free + shared** only.

**Activity form (host / publish):** `event` (dated plan, default) · `package` (one joinable productized Activity, not SKU tiers) · `campaign` (groups child event/package rows; join the child). friend / community / pro-guide Host → `event` only. Package and campaign use the same gate as paid: publish-as **agency, shop, or partner**. **Bundles (shipped):** campaign `childActivityIds` + optional validity window — see `packages/shared-types/src/catalog-supply-spec.ts`. **Recurring series (not on wire yet):** `SessionRecurrenceRuleSpec` in the same module; desk repeat UI comes after materialization is defined (`platform-domain` § Operator desk M5).

**Operator desk create (do not mix surfaces):** **Plans/trips** (`event`) → operator host occurrences catalog **new** route — **OccurrenceCreatePage** → map **CreateWizardRouter** (no `form` query on this route). **Packages / campaigns** → occurrences catalog only (`operatorDeskProgramCreatePath`: `form=package|campaign` + `create=1`) — **ProgramCreateSheet**. **Services (listings)** → operator host catalog **listings**. Post-create: manage, **Bookings** (`PUBLISHER_DESK_REQUESTS_PATH`), roster, edit via catalog row menus. **Per-activity/campaign analytics** — not shipped (overview/workspace hub placeholders only).

**Supply publish spine (same DB + API — UI may differ):** One write path for hosted **session/program** rows (`activities` collection, `POST/PATCH /workspace/activities`, `POST …/publish`). FE stack: **draft adapters** (`sessionPublish` for map wizard drafts · `catalogProgramPublish` for desk programs) → **`buildSessionPublishPayload`** (`sessionPublishPayload.ts`) → **`createWorkspaceSession`** (`workspaceSessionPublish.ts`) → **`tenantActivityClientApi`**. Participation/roster always on the published row — not a second create API per surface.

| Surface | Activity create UI | Enters spine via |
|---------|-------------------|------------------|
| **Consumer** (map, list, home, plan) | `?create=activity:*` → **CreateFlowShell** → **CreateWizardRouter** → wizard | `runCreateWizardPublish` → `publishSessionFromDraft` |
| **Operator desk** (plan) | **OccurrenceCreatePage** (same **CreateWizardRouter** / wizard) | same |
| **Operator desk** (package/campaign) | **ProgramCreateSheet** on activities catalog | `publishCatalogProgramSupply` |
| **Platform ops** (`admin.*` `/activities`) | No supply create — moderation + tenant-scoped publish/suspend; optional **Host on map** reuses consumer `?create=activity:*` | `publishActivity` / moderation APIs only |

**Compose vs create naming:** **`src/explore/compose*`** = consumer **URL-driven** activity/place wizards on discover surfaces (`activity:*`, `place:*`, `signal=free`). **`src/create/*`** = cross-surface launch helpers (`createFlowPath`, `launchCreateWizard`). **`src/console/desk/*`** = tenant workspace shells — not named Compose. Reserved product word **Compose** (future) = message/email — not outing publish.

**Activity pricing (host / publish):** one mode per outing — `free` · `shared` · `paid` — with a single indicative AED amount when not free. **No tiered price SKUs** and **no in-app payments** (amounts are informational; members settle with the host offline). **Who may set which mode** (`allowedActivityPricingModes`): everyone who can host → **free + shared**. **Paid** only when the member is **linked to a verified business** (`hostTiers.business`) **and** publishes as **agency, shop, or partner** — not as an individual guide (community / pro guide). External registration URLs are **parked** (not in product UI/API). **`package` / `campaign` programs** use **`packageInclusions`** (meals, stay, transport, guided outings, …) — combo copy, not checkout variants. **`campaign`** links child **plans/packages** guests join separately (`childActivityIds`).

### Fixed demand signal kinds (map window)

| UI label | Maps to (`AvailabilityKind` / fixed compose) |
|----------|-----------------------------------------------|
| **Rideshare** | `rideshare` |
| **Hiking** | `hiking` |
| **Camping** | `camping` |
| **Activities** | `event` (runs, jogs, general outdoors) |

Any signed-in member — no host approval; writes **`PUT /me/availability`** (fixed slot).

### Add on map

**Graph (SG-8):** **Place** = hub/site shell on `locations` (one place, **many** facilities). **Facility** = **participable unit** on its own row (`facilities`) — trail, spot, court, workshop room, shop visit, … — **`parentPlaceId`** required. **Session / Occurrence** anchors on Place and/or Facility (`locationId`, `facilityId`, optional **`itinerarySteps`** with per-step place/facility refs; multi-day → Composition children) — see platform [`NEUTRAL_PLATFORM_PLACE_FACILITY_GRAPH.md`](../packages/platform-domain/docs/NEUTRAL_PLATFORM_PLACE_FACILITY_GRAPH.md) §0.2. **Hiking** is not a Place type — `?create=activity:hiking` is **session** supply only. Member UI **destination** = **hub Place** label only.

| Branch | Examples | API |
|--------|----------|--------------|
| **Place (site)** | Event venue, generic outdoor site (`outdoor_other`) | `POST /me/places` |
| **Place (hub)** | Operator/member hub propose (`place.hub`) | `POST /me/places` / desk hub commands |
| **Facility (unit)** | Trail/route, camp spot, gear **shop pin** (FAB hiking/camping/shop), toilets, parking, water | `POST /me/facilities` (`facilityKind`, hub FK `destinationId`, **`parentPlaceId`**) — catalog `catalogWriteTarget: facility` wizards compose **site** Place shell + unit **facility** (`facilityIntakeCatalogPublish` → `facilityCatalogSubmit`) |
| **Facility (amenity)** | Amenity-only pins (`place:facility:*`, incl. legacy `outdoor_shop`) | `POST /me/facilities` |

**Not Add on map:** **Operator shop storefront** (Pro tenant, `/workspace/*` console, `EntityKind.shop` tenant) — separate **Pro membership** onboarding ([`DOMAIN.md`](./DOMAIN.md) § Shop layers C).

**Add on map uses place/facility pin** — not **Going from** (catalog rows are not trips).

**Submissions inventory:** `/profile/submissions` (redirect from `/contributions`) — pending moderation; no full public detail until approved ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4.1).

**Host place pick:** Hiking/camping use **`GET /places/catalog`** (see `DOMAIN.md` § Place catalog). Activity publish: **`POST /workspace/activities`** + **`POST /workspace/activities/:id/publish`** (`x-tenant-id`) via **`createWorkspaceSession`** / `tenantActivityClientApi` — see supply spine table above. **Platform ops place catalog** (trails, camps, event venues): `admin.*` `/places` (`PlatformOpsPlaces.tsx`; HTTP `/platform-ops/places`) — not the explore activity wizard (`addFlow` is member Add on map only).

---

## Organize â†’ Activity (general outdoors)

**Intent:** runs, climbs, workshops, social outings â€” fifth **outing category** (`activities`), not hiking/camp/event/rideshare.

**Wizard:** `host:activity` → **FLOW-05** (step order in `createKindFlows/activities.ts`, UI in `createWizard/steps/`):

1. **Activity type** â€” chip (run, climb, yoga, social, â€¦) â†’ `outingTopic` on publish
2. **Title** â†’ **When** â†’ **Where (meeting)** pin early
3. **Participants** (capacity + limits) â†’ **Who can join?** (public/private + approval vs RSVP)
4. **Price** â†’ instructions â†’ **Going from** â†’ transportation â†’ **Publish**

**Storage (v1):** `activityType: event`, `outingCategory: activities`, `outingTopic` from type chip, `participationMode` default `approval`.

Hiking / Camping / **Event** / **Rideshare** remain **separate** host branches (generic friend activity = `host.activity` in `createFlowCatalog.ts`).

---

## Event vs Activity (organize)

| | **Event** | **Activity** (generic friend) |
|---|-----------|-------------------------------|
| **Examples** | Trail run, marathon, group race, outdoor festival | â€œI want to runâ€, â€œneed a jog friendâ€, casual crew |
| **Organize entry** | Organize â†’ **Event** | Organize â†’ **Activity** |
| **Type picker** | Event wizard (title, when, â€¦) | **Activity type** chips (run, climb, â€¦) |
| **Default join** | **Iâ€™m going** (RSVP, no host queue) | **Request to join** (host approves) |
| **Creator toggle** | Can require approval | Can allow open RSVP |

Both use the same creator question:

> **Do people need my OK to join?**  
> - **No** â†’ **Iâ€™m going** (engagement; adds to profile Up next)  
> - **Yes** â†’ **Request to join** â†’ host approves â†’ Up next  

Toggle applies to **all organize kinds** (Hiking, Camping, Event, Activity) on the **audience** step â€” **Rideshare** is always approval. Defaults differ.

### Women-only audience

When organizers set **Women only** (stored as a `requirements` line), the API enforces join eligibility on **request to join**, **Iâ€™m going (RSVP)**, and **host approval**:

- Profile gender **`female`** â€” can join.
- **`male`** â€” blocked.
- **Missing gender** or **`prefer_not_to_say`** â€” blocked until the member sets **female** on their profile (signup/settings).

Code: `assertParticipantMeetsWomenOnlyRequirement` in `apps/api/src/domain/activity-audience-requirements.ts`.

---

## Participation model

**Separate from map visibility.** `joinMode: open | private` controls **map vs link-only**; do not overload it for RSVP vs approval.

### Field (shipped)

```ts
participationMode: 'rsvp' | 'approval'
```

| Mode | Member CTA | Host work | Profile |
|------|------------|-----------|---------|
| **`rsvp`** | **Iâ€™m going** | See whoâ€™s going; no approve queue | Adds to **Up next** immediately |
| **`approval`** | **Request to join** | Approve / reject requests | Up next after approval |

### Defaults by organize choice

| Organize choice | Default `participationMode` |
|-----------------|----------------------------|
| Hiking | `approval` |
| Camping | `approval` |
| Event | `rsvp` |
| Activity (generic) | `approval` |

### Detail / explore CTAs

| `participationMode` | Primary CTA | Secondary |
|---------------------|-------------|-----------|
| `rsvp` | **I'm going** | View details |
| `approval` | **Request to join** | View details |

**Full detail page vs map peek** is **not** `participationMode` or `joinMode` alone — it is **viewer access / detail exposure** (who may open `/activity/:id` with a full payload). Canonical model: [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) §15. UI maps API `viewerAccess` via `src/access/resolvePeekDetailAccess.ts` — do not add client-side policy.

**Consumer activity detail** (`/activity/:id`): **scroll layout** — published facts from the same L1 card as map peek (`buildActivityDetailPageShellCard`) + **Transport strip** (reachable by / vehicle lines from Host capture; **rideshare available** when linked; joined crew / host **Offer rideshare** when entitled). No Plan/Place/Roster/Transport tabs on the public route (`consumerDetailLayout`; embed/manage sheet keeps tabbed `ActivityDetailView`). **Participation → crew:** RSVP → `canAccessParticipantSurfaces: true` + welcome sheet; approval grants crew after host approve (`?joined=1`). Pending viewers see published facts + join CTAs only — no meeting precision or crew chat until entitled. **Pro** vs **host:** Pro unlocks roster / pre-join host profile per Layer 7 — not `canPublish`; transport create/link is crew/host (see [`MEMBER_MODEL.md`](./MEMBER_MODEL.md)).

**Engagement policy (L1 shipped):** `resolveActivityEngagementPolicy` drives **explore** `mapPeekActions` / `mapPeekStrips` and **detail** `presentation` on `GET /activities/:id`. **Peek + detail CTAs:** wire ids only (`executeActivityMapPeekAction`). **FE:** public activity scroll `ActivityDetailSections` — Getting there uses `ActivityPeekLinkedTransport`; peek `ActivityDiscoveryPublishedBody` in `MapPeekShell`. Embed/manage uses tabbed `ActivityDetailBody`. Navigation: [`NAVIGATION.md`](./NAVIGATION.md) § Activity detail.

---

## Demand signals — map and people — map and people

**Registry:** `member_availability` via **`PUT /me/availability`**. **Open** slots power People **Available** (no map pin). **Fixed** slots project to the explore catalog (`catalog-assembler.ts` + `availability-fixed-map-items.ts`) with id **`availability:{userId}:{slotId}`** and `source: availability`.

| Mode | Map | How others connect | Manage |
|------|-----|-------------------|--------|
| **Open** | No pin — People browse | Profile, message, notifications | Plan · Mark availability |
| **Fixed** | Public pin when visible | **View profile** · **Message** on map peek (no activity join) | Plan · `PUT /me/availability` |

When a member is ready to run a **dated hosted outing**, they use **Create Trip** → `POST /workspace/activities` + publish — participation is normal **`activity_requests`** on that hosted row.

### Linked transport (child rideshare activity)

Still applies to **hosted** parents: publish child rideshare with `linkedActivityId`. **Never** link a parent when publishing `activityType: rideshare`. Gates unchanged (`canPublish`, `canOfferTransport`).

**Catalog:** `src/explore/createFlowCatalog.ts`. **Tests:** `npm run test:explore-alignment`, `availabilityMapPeekParity.test.ts`.

---

## Host from an existing outing

From **Plan hosted** or operator desk: **Edit on map** opens explore with the matching Host wizard prefilled from the prior row (`createPrefillFromOccurrence.ts`). **Publish always creates a new activity id** (audit lineage via optional `clonedFromActivityId` on create).

**Duplicate** in the operator desk still creates a **server draft** for the leftover activity form — same source outing, different UX.

Deep link: `exploreHostFromActivityPath(activityId, kind)` in `src/explore/routing.ts`.

---

## Going from (activities only)

**Required** for all **Host** and **Fixed demand signal** flows (hiking, camping, event, activity, rideshare).

| Flow | Label | Notes |
|------|-------|-------|
| Host (all kinds) | **Going from** | Map pin + optional note; replaces leftover “Meeting point” in UI copy |
| Demand signal (all kinds) | **Going from** | Unify rideshare leftover “Leaving from” → **Going from** |
| Add (places) | **Pin on the map** / location | Not â€œGoing fromâ€ |

Validation: cannot continue without a placed pin (and label where applicable).

### Destination (registry — not the meeting pin)

Host **does not** infer **Destination** from meeting or going-from pins. **Destination** is admin-published (`destinationId`). **Place** rows carry **`place.destinationId`**. **Geo** (`geoRef`) comes from coordinates. Activities inherit curated geography through **`locationId` → place**.

| Host | Rule |
|------|------|
| **Public map** | Pick a **catalog place** from the registry; that place must have **`place.destinationId`** (staff links in `/platform-ops/places`). No separate destination field on activity publish. |
| **Custom trail name** (no registry row) | Host submits a **DRAFT** place (`POST /me/places`) with **pin**, **a photo**, and description. Destination is inferred from the pin; if none matches, host picks an existing destination or names a new one (`proposedDestinationName` → draft destination). City is stamped from the pin. Outing stays draft until admin approves the spot (and publishes a linked new destination); then the place is `registryListed`, the outing publishes, and host/company/guides are notified (`activity_venue_live`). |
| **Private** link-only | Not on public explore map; destination optional |

Publish gate (API): listed catalog requires **`destinationId`** + **`geoRef`** on the linked place (`assertActiveListedPlaceHasCatalogGeo`). Catalog gaps are filled by seed / geo migrations, not by inferring destination on each read.

**Add (place/facility):** **Hub Place** step first (compose id **`hubPlace`** — member UI may say **destination**) — then region and map pin; API **`POST /me/places`** (site/hub) or **`POST /me/facilities`** (units/amenities) with **`countryCode`** (required) and **`hubPlaceId`** (published hub validated server-side). **Lifecycle:** one member **submit** → pending on `/profile/submissions` — **not** draft + publish like hosted activities ([`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4.10). Authority: [`NEUTRAL_PLATFORM_PLACE_FACILITY_GRAPH.md`](../packages/platform-domain/docs/NEUTRAL_PLATFORM_PLACE_FACILITY_GRAPH.md) §0.1.

### Find (looking for)

Dedicated step **Destination & map pin**: choose published **Destination**, drop a pin → fixed slot on **`PUT /me/availability`** (`destinationId` + coordinates when set).

**`preferredArea`** (emirate chip on hiking/camp) is region copy only — not the **Destination** registry id. Destination + pin enables matching hosted outings in the same hub (notifications phased).

---

## Shipped create surfaces

| Area | Shipped | Code |
|------|------------|--------------|
| FAB **activity · place** kind menu + person signal (`?signal=free`) | ✅ | ✅ (`CreateKindSheet`, `exploreCreateWire.ts`) |
| FAB header “I would like to…” | ✅ | ✅ |
| `?create=` (`offering` / `place` / `intent`) only | ✅ | ✅ (`create-route.ts`) |
| Level-2 drill-down in one sheet | ✅ | ✅ |
| Skip duplicate type pickers | ✅ | ✅ |
| Host → Activity generic wizard | ✅ | ✅ |
| `participationMode` + RSVP API | ✅ | ✅ |
| **I'm going** CTA on detail | ✅ | ✅ |
| Going from label (host + seek) | ✅ | ✅ |
| Profile Up next unified feed | ✅ | ✅ |
| Warm copy pass in wizards | ✅ | ✅ |
| `outingCategory` / `outingTopic` on host publish | ✅ | ✅ (host create; map projection + Others browse filters) |
| Host **destination via place** (registry `place.destinationId` only) | ✅ | ✅ (`validateCreateWizardPlaceDestination`, publish gate) |
| Fixed demand signal **destination + pin** step | ✅ | ✅ (`hubPlace` on add wizards; `member_availability` fixed slot) |
| Add on map place **hub-first** | ✅ | ✅ (`hubPlace` step, **`hubPlaceId`** on submit; catalog wire `place.facility.*` + `place:facility:*`) |
| Host **custom spot → admin review** (pin + photo; city from coords) | ✅ | ✅ (`PENDING_CATALOG_PLACE_PREFIX`; auto-publish on place approve) |
| Person signal (`signal=free`) FAB sheet | ✅ | ✅ (`PersonSignalOpenSheet`, `PlanAvailabilitySection` variant `fab`) |
| Plan **Available** lens — hosted outing hint after save | ✅ | ✅ (`PlanAvailabilitySection` + `match-preview` when outings align) |
| Host publish — demand-signal count notice (explore map banner; operator activities list) | ✅ | ✅ (`hostPublishAvailabilityNoticeMessage` + `GET /explore/people/availability`) |
| Compose shell (`CreateFlowShell` — activity + place wizards; person signal overlay) | ✅ | ✅ (single `CreateFlowProvider`; crews FAB → `signal=free`) |
| Area match notifications (availability ↔ hosted in area) | ✅ | ✅ (`services/matching/availability-hosted-match.ts` — `notifyAvailabilityHoldersInAreaOfHostedActivity`) |
| Availability ↔ hosted (date + activity type; notify + FAB hosted preview) | ✅ | ✅ (`services/matching/availability-hosted-match.ts`, `GET /me/availability/match-preview` → `hostedOutings` only) |
| **People browse → Available** tab (all members with future slots in range) | ✅ | ✅ (`GET /explore/people/availability` — not match-preview) |

**Current code:** Emit **`activity:*` \| `place:*`** only. Person calendar: **`signal=free`**. Wizards: `createWizardDraft` + `createKindFlows` (activity), `addFlow` (place), `PersonSignalOpenSheet` (person signal). Plan wishlist: `saveWishlistTarget`. Operator console: `/overview (operator host)`.

### Module naming

**Do not add** a separate create-flow doc — rules live here and in [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.4.9.

| Rule | Meaning |
|------|---------|
| **`Explore*` on hooks/components** | Map/browse shell only (`useExploreMapViewport`, pin peek). **Not** FAB compose — compose mounts on `/discover` **and** discover segment list paths. |
| **`src/explore/create/`** | Cross-surface compose: URL state, guards, `CreateFlowShell`, activity-create prefill/reorganize. |
| **Product verbs in shell props** | `CreateFlowShell`: activity / place / intent wizard open flags (`intentOpenWizardOpen`, …). |
| **Wizard modules (catalog `wizard` field)** | `createWizard` (activity), `addFlow` (place). |
| **“Catalog” in code** | **Place/facility inventory** (`GET */catalog`). Activity wizards = `createKindFlows` — not catalog. |
| **“Plan” in code** | `/plan` schedule + goals/wishlist — FAB `planSheet` only. Compose emit: `activity` \| `place`. Person signal is `signal=free`. |
| **Compose flow ids** | `activity.*` / `place.*` via `composeFlowIds.ts`. |
| **`Explore` in URLs** | `explorePath({ create })` stays — that is the **route**, not the module name. |

### Naming (no `Mobile` prefix)

One responsive stack — not separate mobile/desktop implementations.

| Product (FAB) | UI host / wizard | Flow logic (legacy module names) |
|----------------------------|------------------|----------------------------------|
| Create session shell | `create/CreateFlowShell.tsx`, `CreateKindSheet.tsx` | `exploreCreateWire.ts` (wire), `create/createRouteGuard.ts`, `create/hooks/useCreateWizardRoute.ts` |
| **Host** | `create/createWizard/CreateWizardRouter` → `CreateWizardFlow.tsx` | `createWizardDraft.ts`, `createKindFlows/*` |
| **Demand signal** (open) | `PersonSignalOpenSheet.tsx` | `availabilitySlotDraftEngine.ts`, `PlanAvailabilitySection` |
| **Demand signal** (time+place Activity) | Hosting wizard (`create=activity:<kind>`) | `createWizardDraft.ts` |
| **Add on map** | `CreateAddFlow.tsx`, `CreateAddFacilityFlow.tsx` | `addFlow.ts`, `addFacilityFlow.ts` |
| Map browse shell | `ExploreExperience.tsx` | `useExploreExperienceModel`, map hooks |
| Place picker | `CreatePlacePicker.tsx` | — |

Hosting prefill (linked rideshare, reorganize from activity) → `create/hooks/useCreateWizardPrefill.ts` + `useCreatePrefillFromOccurrence.ts` — not `useExploreRideshareOrganizeLinks`.

Plan **hosted** tab lists outings; **create on map** uses the Host wizard (`CreateWizardFlow.tsx`, `navigateToReorganizeActivity`). Staff place catalog stays on `admin.*` `/places`.

---

## Phased delivery

| Phase | Scope |
|-------|--------|
| **A** | This doc + cross-links (authority) |
| **B** | FAB entry: copy, layout, drill-down, route `{ intent, kind }` |
| **C** | `participationMode` API + **Iâ€™m going** + profile Up next |
| **D** | Host wizards: Going from, approval toggle, Activity generic path |
| **E** | Explore/detail CTAs + card copy per mode |
| **F** | Tests + `explore-ux-spec.md` CTA table |

Do **not** ship Event Host with RSVP marketing until Phase C exists.

---

## Code map (target)

| Concern | File(s) |
|---------|---------|
| Copy + route contract | `src/explore/exploreCreateWire.ts`, `packages/shared-types/src/create-route.ts` |
| Create URL + auth | `src/explore/create/hooks/useCreateWizardRoute.ts`, `create/createRouteGuard.ts` |
| Hosting prefill / open | `create/hooks/useCreateWizardPrefill.ts`, `useCreatePrefillFromOccurrence.ts` |
| Wizard host (FAB) | `create/CreateFlowShell.tsx` |
| Explore URL helpers | `src/explore/routing.ts` (`explorePath`, `create=…`) |
| FAB entry | `CreateKindSheet.tsx` |
| Map shell | `ExploreExperience.tsx`, `useExploreExperienceModel` (map/browse hooks only) |
| Hosting wizard | `CreateWizardFlow.tsx`, `createWizardDraft.ts`, `createKindFlows/*` |
| Person-signal calendar | `PersonSignalOpenSheet.tsx`, `availabilitySlotDraftEngine.ts` |
| Add on map wizard | `CreateAddFlow.tsx`, `CreateAddFacilityFlow.tsx`, `addFlow.ts`, `addFacilityFlow.ts`; `publishAddVenue` → catalog `catalogWriteTarget` → `placeSiteAddWizardSubmit` → `placeSiteCatalogSubmit` **or** `facilityIntakeCatalogPublish` → `facilityCatalogSubmit` |
| Map pin UI | `CreatePlacePicker.tsx` |
| Join / RSVP UI | `JoinRequestModal.tsx`, `ActivityDetail.tsx`, `joinRequestUi.ts` |
| API | activities publish, `PUT /me/availability`, `POST /me/places` / `POST /me/facilities` |
| Shared types | `packages/shared-types` — compose wire, `participationMode` on `ActivityDTO` |

---

## Anti-patterns

- Using **Host** as the FAB primary label for consumers  
- **Activity** organize path that forces Hiking/Camping/Event sub-picker first  
- **Meeting point** / **Leaving from** mixed labels in the same product  
- Overloading `joinMode` (public/private) for RSVP vs approval  
- **Going from** on **Add** place flows  
- Shipping Event RSVP UX without backend RSVP path  

---

## Decision log

| Date | Decision |
|------|----------|
| 2026-09-23 | FAB: **I would like toâ€¦** â†’ Organize Â· Find Â· Add |
| 2026-09-23 | Organize sub-options: Hiking, Camping, Event, Activity |
| 2026-09-23 | Find sub-options: Rideshare, Hiking, Camping, Activities |
| 2026-09-23 | Add sub-options: Camping Spots, Hiking Trails, Shops, Others |
| 2026-09-23 | **Event** = outdoor events (runs, marathons); default **RSVP** |
| 2026-09-23 | **Activity** = generic friend (â€œrun, jogâ€¦â€); **no type picker**; default **approval** |
| 2026-09-23 | Creator toggle: **Do people need my OK to join?** on all organize kinds |
| 2026-09-23 | **Going from** + map pin required on Organize + Find activity flows |
| 2026-09-23 | Nomadtable-style warm copy; avoid architectural language in consumer UI |
