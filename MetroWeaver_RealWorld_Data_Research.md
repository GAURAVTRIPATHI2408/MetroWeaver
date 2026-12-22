# MetroWeaver - Real-World Data Research

Research date: 21 December 2026

## 1. Population Data
Census 2011 provides population data for administrative units, including wards.
Ward population must not be copied as individual neighbourhood population.
Keep neighbourhood population unverified until reliable locality-level data is found.

Source:
https://censusindia.gov.in/census.website/data/population-finder

## 2. Geographical Barriers
Important Mumbai rivers and creeks:
- Mithi River
- Dahisar River
- Poisar River
- Oshiwara River
- Mahim Creek
- Malad Creek
- Thane Creek
- Gorai Creek
- Mahul Creek

These are real geographical features, but their GIS geometry must be obtained and checked before integration into the map.

Sources:
https://mumbaisuburban.gov.in/en/about-district/
https://mmrda.maharashtra.gov.in/en/divisions/town-country-planning/mithi-river-development-and-protection-authority/overview

## 3. Mumbai Metro References
Official network references:
https://www.mmrda.maharashtra.gov.in/en/division/metro-piu/overview
https://webapi.mmmocl.co.in/resources/dynamicresource_img/20240308093816_ntmap.pdf

The current MetroWeaver route graph is illustrative and must not be described as the complete real Mumbai Metro network.

## 4. Completed Prototype Tests
- Ten sample journey transfer-count tests passed.
- Browser initialization and console checks passed.
- Station-drag recalculation was measured over five runs.
- Barrier add/remove route recalculation was reviewed.

## 5. Pending Real-World Validation
- Verify coordinates for 20 neighbourhoods.
- Obtain reliable neighbourhood-level population data where available.
- Obtain real river and creek GIS geometry.
- Independently compare ten journeys with actual public-transport routes.
- Collect genuine hand-designed layouts from five classmates.
- Validate geographical constraints before claiming real-world accuracy.

## 6. Data Integrity
- Do not invent population values.
- Do not call observation-site coordinates exact neighbourhood centroids.
- Do not call schematic positions GPS coordinates.
- Do not call sample barriers integrated river geometry.
- Do not fabricate classmate feedback.
