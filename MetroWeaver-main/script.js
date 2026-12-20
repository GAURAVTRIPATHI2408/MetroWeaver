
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
            addConnection(stations[i], stations[i + 1], 5, lineLabels[key]);
        }
    });

    // Illustrative interchange connections.
    addConnection("Andheri", "Andheri East", 4, "Interchange");
    addConnection("Andheri East", "Ghatkopar", 6, "Interchange");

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

    const budget = Number($("trackBudget").value);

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
    const exists = graph[a]?.some(edge => edge.station === b);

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

// 5. Classmate layout testing button
document.getElementById("testClassmateLayout").addEventListener(
    "click",
    function () {
        const result = document.getElementById("classmateTestResult");

        try {
            const classmateName =
                document.getElementById("classmateName").value.trim();

            const budget = Number(
                document.getElementById("classmateBudget").value
            );

            if (!classmateName) {
                throw new Error("Please enter the classmate name.");
            }

            if (!Number.isFinite(budget) || budget <= 0) {
                throw new Error("Please enter a valid track budget.");
            }

            const blue = mwReadClassmateLine("classmateBlueLine");
            const green = mwReadClassmateLine("classmateGreenLine");
            const red = mwReadClassmateLine("classmateRedLine");

// Generate automatic layout using the same budget
generatePopulationDesign(budget);

// Get automatic layout data
const automaticLines = latestGeneratedLines;

const automaticDistance = calculateLinesDistance(
    automaticLines
);

const automaticCoveredWards = new Set();

automaticLines.forEach(line => {
    line.forEach(ward => {
        automaticCoveredWards.add(ward.name);
    });
});

const automaticUnservedCount =
    cityData.wards.length - automaticCoveredWards.size;


            const allLines = [blue, green, red];

            if (allLines.every(line => line.length < 2)) {
                throw new Error(
                    "Enter at least two wards in one metro line."
                );
            }

            const totalDistance = allLines.reduce(
                (total, line) =>
                    total + mwCalculateClassmateLineDistance(line),
                0
            );

            const coveredWards = new Set();

            allLines.forEach(line => {
                line.forEach(ward => coveredWards.add(ward.name));
            });

            const unservedWards = cityData.wards
                .filter(ward => !coveredWards.has(ward.name))
                .map(ward => ward.name);

            const budgetUsed = (totalDistance / budget) * 100;

            const testData = {
                name: classmateName,
                budget: budget,
                blue: blue.map(ward => ward.name),
                green: green.map(ward => ward.name),
                red: red.map(ward => ward.name),
                totalDistance: totalDistance,
                coveredCount: coveredWards.size,
                unservedCount: unservedWards.length,
                unservedWards: unservedWards,
                
budgetExceeded: totalDistance > budget,

// Automatic layout comparison data
automaticDistance: automaticDistance,
automaticCoveredCount: automaticCoveredWards.size,
automaticUnservedCount: automaticUnservedCount,

distanceDifference: totalDistance - automaticDistance,
coverageDifference: coveredWards.size - automaticCoveredWards.size,

date: new Date().toLocaleString()

            };

            result.innerHTML = `
                <h3>Classmate Layout Results</h3>

                <p><strong>Name:</strong> ${testData.name}</p>

                <p><strong>Track Budget:</strong>
                    ${budget.toFixed(2)} km
                </p>

                <p><strong>Estimated Track Used:</strong>
                    ${totalDistance.toFixed(2)} km
                </p>

                <p><strong>Budget Usage:</strong>
                    ${budgetUsed.toFixed(2)}%
                </p>

                <p><strong>Covered Wards:</strong>
                    ${coveredWards.size} / ${cityData.wards.length}
                </p>

                <p><strong>Unserved Wards:</strong>
                    ${unservedWards.length}
                </p>

                <p><strong>Budget Status:</strong>
                    ${totalDistance <= budget
                        ? "Within Budget"
                        : "Budget Exceeded"}
                </p>

<p><strong>Automatic Layout Track Used:</strong>
    ${automaticDistance.toFixed(2)} km
</p>

<p><strong>Automatic Layout Covered Wards:</strong>
    ${automaticCoveredWards.size} / ${cityData.wards.length}
</p>

<p><strong>Automatic Layout Unserved Wards:</strong>
    ${automaticUnservedCount}
</p>

<hr>

<h4>Classmate vs Automatic Layout</h4>

<p><strong>Track Distance Difference:</strong>
    ${(totalDistance - automaticDistance).toFixed(2)} km
</p>

<p><strong>Ward Coverage Difference:</strong>
    ${coveredWards.size - automaticCoveredWards.size} wards
</p>


                <p><strong>Unserved Ward Names:</strong>
                    ${unservedWards.length
                        ? unservedWards.join(", ")
                        : "None"}
                </p>
            `;

            const savedLayouts = JSON.parse(
                localStorage.getItem("metroWeaverClassmateLayouts") || "[]"
            );

            
const existingIndex = savedLayouts.findIndex(
    layout =>
        layout.name.trim().toLowerCase() ===
        testData.name.trim().toLowerCase()
);

if (existingIndex !== -1) {
    savedLayouts[existingIndex] = testData;
} else {
    savedLayouts.push(testData);
}

localStorage.setItem(
    "metroWeaverClassmateLayouts",
    JSON.stringify(savedLayouts.slice(-5))
);

mwDisplaySavedClassmateLayouts();


            localStorage.setItem(
                "metroWeaverClassmateLayouts",
                JSON.stringify(savedLayouts.slice(-5))
            );

            mwDisplaySavedClassmateLayouts();

        } catch (error) {
            result.innerHTML = `
                <p style="color: red;">
                    ${error.message}
                </p>
            `;
        }
    }
);

