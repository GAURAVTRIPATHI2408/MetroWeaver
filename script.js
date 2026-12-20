
/* =========================================
   METROWEAVER - COMPLETE JAVASCRIPT
   Mumbai Metro Line Designer Prototype
========================================= */

console.log("Welcome to MetroWeaver!");

if (typeof cityData === "undefined") {
    throw new Error("cityData.js must load before script.js");
}

console.log("Mumbai City Dataset:", cityData);

// =========================================
// 1. SAMPLE METRO NETWORK
// =========================================

let metroLines = {
    blue: ["Andheri", "Bandra", "Dadar", "CSMT"],
    green: ["Thane", "Ghatkopar", "Kurla", "Churchgate"],
    red: ["Borivali", "Malad", "Andheri East", "Airport"]
};

const lineLabels = {
    blue: "Blue",
    green: "Green",
    red: "Red"
};

const graph = {};
const blockedConnections = new Set();

function addStation(station) {
    if (!graph[station]) graph[station] = [];
}

function connectionKey(a, b) {
    return [a, b].sort().join("|");
}
function connectionKey(a, b) {
    return [a, b].sort().join("|");
}

// Metro Station Map Positions
const metroStationMapPositions = {
    "Andheri": { x: 55, y: 40 },
    "Bandra": { x: 45, y: 60 },
    "Dadar": { x: 45, y: 70 },
    "CSMT": { x: 25, y: 85 },

    "Thane": { x: 90, y: 20 },
    "Ghatkopar": { x: 85, y: 48 },
    "Kurla": { x: 75, y: 60 },
    "Churchgate": { x: 15, y: 90 },

    "Borivali": { x: 55, y: 18 },
    "Malad": { x: 50, y: 27 },
    "Andheri East": { x: 62, y: 40 },
    "Airport": { x: 68, y: 45 }
};

// Calculate Travel Time
function calculateTravelTime(a, b) {
    const posA = metroStationMapPositions[a];
    const posB = metroStationMapPositions[b];

    if (!posA || !posB) return 5;

    const distance = Math.hypot(
        posB.x - posA.x,
        posB.y - posA.y
    );

    return Math.max(2, Math.round(distance * 0.2 + 2));
}
function calculateTravelTime(a, b) {

    const posA = metroStationMapPositions[a];
    const posB = metroStationMapPositions[b];

    if (!posA || !posB) return 5;

    const distance = Math.hypot(
        posB.x - posA.x,
        posB.y - posA.y
    );

    return Math.max(2, Math.round(distance * 0.2 + 2));
}
function addConnection(a, b, time, line) {
    addStation(a);
    addStation(b);

    graph[a].push({ station: b, time, line });
    graph[b].push({ station: a, time, line });
}

function buildGraph() {
    Object.keys(graph).forEach(key => delete graph[key]);

    Object.entries(metroLines).forEach(([key, stations]) => {
        for (let i = 0; i < stations.length - 1; i++) {
            const time = calculateTravelTime(
    stations[i],
    stations[i + 1]
);

addConnection(
    stations[i],
    stations[i + 1],
    time,
    lineLabels[key]
);
        }
    });

   // Illustrative interchange connections.
addConnection(
    "Andheri",
    "Andheri East",
    calculateTravelTime("Andheri", "Andheri East"),
    "Interchange"
);

addConnection(
    "Andheri East",
    "Ghatkopar",
    calculateTravelTime("Andheri East", "Ghatkopar"),
    "Interchange"
);
    console.log("Metro graph rebuilt:", graph);
}

buildGraph();

// =========================================
// 2. HTML ELEMENTS
// =========================================

const $ = id => document.getElementById(id);

const registerSection = $("registerSection");
const loginSection = $("loginSection");
const dashboardSection = $("dashboardSection");

const registerForm = $("registerForm");
const loginForm = $("loginForm");
const showLogin = $("showLogin");
const showRegister = $("showRegister");
const registerMessage = $("registerMessage");
const loginMessage = $("loginMessage");
const logoutButton = $("logoutButton");

const startStation = $("startStation");
const endStation = $("endStation");
const findRouteButton = $("findRoute");
const routeResult = $("routeResult");

const wardDataContainer = $("wardData");

const trackBudgetInput = $("trackBudget");
const calculateBudgetButton = $("calculateBudget");
const budgetResult = $("budgetResult");

const averageTravelTimeElement = $("averageTravelTime");
const averageTransfersElement = $("averageTransfers");
const trackUsageMetricElement = $("trackUsageMetric");
const unservedAreasElement = $("unservedAreas");
const metricsNote = $("metricsNote");

const generateMetroLinesButton = $("generateMetroLines");
const generatedMetroLinesContainer = $("generatedMetroLines");

const draggableMetroMap = $("draggableMetroMap");
const dragMessage = $("dragMessage");

const barrierConnection = $("barrierConnection");
const addBarrierButton = $("addBarrier");
const removeBarrierButton = $("removeBarrier");
const barrierResult = $("barrierResult");

const comparisonBudget = $("comparisonBudget");
const generateComparisonsButton = $("generateComparisons");
const comparisonResults = $("comparisonResults");

// =========================================
// 3. PAGE NAVIGATION
// =========================================

function showPage(page) {
    registerSection.hidden = page !== "register";
    loginSection.hidden = page !== "login";
    dashboardSection.hidden = page !== "dashboard";
}

showLogin.addEventListener("click", () => {
    loginMessage.textContent = "";
    showPage("login");
});

showRegister.addEventListener("click", () => {
    registerMessage.textContent = "";
    showPage("register");
});

// =========================================
// 4. REGISTRATION AND LOGIN
// =========================================
// Demo only: localStorage is not secure authentication.
// Do not use this password-storage approach in production.

registerForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("registerName").value.trim();
    const email = $("registerEmail").value.trim().toLowerCase();
    const password = $("registerPassword").value;

    if (!name || !email || password.length < 6) {
        registerMessage.textContent =
            "Enter valid details. Password must have at least 6 characters.";
        return;
    }

    let existingUser = null;

    try {
        existingUser = JSON.parse(localStorage.getItem("metroWeaverUser"));
    } catch (error) {
        localStorage.removeItem("metroWeaverUser");
    }

    if (existingUser && existingUser.email === email) {
        registerMessage.textContent = "Email already registered. Please login.";
        return;
    }

    localStorage.setItem("metroWeaverUser", JSON.stringify({
        name,
        email,
        password
    }));

    registerMessage.textContent = "Registration successful! Please login.";
    registerForm.reset();

    $("loginEmail").value = email;
    showPage("login");
});

loginForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    let user;

    try {
        user = JSON.parse(localStorage.getItem("metroWeaverUser"));
    } catch (error) {
        user = null;
    }

    if (!user) {
        loginMessage.textContent = "No account found. Please register first.";
        return;
    }

    if (user.email === email && user.password === password) {
        loginMessage.textContent = "";
        document.querySelector(".welcome-card h3").textContent =
            "Welcome, " + user.name + "!";

        loginForm.reset();
        routeResult.textContent = "";
        showPage("dashboard");
    } else {
        loginMessage.textContent = "Incorrect email or password.";
    }
});

logoutButton.addEventListener("click", () => {
    routeResult.textContent = "";
    loginForm.reset();
    showPage("login");
});

// =========================================
// 5. DISPLAY WARD DATA
// =========================================

function displayWardData() {
    wardDataContainer.replaceChildren();

    const summary = document.createElement("p");
    summary.className = "ward-summary";
    summary.textContent =
        "Total administrative wards: " + cityData.wards.length;

    wardDataContainer.appendChild(summary);

    cityData.wards.forEach(ward => {
        const card = document.createElement("div");
        card.className = "ward-card";

        const name = document.createElement("h4");
        name.textContent = ward.name;

        const population = document.createElement("p");
        population.textContent =
            "Population (2011): " +
            Number(ward.population).toLocaleString("en-IN");

        const position = document.createElement("p");
        position.textContent =
            "Illustrative position: " + ward.mapX + ", " + ward.mapY;

        card.append(name, population, position);
        wardDataContainer.appendChild(card);
    });
}

displayWardData();

// =========================================
// 6. STATION DROPDOWNS
// =========================================

function updateStationDropdowns() {
    const stations = [...new Set(Object.values(metroLines).flat())];

    [startStation, endStation].forEach(select => {
        const previousValue = select.value;
        select.replaceChildren();

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Select station";
        select.appendChild(placeholder);

        stations.forEach(station => {
            const option = document.createElement("option");
            option.value = station;
            option.textContent = station;
            select.appendChild(option);
        });

        if (stations.includes(previousValue)) {
            select.value = previousValue;
        }
    });
}

updateStationDropdowns();

// =========================================
// 7. DIJKSTRA SHORTEST PATH
// =========================================

function dijkstra(start, destination) {
    if (!graph[start] || !graph[destination]) return null;

    const distances = {};
    const previous = {};
    const visited = new Set();

    Object.keys(graph).forEach(station => {
        distances[station] = Infinity;
        previous[station] = null;
    });

    distances[start] = 0;

    while (true) {
        let current = null;
        let shortestDistance = Infinity;

        for (const station in distances) {
            if (!visited.has(station) &&
                distances[station] < shortestDistance) {
                shortestDistance = distances[station];
                current = station;
            }
        }

        if (current === null || current === destination) break;

        visited.add(current);

        for (const connection of graph[current]) {
            if (blockedConnections.has(
                connectionKey(current, connection.station)
            )) continue;

            if (visited.has(connection.station)) continue;

            const newDistance =
                distances[current] + connection.time;

            if (newDistance < distances[connection.station]) {
                distances[connection.station] = newDistance;

                previous[connection.station] = {
                    station: current,
                    line: connection.line
                };
            }
        }
    }

    if (distances[destination] === Infinity) return null;

    const path = [];
    const usedEdges = [];
    let current = destination;

    while (current !== start) {
        path.unshift(current);

        const step = previous[current];
        if (!step) return null;

        usedEdges.unshift(step.line);
        current = step.station;
    }

    path.unshift(start);

    const linesUsed = [];

    usedEdges.forEach(line => {
        if (line !== "Interchange" &&
            linesUsed[linesUsed.length - 1] !== line) {
            linesUsed.push(line);
        }
    });

    return {
        path,
        time: distances[destination],
        transfers: Math.max(0, linesUsed.length - 1),
        lines: linesUsed
    };
}

// =========================================
// 8. ROUTE FINDER
// =========================================

