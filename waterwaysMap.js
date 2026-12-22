document.addEventListener("DOMContentLoaded", function () {

    const mapElement = document.getElementById("waterwaysMap");

    if (!mapElement || typeof L === "undefined") {
        console.error("Waterways map or Leaflet library missing.");
        return;
    }

    const waterwaysMap = L.map("waterwaysMap");
    window.waterwaysMapInstance = waterwaysMap;
    window.waterwaysMapBounds = null;

    window.refreshWaterwaysMap = function () {
        requestAnimationFrame(() => {
            waterwaysMap.invalidateSize(true);

            if (window.waterwaysMapBounds &&
                window.waterwaysMapBounds.isValid()) {
                waterwaysMap.fitBounds(window.waterwaysMapBounds, {
                    padding: [30, 30]
                });
            }
        });
    };

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(waterwaysMap);

    const waterwayStyles = {
        "Dahisar": "#2563eb",
        "Malad Creek": "#16a34a",
        "Mahim": "#dc2626"
    };

    fetch("gis-data/mumbai_waterways_cwc_wgs84_corrected.geojson")
        .then(response => {
            if (!response.ok) {
                throw new Error("GeoJSON loading failed: " + response.status);
            }
            return response.json();
        })
        .then(data => {

            const waterwaysLayer = L.geoJSON(data, {

                style: function (feature) {
                    const name = feature.properties.river_name;

                    return {
                        color: waterwayStyles[name] || "#0891b2",
                        weight: 5,
                        opacity: 0.9
                    };
                },

                onEachFeature: function (feature, layer) {
                    const properties = feature.properties;

                    layer.bindPopup(
                        "<strong>" + properties.river_name + "</strong>" +
                        "<br>District: " + properties.district +
                        "<br>State: " + properties.state +
                        "<br>Length: " +
                        Number(properties.length_km).toFixed(2) + " km" +
                        "<br>Source: " + properties.source
                    );
                }

            }).addTo(waterwaysMap);

            window.waterwaysMapBounds = waterwaysLayer.getBounds();

            if (!document.getElementById("dashboardSection")?.hidden) {
                window.refreshWaterwaysMap();
            }

            console.log("CWC Mumbai waterways loaded successfully.");
            console.log("Waterway features:", data.features.length);

        })
        .catch(error => {
            console.error("Waterways map error:", error);

            const message = document.createElement("p");
            message.textContent =
                "Waterways data could not load. Check the local server and GeoJSON file.";
            mapElement.appendChild(message);
        });

});
