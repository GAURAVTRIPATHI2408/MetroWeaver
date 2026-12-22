# MetroWeaver - Neighbourhood Data Quality Report

Research date: 21 December 2026

## Dataset Summary
- Total neighbourhood records: 20
- Records with null population: 20
- Reference coordinates: 15
- Provisional coordinates: 4
- Nearby reference coordinates: 1

## Population Data
Population is currently null for all 20 neighbourhood records.

Census 2011 ward-level population must not be copied into individual neighbourhood records without reliable boundary mapping and supporting data.

Official reference:
https://censusindia.gov.in/census.website/data/population-finder

## Coordinate Quality
The dataset contains numeric latitude and longitude values for all 20 records.

However:
- Reference coordinates may represent observation sites or published locality references.
- Provisional coordinates require independent verification.
- Nearby reference coordinates must not be treated as exact neighbourhood centroids.

## Data Integration Status
neighbourhoodCoordinates.js is a separate research dataset.
It is not currently connected to the application map.

## Recommendations
1. Verify each coordinate against a reliable geographic source.
2. Obtain locality-level population only where defensible data exists.
3. Preserve null population values when reliable data is unavailable.
4. Do not describe the dataset as fully geographically verified.
5. Do not change the working application until the data is validated.

## Conclusion
The 20-record dataset is a preliminary geographic reference dataset.
It is not a fully verified neighbourhood population dataset.