function displayRouteResult() {
    const start = startStation.value;
    const destination = endStation.value;

    routeResult.replaceChildren();

    if (!start || !destination) {
        routeResult.textContent = "Please select both stations.";
        return;
    }

    if (start === destination) {
        routeResult.textContent =
            "Starting station and destination cannot be the same.";
        return;
    }

    const result = dijkstra(start, destination);

    if (!result) {
        routeResult.textContent =
            "No route found. A selected connection may be blocked.";
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Route Found Successfully!";
    routeResult.appendChild(heading);

    const details = [
        ["Starting Station", start],
        ["Destination", destination],
        ["Route", result.path.join(" → ")],
        ["Metro Lines", result.lines.join(", ") || "Sample interchange route"],
        ["Estimated Travel Time", result.time + " minutes"],
        ["Transfers", result.transfers]
    ];

    details.forEach(([label, value]) => {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = label + ": ";
        p.append(strong, document.createTextNode(String(value)));
        routeResult.appendChild(p);
    });

    const note = document.createElement("p");
    note.textContent =
        "Calculated using Dijkstra's algorithm. Sample travel times are illustrative, not official service timings.";
    routeResult.appendChild(note);
}

findRouteButton.addEventListener("click", displayRouteResult);

// =========================================
// 9. TRACK DISTANCE ESTIMATION
// =========================================

function distanceBetweenWards(a, b) {
    const dx = Number(a.mapX) - Number(b.mapX);
    const dy = Number(a.mapY) - Number(b.mapY);
    const mapDistance = Math.sqrt(dx * dx + dy * dy);

    return mapDistance *
        cityData.designerSettings.distancePerMapUnitKm;
}

function calculateLinesDistance(lines) {
    let total = 0;

    lines.forEach(line => {
        for (let i = 0; i < line.length - 1; i++) {
            total += distanceBetweenWards(line[i], line[i + 1]);
        }
    });

    return total;
}

// =========================================
// 10. POPULATION-BASED LINE DESIGNER
// =========================================

let latestGeneratedLines = [];

function splitIntoThreeLines(wards) {
    const lines = [[], [], []];

    wards.forEach((ward, index) => {
        lines[index % 3].push(ward);
    });

    return lines;
}

function renderGeneratedLines(lines, budget) {
    generatedMetroLinesContainer.replaceChildren();

    const names = ["Blue Line", "Green Line", "Red Line"];
    const classes = ["blue", "green", "red"];

    lines.forEach((wards, index) => {
        const card = document.createElement("div");
        card.className = "metro-line " + classes[index];

        const heading = document.createElement("h4");
        heading.textContent = names[index];

        const description = document.createElement("p");
        description.textContent =
            wards.map(ward => ward.name).join(" → ");

        card.append(heading, description);
        generatedMetroLinesContainer.appendChild(card);
    });

    const distance = calculateLinesDistance(lines);
    const status = document.createElement("p");

    status.textContent =
        "Estimated total track: " + distance.toFixed(2) +
        " km | Budget: " + budget + " km | " +
        (distance <= budget ? "Within budget" : "Budget exceeded");

    status.className = distance <= budget
        ? "status-good"
        : "status-warning";

    generatedMetroLinesContainer.appendChild(status);

    const note = document.createElement("p");
    note.textContent =
        "Design uses population priority and illustrative ward positions. The distance is a simplified straight-line estimate, not a surveyed railway alignment.";
    generatedMetroLinesContainer.appendChild(note);
}


function optimizeMetroLine(line) {
    if (line.length < 4) return [...line];

    let bestLine = [...line];
    let improved = true;

    while (improved) {
        improved = false;

        for (let i = 0; i < bestLine.length - 2; i++) {
            for (let j = i + 2; j < bestLine.length; j++) {

                const oldDistance =
                    distanceBetweenWards(bestLine[i], bestLine[i + 1]) +
                    (j + 1 < bestLine.length
                        ? distanceBetweenWards(bestLine[j], bestLine[j + 1])
                        : 0);

                const newDistance =
                    distanceBetweenWards(bestLine[i], bestLine[j]) +
                    (j + 1 < bestLine.length
                        ? distanceBetweenWards(bestLine[i + 1], bestLine[j + 1])
                        : 0);

                if (newDistance < oldDistance) {
                    const reversedPart =
                        bestLine.slice(i + 1, j + 1).reverse();

                    bestLine.splice(
                        i + 1,
                        j - i,
                        ...reversedPart
                    );

                    improved = true;
                    break;
                }
            }

            if (improved) break;
        }
    }

    return bestLine;
}





function generatePopulationDesign(budget) {
    const wards = [...cityData.wards].sort(
        (a, b) => b.population - a.population
    );

    const numberOfLines =
        cityData.designerSettings.numberOfLines || 3;

    const populationWeight =
        cityData.designerSettings.populationWeight;

    const distanceWeight =
        cityData.designerSettings.distanceWeight;

    // Test different starting combinations from the top 10 wards.
    const seedPool = wards.slice(0, Math.min(10, wards.length));

    let bestLayout = null;
    let combinationsTested = 0;

    function insertionCost(line, ward, position) {
        const previous = line[position - 1];
        const next = line[position];

        if (!previous && !next) return 0;
        if (!previous) return distanceBetweenWards(ward, next);
        if (!next) return distanceBetweenWards(previous, ward);

        return (
            distanceBetweenWards(previous, ward) +
            distanceBetweenWards(ward, next) -
            distanceBetweenWards(previous, next)
        );
    }

    // Generate and evaluate each starting combination.
    for (let i = 0; i < seedPool.length; i++) {
        for (let j = i + 1; j < seedPool.length; j++) {
            for (let k = j + 1; k < seedPool.length; k++) {

                const startingWards = [
                    seedPool[i],
                    seedPool[j],
                    seedPool[k]
                ];

                const lines = startingWards.map(
                    ward => [ward]
                );

                const assigned = new Set(startingWards);

                let totalDistance = calculateLinesDistance(lines);

                // Add wards while the budget allows.
                while (assigned.size < wards.length) {
                    let bestChoice = null;

                    for (const ward of wards) {
                        if (assigned.has(ward)) continue;

                        for (
                            let lineIndex = 0;
                            lineIndex < lines.length;
                            lineIndex++
                        ) {
                            const line = lines[lineIndex];

                            for (
                                let position = 0;
                                position <= line.length;
                                position++
                            ) {
                                const extraDistance = Math.max(
                                    0,
                                    insertionCost(line, ward, position)
                                );

                                if (
                                    totalDistance + extraDistance >
                                    budget + 0.000001
                                ) {
                                    continue;
                                }

                                const normalizedPopulation =
                                    Number(ward.population) /
                                    Number(wards[0].population);

                                const normalizedDistance =
                                    extraDistance / budget;

                                const priority =
                                    populationWeight *
                                    normalizedPopulation -
                                    distanceWeight *
                                    normalizedDistance;

                                if (
                                    !bestChoice ||
                                    priority > bestChoice.priority
                                ) {
                                    bestChoice = {
                                        ward,
                                        lineIndex,
                                        position,
                                        extraDistance,
                                        priority
                                    };
                                }
                            }
                        }
                    }

                    if (!bestChoice) break;

                    lines[bestChoice.lineIndex].splice(
                        bestChoice.position,
                        0,
                        bestChoice.ward
                    );

                    assigned.add(bestChoice.ward);
                    totalDistance += bestChoice.extraDistance;
                }

                // Optimize all three lines.
                for (let lineIndex = 0;
                    lineIndex < lines.length;
                    lineIndex++
                ) {
                    lines[lineIndex] =
                        optimizeMetroLine(lines[lineIndex]);
                }

                // Recalculate actual estimated distance.
                totalDistance = calculateLinesDistance(lines);

                combinationsTested++;

                const servedPopulation = lines
                    .flat()
                    .reduce(
                        (sum, ward) => sum + Number(ward.population),
                        0
                    );

                const coveredWards = assigned.size;

                // Select maximum coverage first.
                // If coverage is equal, prefer higher population coverage.
                // If still equal, prefer shorter track distance.
                const isBetter =
                    !bestLayout ||
                    coveredWards > bestLayout.coveredWards ||
                    (
                        coveredWards === bestLayout.coveredWards &&
                        servedPopulation > bestLayout.servedPopulation
                    ) ||
                    (
                        coveredWards === bestLayout.coveredWards &&
                        servedPopulation === bestLayout.servedPopulation &&
                        totalDistance < bestLayout.totalDistance
                    );

                if (
                    isBetter &&
                    totalDistance <= budget + 0.000001
                ) {
                    bestLayout = {
                        lines: lines.map(line => [...line]),
                        coveredWards,
                        servedPopulation,
                        totalDistance
                    };
                }
            }
        }
    }

    if (!bestLayout) {
        generatedMetroLinesContainer.textContent =
            "No valid metro layout could be generated within this budget.";
        return;
    }

    latestGeneratedLines = bestLayout.lines;

    console.log(
        "Starting Combinations Tested:",
        combinationsTested
    );

    console.log(
        "Best Ward Coverage:",
        bestLayout.coveredWards + "/" + wards.length
    );

    console.log(
        "Final Track Distance:",
        bestLayout.totalDistance.toFixed(2),
        "km"
    );

    console.log(
        "Optimized Metro Track Distance:",
        bestLayout.totalDistance.toFixed(2),
        "km"
    );

    renderGeneratedLines(latestGeneratedLines, budget);
    updateMetrics();
}



generateMetroLinesButton.addEventListener("click", () => {
    console.log("Generate Metro Lines button clicked!");

    const budget = Number($("designerBudget").value);

    if (!Number.isFinite(budget) || budget <= 0 || budget > 1000) {
        generatedMetroLinesContainer.textContent =
            "Enter a valid budget between 1 and 1000 km.";
        return;
    }
console.log("Budget passed to algorithm:", budget);
    generatePopulationDesign(budget);
});

// =========================================
// 11. BUDGET CALCULATOR
// =========================================


function updateTrackUsageMetric() {

    const budget = Number($("designerBudget").value);

    if (!Number.isFinite(budget) || budget <= 0) return;

    const hasGeneratedLines =
        latestGeneratedLines &&
        latestGeneratedLines.some(line => line.length > 0);

    const used = hasGeneratedLines
        ? calculateLinesDistance(latestGeneratedLines)
        : 0;

    trackUsageMetricElement.textContent =
        used.toFixed(2) + " / " + budget + " km";

    const servedWards = new Set(
        hasGeneratedLines
            ? latestGeneratedLines.flat().map(ward => ward.name)
            : []
    );

    const unserved = hasGeneratedLines
        ? cityData.wards.filter(
            ward => !servedWards.has(ward.name)
        ).length
        : cityData.wards.length;

    unservedWardsMetricElement.textContent =
        hasGeneratedLines
            ? unserved
            : "Not generated";
}

calculateBudgetButton.addEventListener("click", () => {

    const budget = Number(trackBudgetInput.value);

    if (
        !Number.isFinite(budget) ||
        budget <= 0 ||
        budget > 1000
    ) {
        budgetResult.textContent =
            "Please enter a budget between 1 and 1000 km.";
        return;
    }

    const hasGeneratedLines =
        latestGeneratedLines &&
        latestGeneratedLines.some(line => line.length > 0);

    const used = hasGeneratedLines
        ? calculateLinesDistance(latestGeneratedLines)
        : 0;

    const remaining = budget - used;

    budgetResult.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Track Budget Result";

    const values = [
        "Estimated Track Used: " + used.toFixed(2) + " km",
        "Total Budget: " + budget + " km",
        "Remaining Budget: " + remaining.toFixed(2) + " km",
        remaining >= 0
            ? "Status: Within Budget"
            : "Status: Budget Exceeded by " +
              Math.abs(remaining).toFixed(2) + " km"
    ];

    budgetResult.appendChild(heading);

    values.forEach(value => {
        const p = document.createElement("p");
        p.textContent = value;
        budgetResult.appendChild(p);
    });

    const note = document.createElement("p");

    note.textContent = hasGeneratedLines
        ? "Track usage is estimated from the generated ward sequences."
        : "Generate metro lines first. Until then, estimated track usage is zero.";

    budgetResult.appendChild(note);
});


// =========================================
// 12. NETWORK METRICS
// =========================================

function updateMetrics() {
    const sampleTrips = [
        dijkstra("Andheri", "CSMT"),
        dijkstra("Borivali", "Thane")
    ].filter(Boolean);

    if (sampleTrips.length) {
        const totalTime = sampleTrips.reduce(
            (sum, trip) => sum + trip.time, 0
        );

        const totalTransfers = sampleTrips.reduce(
            (sum, trip) => sum + trip.transfers, 0
        );

        averageTravelTimeElement.textContent =
            (totalTime / sampleTrips.length).toFixed(1) + " minutes";

        averageTransfersElement.textContent =
            (totalTransfers / sampleTrips.length).toFixed(1);
    } else {
        averageTravelTimeElement.textContent = "No route";
        averageTransfersElement.textContent = "No route";
    }

    const used = latestGeneratedLines.length
        ? calculateLinesDistance(latestGeneratedLines)
        : 0;

    const budget = Number($("designerBudget").value) || 0;

    trackUsageMetricElement.textContent =
        used.toFixed(2) + " / " + budget + " km";

    const served = new Set(
        latestGeneratedLines.flat().map(ward => ward.name)
    );

    const unserved = cityData.wards.length - served.size;

    unservedAreasElement.textContent =
        latestGeneratedLines.length
            ? String(unserved)
            : "Not generated";

    metricsNote.textContent =
        "Travel metrics use two sample trips on the illustrative station graph. Ward coverage is based on the generated ward layout. Track distance is estimated from illustrative map positions.";
}

updateMetrics();

// =========================================
// 13. DRAGGABLE SAMPLE STATIONS
// =========================================

function renderDraggableMap() {
    draggableMetroMap.replaceChildren();

    const classes = {
        blue: "blue",
        green: "green",
        red: "red"
    };

    Object.entries(metroLines).forEach(([lineKey, stations]) => {
        const line = document.createElement("div");
        line.className = "metro-line " + classes[lineKey];
        line.dataset.line = lineKey;

        const heading = document.createElement("h4");
        heading.textContent = lineLabels[lineKey] + " Line";
        line.appendChild(heading);

        stations.forEach(stationName => {
            const marker = document.createElement("span");
            marker.className = "draggable-station";
            marker.textContent = stationName;
            marker.draggable = true;
            marker.dataset.station = stationName;
            line.appendChild(marker);
        });

        draggableMetroMap.appendChild(line);
    });
}

let draggedStation = null;

draggableMetroMap.addEventListener("dragstart", event => {
    const marker = event.target.closest(".draggable-station");
    if (!marker) return;

    draggedStation = marker;
    marker.classList.add("dragging");

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", marker.dataset.station);

    dragMessage.textContent = "Moving station: " + marker.textContent;
});

draggableMetroMap.addEventListener("dragover", event => {
    const marker = event.target.closest(".draggable-station");
    if (!marker || !draggedStation) return;

    const sourceLine = draggedStation.closest(".metro-line");
    const targetLine = marker.closest(".metro-line");

    if (sourceLine !== targetLine || marker === draggedStation) return;

    event.preventDefault();
    marker.classList.add("drag-over");
});

draggableMetroMap.addEventListener("dragleave", event => {
    const marker = event.target.closest(".draggable-station");
    if (marker) marker.classList.remove("drag-over");
});

draggableMetroMap.addEventListener("drop", event => {
    const dragStartTime = performance.now();
    const target = event.target.closest(".draggable-station");
    if (!target || !draggedStation || target === draggedStation) return;

    event.preventDefault();

    const sourceLine = draggedStation.closest(".metro-line");
    const targetLine = target.closest(".metro-line");

    if (sourceLine !== targetLine) {
        dragMessage.textContent =
            "Stations can only be rearranged within their own metro line.";
        return;
    }

    const lineKey = sourceLine.dataset.line;
    const stationList = metroLines[lineKey];

    const draggedName = draggedStation.dataset.station;
    const targetName = target.dataset.station;

    const oldIndex = stationList.indexOf(draggedName);
    const newIndex = stationList.indexOf(targetName);

    if (oldIndex < 0 || newIndex < 0) return;

    stationList.splice(oldIndex, 1);
    stationList.splice(newIndex, 0, draggedName);

    buildGraph();
    updateStationDropdowns();
    renderDraggableMap();
    updateBarrierDisplay();
    refreshCurrentRoute();
    updateMetrics();
const recalculationTime = performance.now() - dragStartTime;

console.log("Station Recalculation Time:", recalculationTime.toFixed(2), "ms");
    dragMessage.textContent =
        draggedName + " moved. Network and routes recalculated.";
});

draggableMetroMap.addEventListener("dragend", () => {
    draggedStation = null;

    draggableMetroMap.querySelectorAll(".dragging, .drag-over")
        .forEach(element => {
            element.classList.remove("dragging", "drag-over");
        });
});

renderDraggableMap();

// =========================================
// 14. BARRIER MANAGEMENT
// =========================================

function updateBarrierDisplay() {
    barrierResult.replaceChildren();

    if (blockedConnections.size === 0) {
        barrierResult.textContent = "No barriers are currently active.";
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Active Barriers";
    barrierResult.appendChild(heading);

    blockedConnections.forEach(key => {
        const item = document.createElement("p");
        item.textContent = key.replace("|", " ↔ ");
        barrierResult.appendChild(item);
    });
}


function refreshCurrentRoute() {
    if (startStation.value && endStation.value &&
        startStation.value !== endStation.value) {
        displayRouteResult();
    }
}

addBarrierButton.addEventListener("click", () => {
    const [a, b] = barrierConnection.value.split("|");

    const exists =
        graph[a]?.some(edge => edge.station === b) ||
        graph[b]?.some(edge => edge.station === a);

    if (!exists) {
        barrierResult.textContent =
            "This connection is not currently present in the sample network.";
        return;
    }

    blockedConnections.add(connectionKey(a, b));

    updateBarrierDisplay();
    refreshCurrentRoute();
    updateMetrics();
});

removeBarrierButton.addEventListener("click", () => {
    const [a, b] = barrierConnection.value.split("|");

    blockedConnections.delete(connectionKey(a, b));

    updateBarrierDisplay();
    refreshCurrentRoute();
    updateMetrics();
});

updateBarrierDisplay();



// =========================================
// 15. LAYOUT COMPARISON A / B / C
// =========================================

function sortByPosition(a, b) {
    if (a.mapY !== b.mapY) return a.mapY - b.mapY;
    return a.mapX - b.mapX;
}

function sortByPopulation(a, b) {
    return b.population - a.population;
}

function sortByCombinedPriority(a, b) {
    const maxPopulation = Math.max(
        ...cityData.wards.map(ward => ward.population)
    );

    const scoreA =
        (a.population / maxPopulation) * 0.7 +
        (1 - (a.mapX + a.mapY) / 200) * 0.3;

    const scoreB =
        (b.population / maxPopulation) * 0.7 +
        (1 - (b.mapX + b.mapY) / 200) * 0.3;

    return scoreB - scoreA;
}


// Budget-aware layout generator
function buildBudgetAwareLayout(sortedWards, budget) {

    const lines = [[], [], []];

    let currentDistance = 0;

    for (const ward of sortedWards) {

        let bestLines = null;
        let bestDistance = Infinity;

        // Try adding ward to every line
        for (let lineIndex = 0; lineIndex < 3; lineIndex++) {

            // Try every possible position in that line
            for (
                let position = 0;
                position <= lines[lineIndex].length;
                position++
            ) {

                const candidateLines = lines.map(line => [...line]);

                candidateLines[lineIndex].splice(
                    position,
                    0,
                    ward
                );

                const candidateDistance =
                    calculateLinesDistance(candidateLines);

                // Accept only candidates within budget
                if (
                    candidateDistance <= budget &&
                    candidateDistance < bestDistance
                ) {
                    bestDistance = candidateDistance;
                    bestLines = candidateLines;
                }
            }
        }

        // Add ward only when budget permits
        if (bestLines !== null) {
            lines.splice(
                0,
                lines.length,
                ...bestLines
            );

            currentDistance = bestDistance;
        }
    }

    return {
        lines,
        distance: currentDistance
    };
}


// Comparison result card
function createLayoutCard(name, description, lines, budget) {

    const card = document.createElement("div");
    card.className = "comparison-card";

    const distance = calculateLinesDistance(lines);

    
    const served = new Set(
    lines.flat().map(ward => ward.name)
);

    const unserved = cityData.wards.length - served.size;

    const score = Math.max(
        0,
        Math.min(
            100,
            100 - unserved * 5 - (distance / budget) * 20
        )
    );

    const heading = document.createElement("h3");
    heading.textContent = name;

    const descriptionText = document.createElement("p");
    descriptionText.textContent = description;

    const scoreText = document.createElement("p");
    scoreText.className = "score";
    scoreText.textContent =
        "Prototype score: " + score.toFixed(1) + " / 100";

    const distanceText = document.createElement("p");
    distanceText.textContent =
        "Estimated track: " + distance.toFixed(2) + " km";

    const budgetText = document.createElement("p");
    budgetText.textContent = "Budget: " + budget + " km";

    const status = document.createElement("p");

    status.className = distance <= budget
        ? "status-good"
        : "status-warning";

    status.textContent = distance <= budget
        ? "Within budget"
        : "Exceeds budget";

    const coverage = document.createElement("p");
    coverage.textContent = "Unserved wards: " + unserved;

    const lineDetails = document.createElement("div");

    lines.forEach((line, index) => {

        const p = document.createElement("p");

        p.textContent =
            ["Blue", "Green", "Red"][index] + ": " +
            (
                line.length > 0
                    ? line.map(ward => ward.name).join(" → ")
                    : "No wards assigned"
            );

        lineDetails.appendChild(p);
    });

    card.append(
        heading,
        descriptionText,
        scoreText,
        distanceText,
        budgetText,
        status,
        coverage,
        lineDetails
    );

    return card;
}


// Generate A / B / C comparisons
generateComparisonsButton.addEventListener("click", () => {

    const budget = Number(comparisonBudget.value);

    if (
        !Number.isFinite(budget) ||
        budget <= 0 ||
        budget > 1000
    ) {
        comparisonResults.textContent =
            "Enter a valid comparison budget between 1 and 1000 km.";

        return;
    }

    comparisonResults.replaceChildren();

    // Layout A - Population Priority
    const layoutA = buildBudgetAwareLayout(
        [...cityData.wards].sort(sortByPopulation),
        budget
    );

    // Layout B - Position Priority
    const layoutB = buildBudgetAwareLayout(
        [...cityData.wards].sort(sortByPosition),
        budget
    );

    // Layout C - Combined Priority
    const layoutC = buildBudgetAwareLayout(
        [...cityData.wards].sort(sortByCombinedPriority),
        budget
    );

    comparisonResults.appendChild(
        createLayoutCard(
            "Layout A - Population Priority",
            "Prioritises wards with higher population using a budget-aware insertion algorithm.",
            layoutA.lines,
            budget
        )
    );

    comparisonResults.appendChild(
        createLayoutCard(
            "Layout B - Position Priority",
            "Groups wards according to illustrative map positions while respecting the budget.",
            layoutB.lines,
            budget
        )
    );

    comparisonResults.appendChild(
        createLayoutCard(
            "Layout C - Combined Priority",
            "Combines population priority and illustrative position using a budget-aware algorithm.",
            layoutC.lines,
            budget
        )
    );

    console.log("MetroWeaver Layout Comparison:", {
        budget,
        layoutA,
        layoutB,
        layoutC
    });
});


// =========================================
// 16. INITIAL PAGE
// =========================================

showPage("register");

console.log("MetroWeaver initialized successfully.");

/* =========================================
   CLASSMATE LAYOUT TESTING
========================================= */

// 1. Find a ward by its name
function mwFindClassmateWard(name) {
    return cityData.wards.find(
        ward => ward.name.toLowerCase() === name.trim().toLowerCase()
    );
}

// 2. Calculate distance between two wards
function mwClassmateDistance(wardA, wardB) {
    const dx = wardA.mapX - wardB.mapX;
    const dy = wardA.mapY - wardB.mapY;

    const mapDistance = Math.sqrt(dx * dx + dy * dy);

    return mapDistance * cityData.designerSettings.distancePerMapUnitKm;
}

// 3. Calculate total distance of one metro line
function mwCalculateClassmateLineDistance(wards) {
    let totalDistance = 0;

    for (let i = 0; i < wards.length - 1; i++) {
        totalDistance += mwClassmateDistance(
            wards[i],
            wards[i + 1]
        );
    }

    return totalDistance;
}

// 4. Read and validate a classmate's ward sequence
function mwReadClassmateLine(inputId) {
    const input = document.getElementById(inputId).value;

    if (!input.trim()) {
        return [];
    }

    const names = input.split(",").map(name => name.trim());

    const wards = [];

    for (const name of names) {
        const ward = mwFindClassmateWard(name);

        if (!ward) {
            throw new Error("Ward not found: " + name);
        }

        wards.push(ward);
    }

    return wards;
}


/* =========================================
   16. CLASSMATE LAYOUT TESTING
========================================= */

let latestClassmateTestData = null;

// Find ward by name
function mwFindClassmateWard(name) {
    return cityData.wards.find(
        ward => ward.name.trim().toLowerCase() ===
        name.trim().toLowerCase()
    );
}

// Calculate distance between two wards
function mwClassmateDistance(wardA, wardB) {
    const dx = wardA.mapX - wardB.mapX;
    const dy = wardA.mapY - wardB.mapY;

    const mapDistance = Math.sqrt(dx * dx + dy * dy);

    return mapDistance *
        cityData.designerSettings.distancePerMapUnitKm;
}

// Calculate total distance of a metro line
function mwCalculateClassmateLineDistance(wards) {
    let distance = 0;

    for (let i = 0; i < wards.length - 1; i++) {
        distance += mwClassmateDistance(
            wards[i],
            wards[i + 1]
        );
    }

    return distance;
}

// Read wards entered in a line textarea
function mwReadClassmateLine(inputId) {
    const input = document.getElementById(inputId);

    const names = input.value
        .split(",")
        .map(name => name.trim())
        .filter(name => name !== "");

    const wards = names.map(name => {
        const ward = mwFindClassmateWard(name);

        if (!ward) {
            throw new Error("Ward not found: " + name);
        }

        return ward;
    });

    const uniqueNames = new Set(
        wards.map(ward => ward.name.toLowerCase())
    );

    if (uniqueNames.size !== wards.length) {
        throw new Error("Same ward cannot be added twice in one line.");
    }

    return wards;
}

// Add ward selectors
function mwInitializeWardSelectors() {
    const selectors = [
        "classmateBlueWardSelect",
        "classmateGreenWardSelect",
        "classmateRedWardSelect"
    ];

    selectors.forEach(id => {
        const select = document.getElementById(id);

        if (!select) return;

        select.innerHTML =
            '<option value="">Select Ward</option>';

        cityData.wards.forEach(ward => {
            const option = document.createElement("option");
            option.value = ward.name;
            option.textContent = ward.name;
            select.appendChild(option);
        });
    });
}

// Add selected ward to its line
function mwAddWardToLine(selectId, textareaId) {
    const select = document.getElementById(selectId);
    const textarea = document.getElementById(textareaId);

    if (!select || !textarea) return;

    const wardName = select.value;

    if (!wardName) {
        alert("Please select a ward first.");
        return;
    }

    const existingNames = textarea.value
        .split(",")
        .map(name => name.trim().toLowerCase());

    if (existingNames.includes(wardName.toLowerCase())) {
        alert("This ward is already added.");
        return;
    }

    textarea.value +=
        (textarea.value.trim() ? ", " : "") + wardName;

    select.value = "";
}

// Connect Add Ward buttons
document.getElementById("addBlueWard")?.addEventListener(
    "click",
    () => mwAddWardToLine(
        "classmateBlueWardSelect",
        "classmateBlueLine"
    )
);

document.getElementById("addGreenWard")?.addEventListener(
    "click",
    () => mwAddWardToLine(
        "classmateGreenWardSelect",
        "classmateGreenLine"
    )
);

document.getElementById("addRedWard")?.addEventListener(
    "click",
    () => mwAddWardToLine(
        "classmateRedWardSelect",
        "classmateRedLine"
    )
);

// Compare classmate layout
document.getElementById("testClassmateLayout")
    ?.addEventListener("click", function () {

    const result = document.getElementById(
        "classmateTestResult"
    );

    try {
        const name = document.getElementById(
            "classmateName"
        ).value.trim();

        const budget = Number(
            document.getElementById("classmateBudget").value
        );

        if (!name || !budget || budget <= 0) {
            alert("Please enter classmate name and valid budget.");
            return;
        }

        const blue = mwReadClassmateLine("classmateBlueLine");
        const green = mwReadClassmateLine("classmateGreenLine");
        const red = mwReadClassmateLine("classmateRedLine");

        if (
            blue.length < 2 ||
            green.length < 2 ||
            red.length < 2
        ) {
            alert("Please add at least 2 wards in each metro line.");
            return;
        }

        const allLines = [blue, green, red];

        const allWards = allLines.flat();

        const coveredNames = [
            ...new Set(
                allWards.map(ward => ward.name)
            )
        ];

        const unservedWards = cityData.wards
            .filter(ward =>
                !coveredNames.some(
                    name => name.toLowerCase() ===
                    ward.name.toLowerCase()
                )
            )
            .map(ward => ward.name);

        const totalDistance = allLines.reduce(
            (total, line) =>
                total + mwCalculateClassmateLineDistance(line),
            0
        );

        // Generate automatic layout for comparison
        generatePopulationDesign(budget);

        const automaticLines = latestGeneratedLines.map(
            line => [...line]
        );

        const automaticDistance =
            calculateLinesDistance(automaticLines);

        const automaticCoveredNames = [
            ...new Set(
                automaticLines.flat().map(ward => ward.name)
            )
        ];

        const automaticUnservedWards = cityData.wards
            .filter(ward =>
                !automaticCoveredNames.some(
                    name => name.toLowerCase() ===
                    ward.name.toLowerCase()
                )
            );

        const testData = {
            name,
            budget,
            blue: blue.map(ward => ward.name),
            green: green.map(ward => ward.name),
            red: red.map(ward => ward.name),
            totalDistance,
            coveredCount: coveredNames.length,
            unservedCount: unservedWards.length,
            unservedWards,
            budgetExceeded: totalDistance > budget,
            automaticDistance,
            automaticCoveredCount: automaticCoveredNames.length,
            automaticUnservedCount: automaticUnservedWards.length,
            distanceDifference: totalDistance - automaticDistance,
            coverageDifference:
                coveredNames.length - automaticCoveredNames.length,
            date: new Date().toLocaleString()
        };

        latestClassmateTestData = testData;

        result.innerHTML = `
            <h3>Classmate Layout Comparison</h3>

            <p><b>Name:</b> ${testData.name}</p>
            <p><b>Track Budget:</b> ${budget.toFixed(2)} km</p>

            <hr>

            <h4>Classmate Layout</h4>
            <p><b>Blue Line:</b> ${testData.blue.join(", ")}</p>
            <p><b>Green Line:</b> ${testData.green.join(", ")}</p>
            <p><b>Red Line:</b> ${testData.red.join(", ")}</p>

            <p><b>Estimated Track Used:</b>
                ${totalDistance.toFixed(2)} km
            </p>

            <p><b>Budget Usage:</b>
                ${((totalDistance / budget) * 100).toFixed(2)}%
            </p>

            <p><b>Covered Wards:</b>
                ${testData.coveredCount}
            </p>

            <p><b>Unserved Wards:</b>
                ${testData.unservedCount}
            </p>

            <p><b>Budget Status:</b>
                ${testData.budgetExceeded ? "Budget Exceeded" : "Within Budget"}
            </p>

            <hr>

            <h4>Automatic Layout</h4>

            <p><b>Automatic Layout Track Used:</b>
                ${automaticDistance.toFixed(2)} km
            </p>

            <p><b>Automatic Layout Covered Wards:</b>
                ${testData.automaticCoveredCount}
            </p>

            <p><b>Automatic Layout Unserved Wards:</b>
                ${testData.automaticUnservedCount}
            </p>

            <hr>

            <p><b>Track Distance Difference:</b>
                ${testData.distanceDifference.toFixed(2)} km
            </p>

            <p><b>Ward Coverage Difference:</b>
                ${testData.coverageDifference}
            </p>

            <p><b>Unserved Ward Names:</b>
                ${testData.unservedWards.join(", ") || "None"}
            </p>

            <p><b>Comparison Date:</b> ${testData.date}</p>
        `;

    } catch (error) {
        alert(error.message);
        console.error(error);
    }
});

// Manually save the latest comparison
document.getElementById("saveClassmateLayout")
    ?.addEventListener("click", function () {

    if (!latestClassmateTestData) {
        alert("Please compare a layout before saving.");
        return;
    }

    let savedLayouts = JSON.parse(
        localStorage.getItem("metroWeaverClassmateLayouts") || "[]"
    );

    const existingIndex = savedLayouts.findIndex(
        layout =>
            layout.name.toLowerCase() ===
            latestClassmateTestData.name.toLowerCase()
    );

    if (existingIndex !== -1) {
        savedLayouts[existingIndex] = latestClassmateTestData;
    } else {
        savedLayouts.push(latestClassmateTestData);
    }

    savedLayouts = savedLayouts.slice(-5);

    localStorage.setItem(
        "metroWeaverClassmateLayouts",
        JSON.stringify(savedLayouts)
    );

    mwDisplaySavedClassmateLayouts();

    alert("Classmate layout saved successfully!");
});

// Display saved layouts
function mwDisplaySavedClassmateLayouts() {
    const container = document.getElementById(
        "savedClassmateLayouts"
    );

    if (!container) return;

    const allSavedLayouts = JSON.parse(
    localStorage.getItem("metroWeaverClassmateLayouts") || "[]"
);

const searchInput = document.getElementById(
    "searchClassmateLayout"
);

const searchText = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

const savedLayouts = allSavedLayouts
    .map((layout, originalIndex) => ({
        layout,
        originalIndex
    }))
    .filter(item =>
        item.layout.name.toLowerCase().includes(searchText)
    );

    container.innerHTML = "";

    if (savedLayouts.length === 0) {
        container.textContent = "No classmate layouts saved yet.";
        return;
    }

    savedLayouts.forEach(({ layout, originalIndex }) => {
        const card = document.createElement("div");

        const heading = document.createElement("h4");
        heading.textContent = layout.name;

        const details = document.createElement("p");
        details.textContent =
            "Track Used: " +
            layout.totalDistance.toFixed(2) +
            " km | Covered Wards: " +
            layout.coveredCount;

        const date = document.createElement("p");
        date.textContent = "Saved: " + layout.date;
// View Layout Details Button
// Edit Layout Button
const editButton = document.createElement("button");
editButton.type = "button";
editButton.textContent = "Edit Layout";

editButton.addEventListener("click", () => {
    document.getElementById("classmateName").value = layout.name;
    document.getElementById("classmateBudget").value = layout.budget;

    document.getElementById("classmateBlueLine").value =
        layout.blue.join(", ");

    document.getElementById("classmateGreenLine").value =
        layout.green.join(", ");

    document.getElementById("classmateRedLine").value =
        layout.red.join(", ");

    alert("Layout loaded! You can now edit the wards.");

    document.getElementById("classmateName").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
const viewButton = document.createElement("button");
viewButton.type = "button";
viewButton.textContent = "View Details";

viewButton.addEventListener("click", () => {
    alert(
        "CLASSMATE LAYOUT DETAILS\n\n" +
        "Name: " + layout.name + "\n" +
        "Budget: " + layout.budget + " km\n\n" +
        "Blue Line: " + layout.blue.join(", ") + "\n" +
        "Green Line: " + layout.green.join(", ") + "\n" +
        "Red Line: " + layout.red.join(", ") + "\n\n" +
        "Track Used: " + layout.totalDistance.toFixed(2) + " km\n" +
        "Covered Wards: " + layout.coveredCount + "\n" +
        "Unserved Wards: " + layout.unservedCount
    );
});
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete Layout";

        deleteButton.addEventListener("click", () => {
        mwDeleteClassmateLayout(originalIndex);
        });

        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(date);
        card.appendChild(viewButton);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        container.appendChild(card);
    });
}

// Delete saved layout
function mwDeleteClassmateLayout(index) {
    const savedLayouts = JSON.parse(
        localStorage.getItem("metroWeaverClassmateLayouts") || "[]"
    );

    savedLayouts.splice(index, 1);

    localStorage.setItem(
        "metroWeaverClassmateLayouts",
        JSON.stringify(savedLayouts)
    );

    mwDisplaySavedClassmateLayouts();
}

// Initialize classmate section
// Search Saved Classmate Layouts
document.getElementById("searchClassmateLayout")
    ?.addEventListener("input", function () {
        mwDisplaySavedClassmateLayouts();
    });
mwDisplaySavedClassmateLayouts();
mwInitializeWardSelectors();

console.log("Classmate Layout Testing initialized successfully.");
// ============================================
// METRO STATION POSITIONS - SCHEMATIC MAP
// ============================================


// ============================================
// METROWEAVER - INTERACTIVE 2D CITY MAP
// ============================================


function renderCityMap() {
    const map = document.getElementById("cityMap");

    if (!map || !cityData.neighbourhoods) {
        console.error("City map or neighbourhood data missing!");
        return;
    }

    map.innerHTML = "";

    // ============================================
    // DRAW 3 COLOUR-CODED METRO LINES
    // ============================================

   
function updateMetroLines() {

    // Remove old metro lines
    const oldSVG = map.querySelector(".metro-lines-svg");

    if (oldSVG) {
        oldSVG.remove();
    }

    const svgNS = "http://www.w3.org/2000/svg";
    const metroSVG = document.createElementNS(svgNS, "svg");

    metroSVG.classList.add("metro-lines-svg");

    metroSVG.setAttribute("viewBox", "0 0 100 100");
    metroSVG.setAttribute("preserveAspectRatio", "none");

    metroSVG.style.position = "absolute";
    metroSVG.style.width = "100%";
    metroSVG.style.height = "100%";
    metroSVG.style.top = "0";
    metroSVG.style.left = "0";
    metroSVG.style.pointerEvents = "none";
    metroSVG.style.zIndex = "1";

    const metroLineColors = {
        blue: "#2563eb",
        green: "#16a34a",
        red: "#dc2626"
    };

    Object.entries(metroLines).forEach(([lineName, stations]) => {

        const points = stations
            .map(station => metroStationMapPositions[station])
            .filter(position => position);

        if (points.length < 2) return;

        const polyline = document.createElementNS(
            svgNS,
            "polyline"
        );

        polyline.setAttribute(
            "points",
            points.map(p => `${p.x},${p.y}`).join(" ")
        );

        polyline.setAttribute("fill", "none");
        polyline.setAttribute("stroke", metroLineColors[lineName]);
        polyline.setAttribute("stroke-width", "0.9");
        polyline.setAttribute("stroke-linecap", "round");
        polyline.setAttribute("stroke-linejoin", "round");

        metroSVG.appendChild(polyline);
    });

    map.appendChild(metroSVG);
}

// Draw metro lines when map loads
updateMetroLines();

    // ============================================
    // DISPLAY 20 NEIGHBOURHOODS
    // ============================================

    cityData.neighbourhoods.forEach(area => {
        const marker = document.createElement("div");

        marker.className = "neighbourhood-marker";
        marker.style.left = area.mapX + "%";
        marker.style.top = area.mapY + "%";

        marker.innerHTML = `
            <span class="neighbourhood-dot"></span>
            <span class="neighbourhood-name">${area.name}</span>
        `;

        marker.title = area.name;

marker.addEventListener("click", function () {
    alert(
        "Neighbourhood: " + area.name +
        "\nCity: Mumbai" +
        "\nState: Maharashtra"
    );
});

map.appendChild(marker);
    });

   // ============================================
// DISPLAY 12 METRO STATIONS
// ============================================

Object.entries(metroStationMapPositions).forEach(
    ([station, position]) => {

        const marker = document.createElement("div");

        marker.className = "metro-station-marker";
        marker.style.left = position.x + "%";
        marker.style.top = position.y + "%";

        marker.innerHTML = `
            <span class="metro-station-dot"></span>
            <span class="metro-station-name">${station}</span>
        `;

        marker.title = "Metro Station: " + station;

        // METRO STATION CLICK POPUP
        marker.addEventListener("click", function () {
            if (marker.dataset.dragged === "true") {
                marker.dataset.dragged = "false";
                return;
            }

            alert(
                "Metro Station: " + station +
                "\nCity: Mumbai" +
                "\nState: Maharashtra"
            );
        });

        // DRAG AND DROP FUNCTIONALITY

let isDragging = false;

marker.addEventListener("pointerdown", function (event) {
    event.preventDefault();

    isDragging = true;
    marker.dataset.dragged = "false";

    marker.setPointerCapture(event.pointerId);
});

marker.addEventListener("pointermove", function (event) {

    if (!isDragging) return;

    const rect = map.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    marker.dataset.dragged = "true";

    const newX = Math.max(0, Math.min(100, x));
    const newY = Math.max(0, Math.min(100, y));

    marker.style.left = newX + "%";
    marker.style.top = newY + "%";

    metroStationMapPositions[station].x = newX;
    metroStationMapPositions[station].y = newY;

    updateMetroLines();
    buildGraph();
    // UPDATE DRAG STATUS MESSAGE
const dragStatus = document.getElementById("dragStatus");

if (dragStatus) {
    dragStatus.textContent = "Moving Station: " + station;
    dragStatus.style.background = "#fef3c7";
    dragStatus.style.color = "#92400e";
}
});

marker.addEventListener("pointerup", function () {

    if (marker.dataset.dragged === "true") {

        const dragStatus = document.getElementById("dragStatus");

        if (dragStatus) {
            dragStatus.textContent =
                "Station Moved Successfully: " + station;

            dragStatus.style.background = "#dcfce7";
            dragStatus.style.color = "#166534";
        }
    }

    isDragging = false;
});

marker.addEventListener("pointercancel", function () {
    isDragging = false;
});
        map.appendChild(marker);
    }
);
    console.log("Three Colour-Coded Metro Lines Displayed!");
    console.log("12 Metro Station Markers Displayed!");
    console.log(
        "Interactive City Map Loaded:",
        cityData.neighbourhoods.length,
        "Neighbourhoods"
    );
}

renderCityMap();
