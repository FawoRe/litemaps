export async function searchPlace(map, query) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}`;
    const response = await fetch(url);
    const results = await response.json();

    if (results.length === 0) {
        alert("Место не найдено");
        return;
    }

    const place = results[0];
    const lat = parseFloat(place.lat);
    const lon = parseFloat(place.lon);

    L.marker([lat, lon]).addTo(map)
        .bindPopup(place.display_name)
        .openPopup();

    map.setView([lat, lon], 14);
}
