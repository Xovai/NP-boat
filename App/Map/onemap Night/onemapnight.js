document.addEventListener("DOMContentLoaded", () => {
  const mapDiv = document.getElementById("mapdiv");
  if (!mapDiv) return;

  // Define Singapore map boundaries
  const sw = L.latLng(1.144, 103.535);
  const ne = L.latLng(1.494, 104.502);
  const bounds = L.latLngBounds(sw, ne);

  // Initialize map
  const map = L.map("mapdiv", {
    center: L.latLng(1.2868108, 103.8545349), // Downtown Singapore
    zoom: 20,
    maxBounds: bounds,
  });

  // Add OneMap base layer
  const basemap = L.tileLayer(
    "https://www.onemap.gov.sg/maps/tiles/Night/{z}/{x}/{y}.png",
    {
      detectRetina: true,
      maxZoom: 19,
      minZoom: 11,
      attribution:
        '<img src="https://www.onemap.gov.sg/web-assets/images/logo/om_logo.png" style="height:20px;width:20px;"/>&nbsp;<a href="https://www.onemap.gov.sg/" target="_blank">OneMap</a>&nbsp;&copy;&nbsp;contributors&nbsp;&#124;&nbsp;<a href="https://www.sla.gov.sg/" target="_blank">Singapore Land Authority</a>',
    }
  );

  basemap.addTo(map);

  // Example: Marker for default location
  const marker = L.marker([1.2868108, 103.8545349]).addTo(map);
  marker.bindPopup("<b>Ngee Ann Polytechnic Control Panel</b>").openPopup();
});
