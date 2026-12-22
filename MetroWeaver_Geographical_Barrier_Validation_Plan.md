# MetroWeaver - Geographical Barrier Validation Plan

Research date: 22 December 2026

## Current implementation status
- The Leaflet waterways map displays selected GeoJSON waterway features for geographic context.
- The metro graph's blockedConnections set blocks selected sample graph edges.
- The route generator does not yet calculate line intersections against river/creek geometry.
- Therefore, waterway display and graph barrier simulation must not be described as integrated geographic obstacle avoidance.

## Geographic references
- Mumbai Suburban District administration: https://mumbaisuburban.gov.in/en/about-district/
- MMRDA GIS portal: https://mmrda.maharashtra.gov.in/en/gis
- Government of India river shapefile resource: https://data.gov.in/resource/shapefile-rivers
- MCGM Aquifer Management Plan: https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Environment/Docs/Aquifer%20Management%20Plan%20Mumbai.pdf

## Required GIS validation before algorithm integration
1. Preserve the original source file and record its publisher, download URL, download date, license and coordinate reference system.
2. Inspect geometry type and feature attributes. A watershed polygon is not a river centreline.
3. Validate geometries and identify missing, duplicate or invalid features.
4. Confirm that the data covers the actual project study area.
5. Transform all data into a suitable projected CRS for distance/intersection work; do not measure metre distances directly in longitude/latitude.
6. Define a proposed metro segment as a LineString and test it against river/creek geometry.
7. Decide a documented crossing policy: prohibited, allowed with bridge/tunnel, or allowed with a penalty. A waterway crossing is not automatically impossible.
8. If using a buffer, justify the buffer width from a planning source; do not invent a legal setback.
9. When a conflict is detected, either reject the candidate segment or calculate a detour around the geometry.
10. Add unit tests for a known crossing, a non-crossing segment, boundary touch, multiple features and invalid geometry.
11. Compare map overlays visually and record the software, CRS and validation results.

## Suggested implementation architecture
- Keep the existing schematic graph and sample barrier mode unchanged.
- Add a separate GIS validation module that accepts candidate line geometries and a validated GeoJSON layer.
- Return a structured result per candidate segment: intersects, feature name, geometry source, policy and decision.
- Only enable automatic avoidance after the coordinate system, geometry, crossing policy and tests have been reviewed.
- Clearly label any crossing penalty as a modelling assumption rather than an engineering rule.

## Acceptance criteria
- Every waterway feature has source and CRS metadata.
- All input geometries pass validity checks or are explicitly excluded with a reason.
- A reproducible test demonstrates detection of an intersection.
- A separate test demonstrates a non-intersecting segment is retained.
- A generated layout rejected or rerouted by the GIS rule is logged and explained.
- The user interface distinguishes sample graph barriers from GIS-validated geographic constraints.

## Current conclusion
The waterway map and sample barrier controls are useful prototype components. Full real-geometry constraint integration remains unimplemented until the acceptance criteria above are met.
