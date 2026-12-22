# MetroWeaver - Mumbai Geographic Barrier Research

Research date: 21 December 2026

## 1. Major Rivers
The Mumbai Suburban District administration identifies:
- Mithi River
- Dahisar River
- Poisar River
- Oshiwara River

Official source:
https://mumbaisuburban.gov.in/en/about-district/

## 2. Potential GIS Sources

### Government of India - River Shapefile
https://data.gov.in/resource/shapefile-rivers

This dataset provides national river line shapefiles.
Mumbai coverage, geometry quality, coordinate reference system and completeness must be checked before use.

### Mumbai Microwatersheds GeoJSON
https://www.data.opencity.in/dataset/mumbai-microwatersheds-map

This dataset describes catchment and watershed boundaries.
It must not be treated as river-channel geometry.

### MMRDA GIS
https://mmrda.maharashtra.gov.in/en/gis

Potential regional GIS reference.

### MCGM Aquifer Management Plan
https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Environment/Docs/Aquifer%20Management%20Plan%20Mumbai.pdf

Contains a drainage map showing Mumbai rivers and waterways.

## 3. Geographic Barrier Integration Requirements
Before integrating any waterway into MetroWeaver:
- Obtain the actual river or creek line geometry.
- Confirm geographic coverage includes the project area.
- Check coordinate reference system.
- Check geometry validity and completeness.
- Clip the dataset to the intended Mumbai study area.
- Convert geographic coordinates to the application's map coordinate system.
- Verify the result visually against a reliable map.

## 4. Important Distinction
River names, watershed boundaries and river channel geometry are different types of geographic information.

A watershed polygon must not be used as a river line.

## 5. Current Application Status
- Existing sample barriers are illustrative graph connections.
- Verified river or creek GIS geometry is not integrated.
- No claim of geographic barrier validation is made.

## 6. Next Steps
- Inspect the available river shapefile.
- Confirm Mumbai river coverage.
- Find suitable creek geometry.
- Prepare and validate GeoJSON.
- Integrate only after coordinate and geometry checks.
