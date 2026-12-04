const map = L.map("map").setView([20, 60], 2);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

const trips = [
  { name: "Spain",     coords: [40.42, -3.70],   page: "spain.html" },
  { name: "Colombia",  coords: [4.71, -74.07],   page: "colombia.html" },
  { name: "Vietnam",   coords: [21.03, 105.85],  page: "vietnam.html" },
  { name: "Thailand",  coords: [13.76, 100.50],  page: "thailand.html" },
  { name: "Indonesia", coords: [-8.67, 115.21],  page: "indonesia.html" },
  { name: "Croatia",   coords: [45.81, 15.98],   page: "croatia.html" }
];

trips.forEach(trip => {
  L.marker(trip.coords)
    .addTo(map)
    .bindPopup(`<strong>${trip.name}</strong><br><a href="${trip.page}">Katso matka</a>`);
});