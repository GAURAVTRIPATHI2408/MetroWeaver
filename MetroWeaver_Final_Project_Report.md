# MetroWeaver - Final Project Report

## 1. Project Overview
MetroWeaver is a prototype web application for designing and evaluating a proposed Mumbai metro network. It provides an interactive map, metro line design, route finding, budget estimation and barrier management.

## 2. Project Objectives
- Represent Mumbai administrative wards and selected neighbourhoods.
- Generate three proposed colour-coded metro lines.
- Find routes between metro stations and neighbourhoods.
- Estimate network distance, travel time and budget.
- Allow users to drag stations and observe network updates.
- Add and remove blocked station connections and recalculate routes.
- Compare alternative metro layouts.

## 3. Technology Stack
- HTML
- CSS
- JavaScript
- Browser Local Storage
- Dijkstra shortest-path algorithm

## 4. Dataset
The project contains:
- 24 administrative wards with Census 2011 population figures.
- 20 selected Mumbai neighbourhoods with schematic map positions.
- 12 metro station GPS coordinate records.
- A separate draft neighbourhood coordinate reference file.

Important data limitations:
- Ward population is not neighbourhood-specific population.
- Census 2011 figures are historical.
- Schematic map positions are not GPS coordinates.
- Neighbourhood coordinate references require further verification.

## 5. Main Features
1. Registration and login demonstration.
2. Interactive Mumbai schematic map.
3. Three colour-coded metro lines.
4. Automatic metro network design.
5. Budget and distance estimation.
6. Dijkstra-based shortest-route finder.
7. Neighbourhood route finder.
8. Station dragging and network recalculation.
9. Barrier addition and removal.
10. Layout comparison.
11. Classmate layout testing support.

## 6. Algorithms and Design
### Metro Network Design
The application evaluates candidate combinations of starting wards and uses population and distance weights to generate a proposed network.

### Shortest Path
Dijkstra's algorithm is used to find routes in the sample station graph. Blocked connections are skipped during route search.

### Layout Optimization
The project includes a route optimization step based on segment reversal and evaluates network coverage, population served and estimated track distance.

## 7. Testing and Validation
The following checks have been completed:

- Browser initialization checked; no console errors or warnings were reported during the recorded check.
- Ten sample journey transfer-count tests passed against the expected prototype graph.
- Barrier management source code reviewed: blocked connections are excluded from route search, and routes and metrics refresh after barrier changes.
- Station-drag recalculation measured over five runs:
  - Average: 3.0 ms
  - Minimum: 0.7 ms
  - Maximum: 7.5 ms
- UTF-8 arrow display issue corrected and checked.
- User-tested application features reported as working.

Performance measurements cover synchronous recalculation code, not complete browser rendering.

## 8. Known Limitations
- The network map uses illustrative positions and estimated distances.
- The route graph is a sample prototype graph, not a verified complete Mumbai transit network.
- Travel times and budget values are estimates.
- The sample river barrier is illustrative, not verified geographical river geometry.
- Neighbourhood population values have not been independently established.
- Authentication is a browser Local Storage demonstration, not production-grade security.
- Layout comparison scores are prototype estimates.

## 9. Further Validation Required
- Verify population and geographical positions for the 20 neighbourhoods.
- Obtain reliable geographical barrier data and integrate it with the map.
- Independently compare at least ten journeys with real-world routes.
- Collect and evaluate five classmates' hand-designed layouts.
- Validate network design against real geographical constraints.
- Prepare the final demonstration using verified results.

## 10. Conclusion
MetroWeaver demonstrates the core concepts of metro network planning through an interactive web prototype. It combines network design, shortest-path routing, budget estimation, layout comparison and barrier management.

The application implementation and initial functional checks are complete. Further geographical verification, independent journey comparisons and participant testing are required before claiming full real-world validation.
