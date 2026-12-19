# UAE Trail curated place seed

Outdoors adapter ops data — curated hiking and camping **legacy `locations`** rows for Explore **Places** (instance seed, not neutral platform vocabulary).

**Runbook (cache, env, smoke):** [`docs/operations/EXPLORE_MAP_RUNBOOK.md`](../../../docs/operations/EXPLORE_MAP_RUNBOOK.md)

## Edit the list

Update `uae-place-catalog.seed.json`:

- `id` — stable Mongo `locations` document id (kebab-case)
- `name` / `nameAr` — English and Arabic labels
- `activityType` — `hiking` or `camping` (legacy wire on `locations` during SG-8 migration)
- `region` — emirate label used in filters (e.g. `RAK`, `Fujairah`, `Sharjah`, `Dubai`, `Al Ain`)
- `latitude` / `longitude` — trailhead or main pin
- `description` — short blurb (premium seed rows keep longer copy on re-import)

Optional rich fields: `difficulty`, `distance`, `duration`, `elevation`, `accessibility`, `childFriendly`, `maxGroupSize`, `campingType`, `surfaceType`, `accessibleBy`, `season`, `images`, `placeHubLabel`, `parkingLat` / `parkingLng`.

When those are omitted, **import** fills type-aware defaults (hike stats, camp surfaces, hero image, parking at the pin, curated `destinationId` from id prefix rules).

## Apply to the database

Set `DEPLOY_VERTICAL_ID=outdoors`, then:

```bash
npm --workspace @uaetrail/api run import-curated-place-seed
```

This upserts all seed rows, **fills missing** images/facts/area links on old rows, re-runs curated **destinationId** backfill, preserves existing GPX/guides on known seed ids, and **deactivates legacy OSM imports**. Use `--keep-osm` to skip OSM deactivation, or `--dry-run` to print only.

Rows tagged **`catalog-admin-edited`** (set when platform ops saves a place) keep name, pin, region, and description — re-import does not overwrite those fixes.

## Fix inaccurate pins (recommended)

1. Sign in as platform admin → **Platform ops → Places**
2. Edit the place → drag the map pin and update fields
3. Save — map cache refreshes and the row is marked ops-edited for future imports.