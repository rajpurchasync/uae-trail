# Outdoors adapter — UAE Trail (reference pack #1)

**Not the Neutral Platform product.** UAE Trail is a **licensee vertical** on a pinned platform release — same pattern as future adapter packs (`NEUTRAL_PLATFORM_STANDALONE_PRODUCT.md` · HD-PLATFORM-VENDOR).

**Deploy id:** `outdoors` · set `DEPLOY_VERTICAL_ID` and `VITE_DEPLOY_VERTICAL_ID` to `outdoors` in production UAE Trail environments.

## Owns

| Area | Location |
|------|----------|
| Product voice strings | `content/productNorthStar.ts` |
| Marketing / landing copy | `content/homeMarketing.ts` (resolved via `src/content/homeMarketing.ts` when `outdoors`) |
| Operator desk body copy | `content/publisherWorkspaceBodyCopy.ts` → `deployPublisherWorkspaceBodyCopy.ts` facade |
| Social / shell UPL packs | `content/*Copy.ts` — share, viewer location, profile shell, schedule, plan hub, publisher storefront, community discover, member role, discover/marketing, peek, operator shell, create launcher/wizard, destination/place detail, admin shell, member persona, explore matching, chat, activity detail, admin moderation/catalog/trust |
| Create wizard step orders | `content/sessionCreateCompose.ts` (`hiking`, `camping` intakes) · `content/placeCreateCompose.ts` (site `hiking`/`camping`, add-menu `shop`) — registered in `scripts/governance/adapter-compose-modules.json`. **Edit adapter files first**, then copy the three `OUTDOORS_*` exports into `packages/shared-types/src/outdoors-create-compose-wire.ts` (`shared-types` `tsc` cannot import this folder). Parity: `npsOutdoorsComposeModulesGuard` ADCOMP-02. |
| Marketing / support | `foundersStory.ts`, `faqCopy.ts`, `androidInstall.ts`, `iosInstall.ts`, `siteMap.ts` → facades in `src/content/` |
| Product Tier-1 docs | `docs/NORTHSTAR.md`, `docs/LANDING.md`, … (repo `docs/` today — adapter prose) |
| Outdoor taxonomy & seeds | `data/uae-place-catalog.seed.json` + Mongo seeds / `import-curated-place-seed` |

## Does not own

- Neutral routes, choke APIs, shells, or `template` UPL (`packages/platform-domain/docs/`)
- `DEPLOY_VERTICAL_ID=template` smoke — platform merge gate `npm run verify:platform`
- Supply graph primitives (Composition, Listing, …) — **consumes** platform; see [`NEUTRAL_PLATFORM_REFACTOR_PLAN.md`](../../packages/platform-domain/docs/NEUTRAL_PLATFORM_REFACTOR_PLAN.md)

## Consumption contract (REF-8)

| Must stay in adapter | Must not add in adapter |
|----------------------|-------------------------|
| UPL overlays, marketing, NORTHSTAR voice | New HTTP mounts or second catalog API |
| `vertical.ts` profile flags for outdoors | `deployVerticalId === 'outdoors'` in `src/modules/*` |
| Seeds, legal, brand env | Fork of commitment ledger or participate choke |
| Hub tab **labels** only | Duplicate desk routes or redirect shims |

Copy resolves: `adapters/outdoors/content/*` → imported from thin `src/content/*` facades until REF-1b registry ships.

**Verify:** `npm run verify:adapter:outdoors` — Tier-1 docs, host/member, people graph, plus NPS create seam vitests (`npsOutdoorsComposeModulesGuard`, `npsSessionExtensionDeployAliasGuard`, `npsCreateIntakeDeployGuard`). Programme map: `neutral-platform-deploy-journey-smoke-contract.json` DJS-08.

## Launch checklist

`packages/platform-domain/docs/NEUTRAL_PLATFORM_ADAPTER_GUIDE.md` §2 (Phases A–E) · machine checklist `scripts/governance/adapter-launch-playbook.json` (reference pack: **outdoors**).