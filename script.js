
console.log("Welcome to MetroWeaver!");

// 1. Sample Metro Lines

const metroLines = {
    blue: ["Andheri", "Bandra", "Dadar", "CSMT"],
    green: ["Thane", "Ghatkopar", "Kurla", "Churchgate"],
    red: ["Borivali", "Malad", "Andheri East", "Airport"]
};

// 2. Create Metro Network Graph

const graph = {};

function addStation(station) {
    if (!graph[station]) {
        graph[station] = [];
    }
}

function addConnection(a, b, time, line) {
    addStation(a);
    addStation(b);

    graph[a].push({
        station: b,
        time: time,
        line: line
    });

    graph[b].push({
        station: a,
        time: time,
        line: line
    });
}

function addMetroLine(stations, line) {
    for (let i = 0; i < stations.length - 1; i++) {
        addConnection(stations[i], stations[i + 1], 5, line);
    }
}

// 3. Add Three Metro Lines

addMetroLine(metroLines.blue, "Blue");
addMetroLine(metroLines.green, "Green");
addMetroLine(metroLines.red, "Red");

// 4. Add Sample Interchange Connections

addConnection("Andheri", "Andheri East", 4, "Interchange");
addConnection("Andheri East", "Ghatkopar", 6, "Interchange");

console.log("Metro Network:", graph);

// 5. Get HTML Elements

const registerSection = document.getElementById("registerSection");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const showLogin = document.getElementById("showLogin");
const showRegister = document.getElementById("showRegister");

const registerMessage = document.getElementById("registerMessage");
const loginMessage = document.getElementById("loginMessage");

const logoutButton = document.getElementById("logoutButton");

const startStation = document.getElementById("startStation");
const endStation = document.getElementById("endStation");
const findRouteButton = document.getElementById("findRoute");
const routeResult = document.getElementById("routeResult");

// 6. Page Navigation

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

// 7. Registration

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    if (password.length < 6) {
        registerMessage.textContent = "Password must have at least 6 characters.";
        return;
    }

    const existingUser = localStorage.getItem("metroWeaverUser");

    if (existingUser) {
        const savedUser = JSON.parse(existingUser);

        if (savedUser.email === email) {
            registerMessage.textContent = "Email already registered. Please login.";
            return;
        }
    }

    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("metroWeaverUser", JSON.stringify(user));

    registerMessage.textContent = "Registration successful! Please login.";

    registerForm.reset();

    setTimeout(() => {
        registerMessage.textContent = "";
        showPage("login");
        document.getElementById("loginEmail").value = email;
    }, 1000);
});

// 8. Login

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const storedUser = localStorage.getItem("metroWeaverUser");

    if (!storedUser) {
        loginMessage.textContent = "No account found. Please register first.";
        return;
    }

    const user = JSON.parse(storedUser);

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

// 9. Logout

logoutButton.addEventListener("click", function() {
    routeResult.textContent = "";
    loginMessage.textContent = "";
    loginForm.reset();
    showPage("login");
});

// 10. Fill Station Dropdowns

const allStations = Object.values(metroLines).flat();

allStations.forEach(station => {
    const option1 = document.createElement("option");
    option1.value = station;
    option1.textContent = station;

    const option2 = document.createElement("option");
    option2.value = station;
    option2.textContent = station;

    startStation.appendChild(option1);
    endStation.appendChild(option2);
});

// 11. Dijkstra Shortest Path Algorithm

function dijkstra(start, destination) {
    const distances = {};
    const previous = {};
    const visited = new Set();

    for (const station in graph) {
        distances[station] = Infinity;
        previous[station] = null;
    }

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

        if (current === null) break;
        if (current === destination) break;

        visited.add(current);

        for (const connection of graph[current]) {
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

    if (distances[destination] === Infinity) {
        return null;
    }

    const path = [];
    let current = destination;

    while (current !== null) {
        path.unshift(current);

        const previousStep = previous[current];

        current = previousStep
            ? previousStep.station
            : null;
    }

    // Calculate actual metro lines used.
    const linesUsed = [];

    for (let i = 1; i < path.length; i++) {
        const line = previous[path[i]].line;

        if (line !== "Interchange" &&
            linesUsed[linesUsed.length - 1] !== line) {
            linesUsed.push(line);
        }
    }

    return {
        path: path,
        time: distances[destination],
        transfers: Math.max(0, linesUsed.length - 1),
        lines: linesUsed
    };
}

// 12. Find Route

findRouteButton.addEventListener("click", function() {
    const start = startStation.value;
    const destination = endStation.value;

    if (!start || !destination) {
        routeResult.textContent =
            "Please select both stations.";
        return;
    }

    if (start === destination) {
        routeResult.textContent =
            "Starting station and destination are the same.";
        return;
    }

    const result = dijkstra(start, destination);

    if (!result) {
        routeResult.textContent =
            "No route found in the sample metro network.";
        return;
    }

    routeResult.innerHTML = `
        <h3>Route Found Successfully!</h3>
        <p><strong>Starting Station:</strong> ${start}</p>
        <p><strong>Destination:</strong> ${destination}</p>
        <p><strong>Route:</strong> ${result.path.join(" → ")}</p>
        <p><strong>Metro Lines:</strong> ${result.lines.join(", ")}</p>
        <p><strong>Estimated Travel Time:</strong> ${result.time} minutes</p>
        <p><strong>Transfers:</strong> ${result.transfers}</p>
        <p>Calculated using Dijkstra's Shortest Path Algorithm.</p>
    `;
});

// 13. Initial Page

showPage("register");
