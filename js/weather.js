
"use strict";

// Retrieve city coordinates and weather information.
async function fetchWeatherForCity(city) {
    const cityName = city.trim();

    if (!cityName) {
        throw new Error("Please enter a city name.");
    }

    // AJAX request 1: Find the city using Open-Meteo Geocoding.
    const locationData = await $.ajax({
        url: "https://geocoding-api.open-meteo.com/v1/search",
        method: "GET",
        dataType: "json",
        data: {
            name: cityName,
            count: 1,
            language: "en",
            format: "json"
        }
    });

    if (!locationData.results || locationData.results.length === 0) {
        throw new Error("City not found. Please try another city.");
    }

    const location = locationData.results[0];

    // AJAX request 2: Retrieve current weather and seven-day forecast.
    const weatherData = await $.ajax({
        url: "https://api.open-meteo.com/v1/forecast",
        method: "GET",
        dataType: "json",
        data: {
            latitude: location.latitude,
            longitude: location.longitude,
            current: [
                "temperature_2m",
                "apparent_temperature",
                "relative_humidity_2m",
                "precipitation",
                "weather_code",
                "wind_speed_10m"
            ].join(","),
            daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min",
                "precipitation_probability_max",
                "wind_speed_10m_max"
            ].join(","),
            forecast_days: 7,
            timezone: "auto"
        }
    });

    return {
        location: location,
        current: weatherData.current,
        daily: weatherData.daily
    };
}

// Convert weather codes into readable descriptions.
function getWeatherDescription(code) {
    if (code === 0) return "Clear sky";
    if ([1, 2, 3].includes(code)) return "Partly cloudy";
    if ([45, 48].includes(code)) return "Foggy";
    if ([51, 53, 55].includes(code)) return "Drizzle";
    if ([56, 57].includes(code)) return "Freezing drizzle";
    if ([61, 63, 65].includes(code)) return "Rain";
    if ([66, 67].includes(code)) return "Freezing rain";
    if ([71, 73, 75, 77].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain showers";
    if ([85, 86].includes(code)) return "Snow showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Unknown conditions";
}

// Select an appropriate weather symbol.
function getWeatherSymbol(code) {
    if (code === 0) return "☀️";
    if ([1, 2, 3].includes(code)) return "⛅";
    if ([45, 48].includes(code)) return "🌫️";

    if ([51, 53, 55, 56, 57, 61, 63, 65,
        66, 67, 80, 81, 82].includes(code)) {
        return "🌧️";
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return "❄️";
    }

    if ([95, 96, 99].includes(code)) return "⛈️";

    return "🌤️";
}
