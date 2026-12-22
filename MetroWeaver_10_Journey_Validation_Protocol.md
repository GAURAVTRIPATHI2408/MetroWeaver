# MetroWeaver - Ten Journey Validation Protocol

Research note: 22 December 2026

## Scope and warning
This is a route-topology comparison plan, not a live timetable, fare or travel-time audit. The app's current Dijkstra graph is illustrative and is not Mumbai's full metro/suburban network. The rows below are candidate reference connections to check against operator maps. Record a date, exact terminal/station, operator, service and source before marking a journey verified.

## Official reference sources
- Central Railway Mumbai Division system map (effective 1 April 2022): https://rb.indianrailways.gov.in/uploads/directorate/civil_engg/pdf/2022/CR%20CSTM%20Mumbai%20Divn%20Map%202022.pdf
- Western Railway Mumbai Division system map: https://rb.indianrailways.gov.in/uploads/directorate/civil_engg/pdf/2022/WR%20BCT%20Division%20Map%202022.pdf
- MMRDA Metro Line 1 (Versova-Andheri-Ghatkopar) overview and stations: https://mmrda.maharashtra.gov.in/en/projects/transport/metro-line-1/overview
- Government of India Gazette notification for Metro Line 3 station alignment (19 September 2024): https://corporate-old.mmrcl.com/sites/default/files/20240919%20Gazette%20of%20India%20%28Published%29_1.pdf

## Ten candidate journeys

| # | Origin | Destination | Reference topology to check | Indicative interchange count | Validation status |
|---:|---|---|---|---:|---|
| 1 | Andheri railway station | CSMT | Western Railway to Dadar; change to Central Railway to CSMT | 1 | Route topology supported by official system map; date-specific service check pending |
| 2 | Borivali railway station | CSMIA Terminal 1 | Western Railway to Andheri, then verify onward metro/road/airport access for T1 | Not assigned | Terminal-specific route and interchange audit required |
| 3 | Thane railway station | Churchgate railway station | Central Railway to Dadar; change to Western Railway to Churchgate | 1 | Route topology supported by official system map; date-specific service check pending |
| 4 | Bandra railway station | Dadar Western railway station | Direct Western Railway corridor | 0 | Route topology supported by official system map; service pattern check pending |
| 5 | Malad railway station | Andheri railway station | Direct Western Railway corridor | 0 | Route topology supported by official system map; service pattern check pending |
| 6 | Kurla railway station | Borivali railway station | Central Railway to Dadar; change to Western Railway to Borivali | 1 | Route topology supported by official system map; date-specific service check pending |
| 7 | CSMIA Terminal 2 | Churchgate railway station | Check Metro Line 3 station access at airport and Churchgate Metro; include walking transfer to railway station if comparing rail terminal | Not assigned | Confirm operational service and station-to-station walking connection on test date |
| 8 | Dadar Central railway station | Thane railway station | Direct Central Railway corridor | 0 | Route topology supported by official system map; service pattern check pending |
| 9 | CSMT | Borivali railway station | Central Railway to Dadar; change to Western Railway to Borivali | 1 | Route topology supported by official system map; date-specific service check pending |
| 10 | Ghatkopar railway station | CSMT | Direct Central Railway corridor | 0 | Route topology supported by official system map; service pattern check pending |

## Required manual evidence for each journey
Record:
- Exact origin and destination entrance/platform where relevant.
- Test date and departure time.
- Operator and line(s) used.
- Station sequence and interchange points.
- Published or observed journey duration, including whether walking/waiting is included.
- Fare and fare source, if included.
- Official source URL and access date.
- MetroWeaver output (route, estimated time, transfers).
- Difference and explanation.

## Interpretation
Do not compare the prototype's transfer count with the indicative topology as if they were measured real-world performance. The prototype graph contains sample links and currently lacks the complete real Mumbai network. A fair numerical comparison requires building a separate reference graph from the official system maps and specifying a consistent transfer definition.

## Status
The ten candidate journeys are enumerated. Some route topologies are supported by official railway system maps, but date-specific service, terminal access, live times and fares have not been independently audited. This document does not claim that ten full real-world journey validations are complete.
