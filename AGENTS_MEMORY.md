# AGENTS_MEMORY.md

## Graph edges: rendering

- Edge lines not drawn by `FloatingEdge`. Its `BaseEdge` commented out. `FloatingEdge` computes geometry only. Publishes via `EdgePathChanging` (`src/entities/FloatingEdge/FloatingEdge.tsx`).
- `src/entities/CombinedEdgesOur.tsx` draws all edges in one `<svg>` inside `ViewportPortal`. Combine subpaths into one `<path>` per color group (`buildCombinedPaths`).
- Per-edge visual (stroke color, width, dashes, arrow color) must live in `EdgePathChanging` and be handled in `CombinedEdgesOur`. Else silently not rendered. Example: delete marking sets `stroke: var(--graph-edge-deleted)`. `appendArrow(..., edgeStroke)` recolors arrows.
- No `var(...)` in SVG presentation attributes (`stroke=`, `fill=`). Variables not resolve there. Use `style={{stroke}}` / `style={{fill}}`.
- Arrow (marker) geometry read from React Flow `<marker>` defs. Drawn manually. Reason: `marker-end` on one combined path puts one arrow at end of whole path.

## Backend API client (Kubb)

- `npm run apicodegen` = `kubb generate`, reads `http://localhost:6513/openapi/v1.json` directly. Backend must be running. No `scripts/prepare-openapi.mjs`, no `tmp/openapi.json`.
- Old MapOpenApi bug (`items: {}` for repeated `$ref` in nullable arrays) fixed in backend `WebApi/OpenApi/OpenApiWorkarounds.RestoreArrayItemReferences`. Do not reintroduce the frontend workaround.
- Swagger now also usable (required, single `application/json`, operationIds), but `/openapi/v1.json` stays the source.
- Backend `operationId`s drive generated names: `useGetAll`, `useSearch`, `useAddNodesAndEdges` (not `useGetHistoryGetall` etc.).
- Kubb `dateType: 'date'` only types dates. API sends ISO strings, no runtime conversion. Parse at boundary: `new Date(n.timeFrom)` in `useInitializeEffect.ts`. Types lie.
- Kubb/axios serializes array query params as `Keywords[]=a`. ASP.NET binds only `Keywords=a`. `src/api/axiosSetup.ts` sets `axiosInstance.defaults.paramsSerializer = { indexes: null }`; imported once from `src/main.tsx`. Without it `GET /History/Search` silently returns `[]`.
- Backend routes: `GET /History/Search` (Keywords, MatchAll, Limit), `GET /History/GetAll`, `POST /History/AddNodesAndEdges` (body `{events, relations}`, result `{eventIds, relationIds}`).

## Licensing / hosting

- LICENSE v1.1: proprietary source-available. GitHub repo stays public as-is. Active dev only on Owner's private self-hosted Forgejo. Falny (Forgejo account granted access) in Schedule A.
- Forbidden: Falny pushing/mirroring/syncing Forgejo code/commits to GitHub or any public location. Owner may publish Forgejo commits (incl. Falny's) to GitHub.
- Falny GitHub fork may be updated only with commits Owner already pushed to GitHub repo. CONTRIBUTING.md reflects rules.
- Falny allowed on Forgejo: create branches, push, open/review/approve/merge PRs into any branch — only within granted access level and repo settings. Falny MUST NOT grant access to her Forgejo Fork/copy to anyone not granted access to Owner's original Forgejo repo. Owner may change settings/access anytime.

## Graph navigation

- Camera navigation lives in `src/shared/hooks/useGraphNavigation.ts`: `goToNode(id)` and `goToEdge(fromId, toId)`. Both use `fitView` with `minZoom`/`maxZoom` pinned to the current zoom, so navigation pans without changing scale.
- Node card dropdowns ("edges (N)" / "nodes (N)") live in `src/entities/EventNode/EventNode.tsx`. Related edges come from `EdgeDatasStateManager.nodeIdToEdgeIdsMap`. Lists refresh on menu open instead of subscribing every node to edge events — otherwise adding one edge re-renders every node card.

