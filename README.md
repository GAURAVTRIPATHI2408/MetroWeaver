# MetroWeaver – Mumbai City Metro Line Designer



## 1. Project Overview



MetroWeaver is an interactive web-based metro route planning and city visualisation project focused on Mumbai.



The project demonstrates how metro routes can be designed and evaluated using station connectivity, shortest-path algorithms, estimated travel distances, budget calculations and geographical information.



It also provides an interactive view of selected Mumbai waterways to support geographical awareness during metro planning.



## 2. Project Objectives



- Design and visualise Mumbai metro routes.

- Explore station connectivity and shortest-path calculation.

- Compare alternative metro layouts.

- Understand how geographical barriers can affect route planning.

- Display selected Mumbai waterways on an interactive map.

- Demonstrate basic data-driven urban transportation planning.



## 3. Technology Stack

- HTML5
- CSS3
- JavaScript
- SVG
- Leaflet.js
- GeoJSON
- JSON / JavaScript datasets
- Supabase – online database and shared testing submissions
- Git and GitHub – version control and source code hosting
- GitHub Pages – website hosting
- Vercel – website deployment and hosting

## 4. Main Features

### Metro Route Planning
- Three colour-coded metro lines.
- Interactive metro station markers.
- Station dragging and repositioning.
- Metro graph generation.
- Shortest-path route finder using Dijkstra's algorithm.
- Route distance, estimated travel time and transfer information.

### City Map
- Interactive Mumbai city map.
- 20 schematic neighbourhood markers.
- 12 metro station markers.
- Nearest metro station exploration.

### Geographical Waterways Map
- Interactive Leaflet map.
- Selected Mumbai waterways displayed using GeoJSON.
- Dahisar River, Malad Creek and Mahim Creek.
- Map zooming, navigation and information popups.

### Budget Calculator
- Estimated metro track distance calculations.
- Track budget usage and coverage comparison.
- Automatic metro design within the available budget.

### Barrier Management
- Barrier management and analysis.
- Journey and barrier testing.
- Geographical context for understanding potential route constraints.
- Shared online testing results.

### Classmate Layout Testing
- Interactive manual ward selection map.
- Three selectable lines: Blue, Green and Red.
- Undo Last Ward and Clear Selected Line controls.
- Automatic ward selection validation to prevent duplicate assignments.
- Manual layout comparison with the automatic MetroWeaver design.
- Track distance, budget usage, covered wards and unserved wards comparison.
- Save classmate layout testing results locally and submit them to the shared database.

### Shared Testing Dashboard
- Shared journey and barrier testing results.
- Online submission storage using Supabase.
- Testing results accessible across supported devices.

### Login
- Demonstration login functionality using browser localStorage.

## 5. Algorithms and Logic



### Dijkstra's Shortest Path Algorithm



MetroWeaver uses Dijkstra's algorithm to calculate the shortest available route through the metro station graph.



The algorithm considers the graph's station connections and associated edge weights.



The route finder supports:

- Source and destination selection.

- Shortest-path calculation.

- Intermediate station identification.

- Transfer information.



### Metro Graph



Metro stations are represented as graph nodes, while connections between stations are represented as edges.



The graph is rebuilt when metro layout information changes.



## 6. Project Data and Datasets



### Mumbai City Dataset



`cityData.js`



Contains:

- 24 administrative ward records.

- 20 schematic neighbourhood records.

- City map positioning information.

- Illustrative barrier information.



The ward dataset uses Census 2011 information.



### Metro Station Coordinates



`stationCoordinates.js`



Contains geographical coordinates for 12 metro station markers used by the city map.



### Neighbourhood Coordinate Research



`neighbourhoodCoordinates.js`



Contains a separate research dataset covering 20 Mumbai neighbourhoods.



The dataset includes:

- Neighbourhood names.

- Latitude and longitude fields.

- Population fields where available.

- Coordinate descriptions.

