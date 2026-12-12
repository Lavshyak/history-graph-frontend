# AGENTS_MEMORY.md

## Graph edges: rendering

- Edge lines not drawn by `FloatingEdge`. Its `BaseEdge` commented out. `FloatingEdge` computes geometry only. Publishes via `EdgePathChanging` (`src/entities/FloatingEdge/FloatingEdge.tsx`).
- `src/entities/CombinedEdgesOur.tsx` draws all edges in one `<svg>` inside `ViewportPortal`. Combine subpaths into one `<path>` per color group (`buildCombinedPaths`).
- Per-edge visual (stroke color, width, dashes, arrow color) must live in `EdgePathChanging` and be handled in `CombinedEdgesOur`. Else silently not rendered. Example: delete marking sets `stroke: var(--graph-edge-deleted)`. `appendArrow(..., edgeStroke)` recolors arrows.
- No `var(...)` in SVG presentation attributes (`stroke=`, `fill=`). Variables not resolve there. Use `style={{stroke}}` / `style={{fill}}`.
- Arrow (marker) geometry read from React Flow `<marker>` defs. Drawn manually. Reason: `marker-end` on one combined path puts one arrow at end of whole path.

## Backend API client (Kubb)

- `npm run apicodegen` = `node scripts/prepare-openapi.mjs` + `kubb generate`. Script fetches `http://localhost:6513/openapi/v1.json` and writes `tmp/openapi.json` (gitignored). Backend must be running.
- Do not point kubb at `/openapi/v1.json` directly. ASP.NET MapOpenApi writes `items: {}` for repeated `$ref`s inside nullable arrays (4 of 5 `DtoRelation` groups in `DtoRelationsToAdd`) → kubb makes `unknown[]`. Script copies the surviving `continues.items` into empty groups.
- Do not switch kubb to `/swagger/v1/swagger.json`. $refs are intact, but Swashbuckle omits `required` arrays (project has `<Nullable>enable` but no `SupportNonNullableReferenceTypes()`), so every DTO field becomes optional/nullable.
- Kubb `dateType: 'date'` only types dates. API sends ISO strings, no runtime conversion. Parse at boundary: `new Date(n.timeFrom)` in `useInitializeEffect.ts`. Types lie.
- Kubb/axios serializes array query params as `Keywords[]=a`. ASP.NET binds only `Keywords=a`. `GET /History/Search` silently returns `[]` for `Keywords[]=`. Generated `useGetHistorySearch` has no paramsSerializer; pass axios `paramsSerializer: { indexes: null }` or configure before use.
- Backend routes: `GET /History/Search` (Keywords, MatchAll, Limit), `GET /History/GetAll`, `POST /History/AddNodesAndEdges` (body `{events, relations}`, result `{eventIds, relationIds}`).

## Graph navigation

- Camera navigation lives in `src/shared/hooks/useGraphNavigation.ts`: `goToNode(id)` and `goToEdge(fromId, toId)`. Both use `fitView` with `minZoom`/`maxZoom` pinned to the current zoom, so navigation pans without changing scale.
- Node card dropdowns ("edges (N)" / "nodes (N)") live in `src/entities/EventNode/EventNode.tsx`. Related edges come from `EdgeDatasStateManager.nodeIdToEdgeIdsMap`. Lists refresh on menu open instead of subscribing every node to edge events — otherwise adding one edge re-renders every node card.

