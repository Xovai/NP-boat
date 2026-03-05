document.addEventListener("DOMContentLoaded", () => {
  const mapDiv = document.getElementById("mapdiv");
  if (!mapDiv) return;

  // Define Singapore map boundaries
  const sw = L.latLng(1.144, 103.535);
  const ne = L.latLng(1.494, 104.502);
  const bounds = L.latLngBounds(sw, ne);

  // Initialize map
  const map = L.map("mapdiv", {
    center: L.latLng(1.2868108, 103.8545349), // Default center (Downtown SG)
    zoom: 16,
    maxBounds: bounds,
  });

  // Add OneMap base layer
  const basemap = L.tileLayer(
    "https://www.onemap.gov.sg/maps/tiles/Default/{z}/{x}/{y}.png",
    {
      detectRetina: true,
      maxZoom: 19,
      minZoom: 11,
      attribution:
        '<img src="https://www.onemap.gov.sg/web-assets/images/logo/om_logo.png" style="height:20px;width:20px;"/>&nbsp;<a href="https://www.onemap.gov.sg/" target="_blank">OneMap</a>&nbsp;&copy;&nbsp;contributors&nbsp;&#124;&nbsp;<a href="https://www.sla.gov.sg/" target="_blank">Singapore Land Authority</a>',
    }
  );
  basemap.addTo(map);

  // --- 📍 Enable live location tracking ---
  // Start location watch (continuous tracking)
  map.locate({ setView: true, watch: true, maxZoom: 18 });

  let userMarker = null;
  let accuracyCircle = null;

  // When a location is found
  map.on("locationfound", (e) => {
    const { latitude, longitude, accuracy } = e;

    // Create or update marker
    if (!userMarker) {
      userMarker = L.marker([latitude, longitude]).addTo(map);
      
    } else {
      userMarker.setLatLng([latitude, longitude]);
    }

    // Create or update accuracy circle
    if (!accuracyCircle) {
      accuracyCircle = L.circle([latitude, longitude], { radius: accuracy }).addTo(map);
    } else {
      accuracyCircle.setLatLng([latitude, longitude]);
      accuracyCircle.setRadius(accuracy);
    }

    // Optionally, keep centering the map on the user
    map.setView([latitude, longitude]);
  });

  // When location access is denied or fails
  map.on("locationerror", (e) => {
    console.warn("Location error:", e.message);
    alert("Unable to access your location. Please enable GPS or grant permission.");
  });
});
