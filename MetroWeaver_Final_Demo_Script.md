# MetroWeaver - Final Demonstration Guide

## Purpose
Demonstrate an educational prototype for exploring metro-network design concepts in Mumbai. This is not an official transport-planning or engineering tool.

## Before the demonstration
- Open the deployed website and confirm the dashboard loads.
- Use a prepared demo account; do not show personal passwords.
- Confirm the waterways map loads and that the browser has an internet connection for map tiles.
- Keep the GitHub repository and this report available.
- Explain that ward population figures are Census 2011 ward-level figures; neighbourhood positions on the main 2D map are schematic.

## 7-10 minute walkthrough
1. **Problem and objective (1 min):** explain the trade-off between coverage, track budget, travel time and transfers.
2. **City data (1 min):** show 24 administrative wards and 20 schematic neighbourhood markers. Clarify these are different data types.
3. **Automatic designer (1-2 min):** change the track budget, generate three colour-coded illustrative lines, and explain population/distance weighting.
4. **Interactive network (1 min):** drag/reorder a station and show recalculation. Mention the measured synchronous calculation timing only as a code-level measurement, not total browser rendering time.
5. **Shortest route (1 min):** select two stations and explain Dijkstra's algorithm, path, edge weights and transfers on the sample graph.
6. **Barrier simulation (1 min):** add/remove a sample blocked connection and show route availability changes. State clearly that this is not yet automatic river-geometry avoidance.
7. **Geographical context (1 min):** show the selected waterways map and explain it is contextual GIS display, not an integrated construction constraint.
8. **Limitations and next steps (1 min):** discuss 2011 ward data, null neighbourhood population values, provisional/reference coordinates, sample network and need for five genuine participant tests.

## Suggested viva answers
**Why Dijkstra?** It finds a minimum-cost path in a graph with non-negative edge weights. Here the edge weight represents the prototype's estimated segment time.

**What happens when a connection is blocked?** The route search skips blocked edges; if no path remains, the route is unavailable.

**Are these official proposed metro alignments?** No. They are illustrative outputs of a student prototype.

**Are the neighbourhood populations verified?** No. The project preserves missing values as null rather than assigning ward totals to neighbourhoods without defensible boundaries.

**Are rivers already enforced by the optimizer?** No. The map displays selected waterways for geographic context; automatic geometric intersection checks and detours are a future integration step.

**What does the 3.0 ms drag metric mean?** It is the recorded average for synchronous recalculation code over five runs, not end-to-end rendering or a broad performance benchmark.

## Evidence to capture during the live demo
- Dashboard and city map.
- Budget input and generated three-line layout.
- A shortest-route result.
- Barrier add/remove result.
- Waterways map with visible feature popup.
- Browser console free of errors during the run.
- Date/time and browser/device used.

## Honest conclusion
MetroWeaver's core interactive prototype is implemented and deployed. Geographic validation, independent real-world route checks and genuine participant layout testing must be evidenced separately before claiming complete real-world validation.
