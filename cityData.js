
// ============================================
// METROWEAVER - MUMBAI CITY DATA
// ============================================
// Population: Census 2011 figures supplied in project dataset.
// These are administrative wards, NOT neighbourhoods.
// mapX and mapY are illustrative layout positions, NOT GPS.
// All generated network distances and times are estimates.

const cityData = {
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",

    populationYear: 2011,

    populationSource:
        "https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Public%20Health%20Department/Docs/Census%20FAQ%20%26%20Answer.pdf",

    dataType: "Administrative wards",

    mapDisclaimer:
        "Ward positions are illustrative and do not represent actual geographical coordinates.",

    wards: [
        { name: "A Ward", population: 185014, mapX: 15, mapY: 15 },
        { name: "B Ward", population: 127290, mapX: 25, mapY: 15 },
        { name: "C Ward", population: 166161, mapX: 35, mapY: 15 },
        { name: "D Ward", population: 346866, mapX: 45, mapY: 15 },
        { name: "E Ward", population: 393286, mapX: 55, mapY: 15 },
        { name: "F/S Ward", population: 360972, mapX: 65, mapY: 15 },
        { name: "F/N Ward", population: 529034, mapX: 75, mapY: 15 },

        { name: "G/S Ward", population: 377749, mapX: 15, mapY: 35 },
        { name: "G/N Ward", population: 599039, mapX: 25, mapY: 35 },
        { name: "H/E Ward", population: 557239, mapX: 35, mapY: 35 },
        { name: "H/W Ward", population: 307581, mapX: 45, mapY: 35 },
        { name: "K/E Ward", population: 823885, mapX: 55, mapY: 35 },
        { name: "K/W Ward", population: 748688, mapX: 65, mapY: 35 },
        { name: "P/S Ward", population: 463507, mapX: 75, mapY: 35 },

        { name: "P/N Ward", population: 941366, mapX: 15, mapY: 55 },
        { name: "R/S Ward", population: 691229, mapX: 25, mapY: 55 },
        { name: "R/C Ward", population: 562162, mapX: 35, mapY: 55 },
        { name: "R/N Ward", population: 431368, mapX: 45, mapY: 55 },
        { name: "L Ward", population: 902225, mapX: 55, mapY: 55 },
        { name: "M/E Ward", population: 807720, mapX: 65, mapY: 55 },
        { name: "M/W Ward", population: 411893, mapX: 75, mapY: 55 },

        { name: "N Ward", population: 622853, mapX: 15, mapY: 75 },
        { name: "S Ward", population: 743783, mapX: 35, mapY: 75 },
        { name: "T Ward", population: 341463, mapX: 55, mapY: 75 }
    ],
// ============================================
// 20 MUMBAI NEIGHBOURHOODS
// Schematic 2D map positions (not GPS)
// ============================================

neighbourhoods: [
    { name: "Colaba", mapX: 15, mapY: 90 },
    { name: "Fort", mapX: 25, mapY: 85 },
    { name: "Byculla", mapX: 35, mapY: 80 },
    { name: "Dadar", mapX: 45, mapY: 70 },
    { name: "Mahim", mapX: 35, mapY: 65 },
    { name: "Bandra", mapX: 45, mapY: 60 },
    { name: "Khar", mapX: 35, mapY: 55 },
    { name: "Santacruz", mapX: 50, mapY: 50 },
    { name: "Vile Parle", mapX: 40, mapY: 45 },
    { name: "Andheri", mapX: 55, mapY: 40 },
    { name: "Jogeshwari", mapX: 45, mapY: 35 },
    { name: "Goregaon", mapX: 60, mapY: 32 },
    { name: "Malad", mapX: 50, mapY: 27 },
    { name: "Kandivali", mapX: 65, mapY: 23 },
    { name: "Borivali", mapX: 55, mapY: 18 },
    { name: "Dahisar", mapX: 70, mapY: 12 },
    { name: "Kurla", mapX: 75, mapY: 60 },
    { name: "Ghatkopar", mapX: 85, mapY: 48 },
    { name: "Chembur", mapX: 80, mapY: 70 },
    { name: "Powai", mapX: 75, mapY: 35 }
],
    // Designer configuration
    designerSettings: {
        numberOfLines: 3,

        // Illustrative distance between map-position units.
        distancePerMapUnitKm: 0.5,

        // Illustrative average metro speed.
        averageSpeedKmph: 30,

        // Higher population receives higher priority.
        populationWeight: 0.7,

        // Distance also influences the design.
        distanceWeight: 0.3
    },

    // These are sample barriers, not verified geographical river data.
    sampleBarriers: [
        {
            name: "Sample River Barrier",
            description: "Illustrative barrier for network simulation",
            isRealGeographicalData: false
        }
    ]
};

console.log("MetroWeaver Mumbai Dataset Loaded:", cityData);
console.log("Total Administrative Wards:", cityData.wards.length);
