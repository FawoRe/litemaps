import { initMap } from './map.js';
import { locateMe } from './geolocation.js';
import { searchPlace } from './search.js';
import { addRoute } from './routing.js';
import { loadPlaces } from './storage.js';

const map = initMap();

// Кнопка "Местоположение"
document.getElementById("locateBtn").addEventListener("click", () => {
    locateMe(map);
});

// Кнопка "Поиск"
document.getElementById("searchBtn").addEventListener("click", async () => {
    const query = document.getElementById("searchInput").value;
    if (query.trim()) {
        await searchPlace(map, query);
    }
});

// Загружаем сохранённые места при старте
loadPlaces(map);
