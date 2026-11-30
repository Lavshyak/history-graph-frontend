# AGENTS_MEMORY

## Graph edges: rendering

- Edge lines not drawn by `FloatingEdge`. Its `BaseEdge` commented out. `FloatingEdge` computes geometry only. Publishes via `EdgePathChanging` (`src/entities/FloatingEdge/FloatingEdge.tsx`).
- `src/entities/CombinedEdgesOur.tsx` draws all edges in one `<svg>` inside `ViewportPortal`. Combine subpaths into one `<path>` per color group (`buildCombinedPaths`).
- Per-edge visual (stroke color, width, dashes, arrow color) must live in `EdgePathChanging` and be handled in `CombinedEdgesOur`. Else silently not rendered. Example: delete marking sets `stroke: var(--graph-edge-deleted)`. `appendArrow(..., edgeStroke)` recolors arrows.
- No `var(...)` in SVG presentation attributes (`stroke=`, `fill=`). Variables not resolve there. Use `style={{stroke}}` / `style={{fill}}`.
- Arrow (marker) geometry read from React Flow `<marker>` defs. Drawn manually. Reason: `marker-end` on one combined path puts one arrow at end of whole path.