- Verification status.



This dataset is currently separate from the main application's schematic neighbourhood map. It is not yet integrated into the main route-generation system.



### Waterways Dataset



`gis-data/mumbai_waterways_cwc_wgs84_corrected.geojson`



Contains the corrected geographical dataset used to display selected Mumbai waterways.



## 7. Geographical Data Limitations



- The main city map uses schematic map positions rather than actual GPS coordinates.

- The neighbourhood coordinate research dataset is separate from the main application.

- Some neighbourhood coordinates require further verification.

- Missing population values are not treated as confirmed population figures.

- Only selected waterways are represented.

- Waterways provide geographical context and are not automatically treated as verified construction barriers by the metro route-generation algorithm.

- Illustrative barriers and estimated distances should not be interpreted as official engineering measurements.



## 8. Current Project Status

**Stage 4 – Core Project Build**

The main MetroWeaver application features have been implemented and tested.

### Implemented Features
- Three-line automatic metro route designer.
- Interactive metro station map and station repositioning.
- Dijkstra-based shortest-path route finder.
- Budget and ward coverage calculations.
- Interactive city and geographical waterways maps.
- Manual classmate ward design map.
- Automatic and manual layout comparison.
- Journey and barrier testing.
- Shared online testing results using Supabase.
- GitHub and Vercel deployment.

### Remaining Project Activities
- Collect genuine manual metro layout submissions from five classmates.
- Verify neighbourhood coordinates and population data.
- Complete real-world journey and geographical validation.
- Prepare the final project report and demonstration video.
- Complete the required OJT portal submission.

## 9. Testing and Validation

### Completed Verification
- Browser application initialisation tested.
- Three selected waterways loaded and displayed.
- Metro station and neighbourhood markers displayed.
- Ten sample journey transfer-count tests passed.
- Station-drag recalculation performance measured across five runs.
- UTF-8 arrow encoding issue corrected and verified.
- Manual classmate ward selection map tested.
- Blue, Green and Red line selection tested.
- Undo Last Ward and Clear Selected Line tested.
- Duplicate ward selection validation tested.
- Manual layout comparison with the automatic designer tested.
- Latest manual ward map changes committed and pushed to GitHub.
- Latest version deployed successfully on Vercel.
- Journey testing, barrier testing and shared results dashboard implemented and tested.

### Remaining Validation
- Collect genuine manual layout results from five classmates.
- Verify neighbourhood coordinates and population data.
- Document real geographical barriers using reliable sources.
- Compare at least ten journeys with real-world routes.
- Complete final project report and demonstration video.
- Complete OJT portal submission.

## 10. Known Limitations and Future Improvements

- Verify neighbourhood coordinates.
- Improve population data coverage.
- Expand real-world route comparison.
- Integrate geographical neighbourhood data as a separate feature.
- Expand geographical barrier research.
- Conduct participant usability testing.

## 11. Project Documentation

- MetroWeaver_Geographic_Barrier_Research.md
- MetroWeaver_Neighbourhood_Data_Quality_Report.md
- MetroWeaver_RealWorld_Data_Research.md
- MetroWeaver_RealWorld_Journey_Comparison.md
- MetroWeaver_Final_Project_Report.md
- MetroWeaver_Stage4_Updated_Status.md

## 12. How to Run the Project Locally

1. Download or clone the repository.
2. Open the project folder in PowerShell.
3. Run: python -m http.server 8000 --bind 127.0.0.1
4. Open http://127.0.0.1:8000/ in your browser.

## 13. Project Links

- GitHub Repository: https://github.com/GAURAVTRIPATHI2408/MetroWeaver
- GitHub Pages: https://gauravtripathi2408.github.io/MetroWeaver/
- Vercel Live Website: https://metroweaver-swart.vercel.app/

Project Track: Track 2 – Logic Build
Project Duration: 15 December 2026 – 31 March 2027

