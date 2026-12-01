
"use strict";

// Save the current outfit as a favourite.
function addFavouriteOutfit() {
    if (!latestWeatherData) {
        alert("Search for a city before saving an outfit.");
        return;
    }

    const recommendation = getClothingRecommendation(
        latestWeatherData.current,
        latestWeatherData.daily
    );

    const favourites = getFavourites();

    const favourite = {
        id: Date.now().toString(),
        city: latestWeatherData.location.name,
        country: latestWeatherData.location.country,
        temperature: Math.round(
            latestWeatherData.current.apparent_temperature
        ),
        clothes: recommendation.clothes,
        explanation: recommendation.explanation,
        date: new Date().toLocaleDateString()
    };

    favourites.push(favourite);

    saveFavourites(favourites);
    displayFavourites();

    $("#favouriteMessage")
        .removeClass("text-danger")
        .addClass("text-success")
        .text("Outfit saved to your favourites!");
}

// Display saved favourite outfits.
function displayFavourites() {
    const favourites = getFavourites();

    const container = $("#favouritesList");
    container.empty();

    if (favourites.length === 0) {
        container.append(
            $("<p>")
                .addClass("text-muted")
                .text("You have not saved any favourite outfits yet.")
        );

        return;
    }

    favourites.forEach(function(item) {
        const column = $("<div>").addClass("col-md-6 col-lg-4");

        const card = $("<div>").addClass("favourite-card");

        const heading = $("<h5>").text(item.city + ", " + item.country);

        const temperature = $("<p>").text(
            "Feels like " + item.temperature + "°C"
        );

        const date = $("<small>")
            .addClass("text-muted d-block mb-2")
            .text("Saved: " + item.date);

        const explanation = $("<p>").text(item.explanation);

        const list = $("<ul>");

        item.clothes.forEach(function(clothing) {
            list.append($("<li>").text(clothing));
        });

        const removeButton = $("<button>")
            .addClass("btn btn-sm btn-outline-danger mt-2")
            .text("Remove favourite")
            .on("click", function() {
                removeFavourite(item.id);
            });

        card.append(
            heading,
            temperature,
            date,
            explanation,
            list,
            removeButton
        );

        column.append(card);
        container.append(column);
    });
}

// Remove an outfit from favourites.
function removeFavourite(id) {
    const updatedFavourites = getFavourites().filter(function(item) {
        return item.id !== id;
    });

    saveFavourites(updatedFavourites);
    displayFavourites();
}

// Set up the favourite button.
$(document).ready(function() {
    $("#favouritesList").empty();
    displayFavourites();
});
