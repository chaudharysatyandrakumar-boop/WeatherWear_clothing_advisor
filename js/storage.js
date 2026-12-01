
"use strict";

// Retrieve wardrobe items from localStorage.
function getWardrobe() {
    return JSON.parse(
        localStorage.getItem("weatherwear_wardrobe") || "[]"
    );
}

// Save wardrobe items to localStorage.
function saveWardrobe(items) {
    localStorage.setItem(
        "weatherwear_wardrobe",
        JSON.stringify(items)
    );
}

// Retrieve favourite outfits.
function getFavourites() {
    return JSON.parse(
        localStorage.getItem("weatherwear_favourites") || "[]"
    );
}

// Save favourite outfits.
function saveFavourites(items) {
    localStorage.setItem(
        "weatherwear_favourites",
        JSON.stringify(items)
    );
}
