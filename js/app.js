
"use strict";

// Store the latest weather information for other application features.
let latestWeatherData = null;

// Display a loading message.
function showLoading() {
    $("#weatherMessage")
        .removeClass("text-danger text-success")
        .text("Loading weather data...");
}

// Display an error message.
function showError(message) {
    $("#weatherMessage")
        .removeClass("text-success")
        .addClass("text-danger")
        .text(message);
}

// Display current weather information.
function displayCurrentWeather(data) {
    const current = data.current;
    const location = data.location;

    const card = $("<div>");

    const heading = $("<h3>")
        .text(location.name + ", " + location.country);

    const locationDetails = $("<p>")
        .addClass("weather-location")
        .text("Current weather conditions");

    const symbol = $("<div>")
        .addClass("weather-symbol")
        .text(getWeatherSymbol(current.weather_code));

    const temperature = $("<h1>")
        .addClass("weather-temperature")
        .text(Math.round(current.temperature_2m) + "°C");

    const condition = $("<p>")
        .text(getWeatherDescription(current.weather_code));

    const details = $("<div>").addClass("weather-details");

    const feelsLike = $("<div>")
        .addClass("weather-detail")
        .text("Feels like: " +
            Math.round(current.apparent_temperature) + "°C");

    const humidity = $("<div>")
        .addClass("weather-detail")
        .text("Humidity: " + current.relative_humidity_2m + "%");

    const wind = $("<div>")
        .addClass("weather-detail")
        .text("Wind: " + current.wind_speed_10m + " km/h");

    const precipitation = $("<div>")
        .addClass("weather-detail")
        .text("Precipitation: " + current.precipitation + " mm");

    details.append(feelsLike, humidity, wind, precipitation);

    card.append(
        heading,
        locationDetails,
        symbol,
        temperature,
        condition,
        details
    );

    $("#currentWeather").empty().append(card);
}

// Display the seven-day weather forecast.
function displayWeeklyForecast(daily) {
    const container = $("#weeklyForecast");
    container.empty();

    daily.time.forEach(function(date, index) {
        const card = $("<div>").addClass("forecast-card");

        const day = $("<h6>").text(
            new Date(date + "T12:00:00").toLocaleDateString(
                "en",
                { weekday: "short", day: "numeric" }
            )
        );

        const icon = $("<div>")
            .addClass("forecast-icon")
            .text(getWeatherSymbol(daily.weather_code[index]));

        const description = $("<p>").text(
            getWeatherDescription(daily.weather_code[index])
        );

        const temperature = $("<p>")
            .addClass("forecast-temperature")
            .text(
                Math.round(daily.temperature_2m_max[index]) +
                "° / " +
                Math.round(daily.temperature_2m_min[index]) +
                "°"
            );

        const rain = $("<p>")
            .addClass("forecast-rain")
            .text(
                "Rain: " +
                (daily.precipitation_probability_max[index] ?? "N/A") +
                "%"
            );

        card.append(day, icon, description, temperature, rain);
        container.append(card);
    });
}

// Display the automatic clothing recommendation.
function displayRecommendation(current, daily) {
    const recommendation = getClothingRecommendation(current, daily);

    const container = $("#outfitRecommendation");
    container.empty();

    const explanation = $("<p>")
        .addClass("recommendation-explanation")
        .text(recommendation.explanation);

    const heading = $("<h5>")
        .text("Recommended clothing:");

    const list = $("<ul>").addClass("recommendation-list");

    recommendation.clothes.forEach(function(item) {
        list.append($("<li>").text(item));
    });

    const saveButton = $("<button>")
        .attr("type", "button")
        .addClass("btn btn-dark mt-3")
        .text("♡ Save this outfit")
        .on("click", addFavouriteOutfit);

    const favouriteMessage = $("<p>")
        .attr("id", "favouriteMessage")
        .addClass("mt-2")
        .attr("role", "status");

    container.append(
        explanation,
        heading,
        list,
        saveButton,
        favouriteMessage
    );
}

// Search for a city and update the application.
async function searchWeather() {
    const city = $("#cityInput").val().trim();

    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    $("#searchButton").prop("disabled", true);
    showLoading();

    try {
        const data = await fetchWeatherForCity(city);

        // Keep the latest weather data available to other functions.
        latestWeatherData = data;

        displayCurrentWeather(data);
        displayWeeklyForecast(data.daily);
        displayRecommendation(data.current, data.daily);

        $("#weatherMessage")
            .removeClass("text-danger")
            .addClass("text-success")
            .text("Weather updated successfully!");

    } catch (error) {
        showError(
            error.message || "Unable to retrieve weather information."
        );
    } finally {
        $("#searchButton").prop("disabled", false);
    }
}

// Set up the main application event listeners.
$(document).ready(function() {
    $("#searchButton").on("click", searchWeather);

    // Allow users to search by pressing Enter.
    $("#cityInput").on("keydown", function(event) {
        if (event.key === "Enter") {
            searchWeather();
        }
    });

    // Display saved wardrobe items and favourites.
    displayWardrobe();
    displayFavourites();
});
