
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

function generatePopulationDesign(budget) {
    const wards = [...cityData.wards].sort((a, b) =>
        b.population - a.population
    );

    const lines = splitIntoThreeLines(wards);
    latestGeneratedLines = lines;

    renderGeneratedLines(lines, budget);
    updateMetrics();
}

generateMetroLinesButton.addEventListener("click", () => {
    const budget = Number($("designerBudget").value);

    if (!Number.isFinite(budget) || budget <= 0 || budget > 1000) {
        generatedMetroLinesContainer.textContent =
            "Enter a valid budget between 1 and 1000 km.";
        return;
    }

    generatePopulationDesign(budget);
});

// =========================================
// 11. BUDGET CALCULATOR
// =========================================

function updateTrackUsageMetric() {
    const budget = Number(trackBudgetInput.value);

    if (!Number.isFinite(budget) || budget <= 0) return;

    const used = latestGeneratedLines.length
        ? calculateLinesDistance(latestGeneratedLines)
        : 0;

    trackUsageMetricElement.textContent =
        used.toFixed(2) + " / " + budget + " km";
}

calculateBudgetButton.addEventListener("click", () => {
    const budget = Number(trackBudgetInput.value);

    if (!Number.isFinite(budget) || budget <= 0 || budget > 1000) {
        budgetResult.textContent =
            "Please enter a budget between 1 and 1000 km.";
        return;
    }

    const used = latestGeneratedLines.length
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
            : "Status: Budget Exceeded by " + Math.abs(remaining).toFixed(2) + " km"
    ];

    budgetResult.appendChild(heading);

    values.forEach(value => {
        const p = document.createElement("p");
        p.textContent = value;
        budgetResult.appendChild(p);
    });

    const note = document.createElement("p");
    note.textContent = latestGeneratedLines.length
        ? "Track usage is estimated from the generated ward sequences."
        : "Generate metro lines first. Until then, estimated track usage is zero.";

    budgetResult.appendChild(note);
    updateTrackUsageMetric();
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

    const budget = Number(trackBudgetInput.value) || 0;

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

function createLayoutCard(name, description, lines, budget) {
    const card = document.createElement("div");
    card.className = "comparison-card";

    const distance = calculateLinesDistance(lines);
    const served = new Set(lines.flat().map(ward => ward.name));
    const unserved = cityData.wards.length - served.size;

    const score = Math.max(
        0,
        Math.min(100, 100 - unserved * 5 -
            Math.max(0, distance - budget) * 2)
    );

    const heading = document.createElement("h3");
    heading.textContent = name;

    const descriptionText = document.createElement("p");
    descriptionText.textContent = description;

    const scoreText = document.createElement("p");
    scoreText.className = "score";
    scoreText.textContent = "Prototype score: " + score.toFixed(1) + " / 100";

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
    coverage.textContent =
        "Unserved wards: " + unserved;

    const lineDetails = document.createElement("div");

    lines.forEach((line, index) => {
        const p = document.createElement("p");
        p.textContent =
            ["Blue", "Green", "Red"][index] + ": " +
            line.map(ward => ward.name).join(" → ");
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

generateComparisonsButton.addEventListener("click", () => {
    const budget = Number(comparisonBudget.value);

    if (!Number.isFinite(budget) || budget <= 0 || budget > 1000) {
        comparisonResults.textContent =
            "Enter a valid comparison budget between 1 and 1000 km.";
        return;
    }

    comparisonResults.replaceChildren();

    const layoutA = splitIntoThreeLines(
        [...cityData.wards].sort(sortByPopulation)
    );

    const layoutB = splitIntoThreeLines(
        [...cityData.wards].sort(sortByPosition)
    );

    const layoutC = splitIntoThreeLines(
        [...cityData.wards].sort(sortByCombinedPriority)
    );

    comparisonResults.appendChild(
        createLayoutCard(
            "Layout A - Population Priority",
            "Prioritises wards with higher population.",
            layoutA,
            budget
        )
    );

    comparisonResults.appendChild(
        createLayoutCard(
            "Layout B - Position Priority",
            "Groups wards according to illustrative map positions.",
            layoutB,
            budget
        )
    );

    comparisonResults.appendChild(
        createLayoutCard(
            "Layout C - Combined Priority",
            "Combines population priority and illustrative position.",
            layoutC,
            budget
        )
    );
});

// =========================================
// 16. INITIAL PAGE
// =========================================

showPage("register");

console.log("MetroWeaver initialized successfully.");
