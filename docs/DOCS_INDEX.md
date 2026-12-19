# Documentation index

> **Scope:** Everything under **`docs/`** (this folder) describes the **UAE Trail adapter instance** (`outdoors` deploy) and full-monorepo ops — **not** the Neutral Platform product spec.
>
> **Platform product (standalone):** start at [`packages/platform-domain/docs/README.md`](../packages/platform-domain/docs/README.md) · [`NEUTRAL_PLATFORM_STANDALONE_PRODUCT.md`](../packages/platform-domain/docs/NEUTRAL_PLATFORM_STANDALONE_PRODUCT.md) · manifest [`neutral-platform-doc-manifest.json`](../scripts/governance/neutral-platform-doc-manifest.json).
>
> **Agents:** tag **NPS** vs **ADAPTER** per `.cursor/rules/task-classification.mdc` — do not use `NORTHSTAR.md` as acceptance for platform skeleton work.

**Start here (adapter / instance).** Tier-1 is a **closed set** — see [`DOCS_GOVERNANCE.md`](./DOCS_GOVERNANCE.md) (do not add new canonical docs; update the file for your topic).

**Checks:** `npm run verify:system` · **Manifest:** `scripts/governance/bounded-context-manifest.json` · **Generated map:** `npm run context:map` → `scripts/dev/context-map.md` · **Ops:** [`PRE_DEPLOY_CHECKLIST.md`](./PRE_DEPLOY_CHECKLIST.md) (`npm run release:ops:checklist`, staging `npm run s10f:ops:print-routes`) + [`platform-governance.json`](../scripts/governance/platform-governance.json). UPL: `src/content/upl-glossary.ts` · BWL: `packages/shared-types/src/wire-lexicon.ts`. Product truth: [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) **§3–§7** + domain Tier-1.

### Agent / developer — read this, not the whole corpus

| Step | Source |
|------|--------|
| **Platform spec (NPS)** | `packages/platform-domain/docs/README.md` — **before** kernel/skeleton changes |
| Product voice & outcomes (vertical) | `NORTHSTAR.md`, `src/content/productNorthStar.ts` |
| Where code lives | `bounded-context-manifest.json`, `SYSTEM_COHERENCE.md` **§3** |
| Routes & URLs | `NAVIGATION.md`, `routingCatalog.ts`, `wire-lexicon.ts` |
| HTTP handlers | `API_ROUTING.md` + `apps/api/src/routes/*` |
| Names & DTOs | `DOMAIN_CANONICALS.md` §6–12, §15 |
| Drift check | `npm run verify:system:quick` |

**Truth order:** wire-lexicon → manifest → guards/tests → running code → Tier-1 factual deltas (see `DOCS_GOVERNANCE.md`). For **NPS**, platform doc bundle outranks adapter Tier-1 (see `neutral-platform.mdc`).

---

## Tier 1 — canonical (adapter instance & monorepo)

| Doc | Use when you change… |
|-----|----------------------|
| [`NORTHSTAR.md`](./NORTHSTAR.md) | Product why, voice, outcomes |
| [`NAVIGATION.md`](./NAVIGATION.md) | Routes, redirects, surfaces |
| [`LANDING.md`](./LANDING.md) | Guest-only `/` |
| [`CREATE_FLOW.md`](./CREATE_FLOW.md) | Compose kinds **activity · place · intent**, FAB entry, operator desk operator-host desk paths (`/overview`, `/catalog/*`, … on `operator.*`), join modes |
| [`MEMBER_MODEL.md`](./MEMBER_MODEL.md) | Person account, host tiers, capabilities, host/join/friend **naming** |
| [`DOMAIN.md`](./DOMAIN.md) | Entity glossary (Place, Activity, Facility, …) |
| [`DOMAIN_CANONICALS.md`](./DOMAIN_CANONICALS.md) | TS symbols, URLs, API client, notifications, routing hygiene, **§15 viewer access** |
| [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) | Bounded contexts (**§3–§7**), debt register (**§7**), catalog alignment (**§8.4.9**), routing canon (**§8.7**), platform defaults (**§8.9**) |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Monorepo, deploy, layers |
| [`API_ROUTING.md`](./API_ROUTING.md) | `/me/*`, `/workspace/*`, explore, deprecations |
| [`COMMUNICATION.md`](./COMMUNICATION.md) | Chat inbox (`/messages`), `/chat/*` wire, crew wall |
**Vocabulary:** [`DOCS_GOVERNANCE.md`](./DOCS_GOVERNANCE.md) § Terminology spine — UPL/BWL in code; Tier-1 for routes and entities.

---

## Tier 2 — ops & rollout

| Doc | Use when you change… |
|-----|----------------------|
| [`DEV_RUN.md`](./DEV_RUN.md) | VS Code hot reload, seed, auth/session dev checks |
| [`DEPLOYMENT.md`](./DEPLOYMENT.md) | Docker VPS, env, HTTPS |
| [`PRE_DEPLOY_CHECKLIST.md`](./PRE_DEPLOY_CHECKLIST.md) | Go-live + VPS/OAuth/SLO smoke |
| Coherence program (PCOH) | [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8 |
| Neutral kernel (NEC, layer A) | [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8.8 · `neutralCoreAlignmentGuard` |
| Product alignment (PAK, layers C+D) | [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8.9 · `scripts/governance/pak-program.json` |
| **Neutral platform (standalone — ships with copy)** | [`packages/platform-domain/docs/README.md`](../packages/platform-domain/docs/README.md) · [`NEUTRAL_PLATFORM_DOC_MANIFEST.md`](../packages/platform-domain/docs/NEUTRAL_PLATFORM_DOC_MANIFEST.md) · full set listed in manifest · [`SYSTEM_COHERENCE.md`](./SYSTEM_COHERENCE.md) §8.8.10 (pointer only) |
| [`operations/EXPLORE_MAP_RUNBOOK.md`](./operations/EXPLORE_MAP_RUNBOOK.md) | Map seed, venue import, browse smoke |
| [`ANDROID_RELEASE.md`](./ANDROID_RELEASE.md) · [`IOS_RELEASE.md`](./IOS_RELEASE.md) · [`PLAY_STORE_LISTING.md`](./PLAY_STORE_LISTING.md) | Native store ship |
| [`MODERATION.md`](./MODERATION.md) | UGC reports |

---

## Decision tree

```text
Platform skeleton / NPS?     → packages/platform-domain/docs/README.md + verify:neutral-platform-foundation
Which bounded context?     → SYSTEM_COHERENCE §3 + manifest
Routes / deep links?       → NAVIGATION + DOMAIN_CANONICALS §3 + routingCatalog
HTTP / handlers?           → API_ROUTING
Who can Organize / host?   → MEMBER_MODEL
Who sees full detail/peek? → DOMAIN_CANONICALS §15
Frontend surface families?  → SYSTEM_COHERENCE §6.2
Map / FAB / publish?       → CREATE_FLOW + NORTHSTAR
Names / api.* / meta?      → DOMAIN_CANONICALS §6–12
Copy on map or home?       → exploreCopy / homeLanding + NORTHSTAR
Go live?                   → PRE_DEPLOY_CHECKLIST + DEPLOYMENT
Platform defaults / rejected stack? → SYSTEM_COHERENCE §8.9 + platform-governance.json
Kernel vs product alignment?       → SYSTEM_COHERENCE §8.8.8 (NEC) vs §8.8.9 (PAK) + pak-program.json
```