// 6. Display saved classmate layouts
function mwDisplaySavedClassmateLayouts() {
    const container = document.getElementById("savedClassmateLayouts");

    const savedLayouts = JSON.parse(
        localStorage.getItem("metroWeaverClassmateLayouts") || "[]"
    );

    if (savedLayouts.length === 0) {
        container.textContent = "No classmate layouts saved yet.";
        return;
    }

    container.innerHTML = savedLayouts.map((layout, index) => `
        <div class="classmate-saved-item">
            <h4>${index + 1}. ${layout.name}</h4>
            <p>Track Used: ${layout.totalDistance.toFixed(2)} km</p>
            <p>Covered Wards: ${layout.coveredCount}</p>
            <p>Unserved Wards: ${layout.unservedCount}</p>

<p>Automatic Track Used:
    ${layout.automaticDistance !== undefined
        ? layout.automaticDistance.toFixed(2) + " km"
        : "Not available"}
</p>

<p>Automatic Covered Wards:
    ${layout.automaticCoveredCount !== undefined
        ? layout.automaticCoveredCount
        : "Not available"}
</p>

<p>Distance Difference:
    ${layout.distanceDifference !== undefined
        ? layout.distanceDifference.toFixed(2) + " km"
        : "Not available"}
</p>

            <p>Budget: ${layout.budgetExceeded
                ? "Exceeded"
                : "Within Budget"}</p>

<button
    type="button"
    onclick="mwDeleteClassmateLayout(${index})"
>
    Delete
</button>

        </div>
    `).join("");
}

function mwDeleteClassmateLayout(index) {
    const savedLayouts = JSON.parse(
        localStorage.getItem("metroWeaverClassmateLayouts") || "[]"
    );

    if (index < 0 || index >= savedLayouts.length) {
        return;
    }

    savedLayouts.splice(index, 1);

    localStorage.setItem(
        "metroWeaverClassmateLayouts",
        JSON.stringify(savedLayouts)
    );

    mwDisplaySavedClassmateLayouts();

    console.log("Classmate layout deleted successfully.");
}

// 7. Load saved layouts when the page opens
mwDisplaySavedClassmateLayouts();

/* =========================================
   CLASSMATE WARD DROPDOWN SELECTORS
========================================= */

function mwInitializeWardSelectors() {

    const lineConfigs = [
        {
            selectId: "classmateBlueWardSelect",
            textareaId: "classmateBlueLine",
            buttonId: "addBlueWard"
        },
        {
            selectId: "classmateGreenWardSelect",
            textareaId: "classmateGreenLine",
            buttonId: "addGreenWard"
        },
        {
            selectId: "classmateRedWardSelect",
            textareaId: "classmateRedLine",
            buttonId: "addRedWard"
        }
    ];

    lineConfigs.forEach(config => {

        const select = document.getElementById(config.selectId);
        const textarea = document.getElementById(config.textareaId);
        const button = document.getElementById(config.buttonId);

        if (!select || !textarea || !button) return;

        cityData.wards.forEach(ward => {
            const option = document.createElement("option");

            option.value = ward.name;
            option.textContent = ward.name;

            select.appendChild(option);
        });

        button.addEventListener("click", function () {

            const wardName = select.value;

            if (!wardName) {
                alert("Please select a ward first.");
                return;
            }

            const currentWards = textarea.value
                .split(",")
                .map(name => name.trim())
                .filter(Boolean);

            if (currentWards.includes(wardName)) {
                alert("This ward is already added to this line.");
                return;
            }

            currentWards.push(wardName);

            textarea.value = currentWards.join(", ");

            select.value = "";
        });
    });
}

mwInitializeWardSelectors();
