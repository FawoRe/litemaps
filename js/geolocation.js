export function locateMe(map) {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            L.marker([lat, lng]).addTo(map)
                .bindPopup("Вы здесь")
                .openPopup();
            map.setView([lat, lng], 14);
        });
    } else {
        alert("Геолокация не поддерживается");
    }
}
