# MetroWeaver – Mumbai City Metro Line Designer

## Project Overview

MetroWeaver is an educational metro network design prototype for Mumbai, Maharashtra, India.

It demonstrates how metro networks can be designed and compared using population data, estimated track distances, travel time, transfers, budgets and geographical barrier simulations.

## Project Objectives

- Generate three colour-coded metro line layouts.
- Display an interactive 2D metro network.
- Find shortest routes between sample stations.
- Estimate travel time and transfers.
- Monitor estimated track usage against a configurable budget.
- Recalculate network layouts after station movement or barrier changes.
- Compare different metro network layouts.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Application structure |
| CSS | Styling and responsive layout |
| JavaScript | Application logic and algorithms |
| SVG | Interactive metro network visualisation |
| JSON / JavaScript data | Mumbai ward and population data |
| GitHub | Version control and project hosting |
| GitHub Pages | Website deployment |

## Main Features

1. User registration and login demonstration.
2. Mumbai ward dataset with population information.
3. Automatic generation of three colour-coded metro lines.
4. Interactive metro station dragging.
5. Barrier management and network recalculation.
6. Track budget calculator.
7. Shortest route finder using Dijkstra's Algorithm.
8. Estimated travel time and transfer calculations.
9. Metro layout comparison.
10. Classmate-designed layout testing and saved layouts.
11. Interactive 2D city map with ward and station markers.

## Algorithms and Data Structures

- **Dijkstra's Algorithm:** Finds shortest paths on the sample station graph.
- **Graph Data Structure:** Represents stations as nodes and connections as edges.
- **Search and Improve:** Supports the metro layout generation process.
- **Priority-based layout generation:** Uses population and illustrative map positions to generate alternative layouts.

## Project Data

The current prototype uses manually prepared Mumbai administrative ward data, including population figures and illustrative map positions.

The dataset contains 24 administrative wards. Population figures are based on Census 2011 data.

## Important Limitations

- The 24 data entries represent administrative wards, not 24 verified neighbourhoods.
- Population figures are from Census 2011, not current estimates.
- Map positions are illustrative and are not GPS coordinates.
- Barrier simulation uses sample metro connections rather than verified geographical river and obstacle data.
- Track distances and generated layouts are estimates, not surveyed railway alignments.
- The shortest route finder operates on a separate illustrative sample station graph.
- Layout comparison scores are prototype estimates, not validated engineering optimisation results.
- Registration and login use browser local storage and are intended for demonstration, not production security.

## Project Location

Mumbai, Maharashtra, India.

## Project Track

Track 2 – Logic Build.

## Project Duration

1.5 Months (6 Weeks).

## Project Status

**Stage 4 – Core Build:** Main application features have been implemented. The user has completed functional testing of the project locally.

**Next Phase:** Final data validation, manual route verification, user-testing evidence, performance measurement, project report and demonstration preparation.

## Project Links

- GitHub Repository: https://github.com/GAURAVTRIPATHI2408/MetroWeaver
- Live Website: https://gauravtripathi2408.github.io/MetroWeaver/


## Final Validation Update

### Completed Verification
- Browser application initialization completed successfully with no reported console errors or warnings during the recorded check.
- Ten sample journey transfer-count tests passed after the transfer-count correction.
- Station-drag recalculation measured across five runs: average 3.0 ms, minimum 0.7 ms and maximum 7.5 ms. These measurements cover synchronous recalculation code, not full screen rendering.
- UTF-8 arrow encoding issue corrected and verified.
- Classmate layout testing CSV template created for five participants; actual participant results are still pending.

### Remaining Validation
- Verify neighbourhood coordinates and defensible population data.
- Document real geographical barriers using reliable sources.
- Independently compare at least ten journeys with real-world routes.
- Collect and evaluate five classmates' layouts.
- Complete the final project report and demonstration.

## Barrier Management - Final Code Review

- Users can add and remove blocked station connections.
- Blocked connections are stored in a Set.
- The Dijkstra route search skips blocked connections.
- Station routes and neighbourhood routes are refreshed after barrier changes.
- Network metrics are updated after adding or removing barriers.
- Barrier display updates to show active blocked connections.

**Validation result:** Source-code review confirms that barrier management is connected to route recalculation.

**Geographical limitation:** The current sample river barrier is illustrative. Verified geographical river geometry has not yet been integrated into the application.


## Final Project Report
- Markdown: MetroWeaver_Final_Project_Report.md
- PDF: MetroWeaver_Final_Project_Report.pdf
- HTML: MetroWeaver_Final_Project_Report.html
