
"use strict";

// Generate a basic outfit according to the weather.
function getClothingRecommendation(current, daily, dayIndex = 0) {
    const temperature = current.apparent_temperature;
    const wind = current.wind_speed_10m;

    const rainChance =
        daily.precipitation_probability_max[dayIndex] ?? 0;

    const weatherCode = daily.weather_code[dayIndex];

    let suggestedCategories = [];

    if (temperature > 25) {
        suggestedCategories = ["Tops", "Bottoms", "Shoes"];
    } else if (temperature >= 18) {
        suggestedCategories = ["Tops", "Bottoms", "Shoes"];
    } else if (temperature >= 10) {
        suggestedCategories = ["Tops", "Bottoms", "Jackets", "Shoes"];
    } else {
        suggestedCategories = ["Tops", "Bottoms", "Jackets", "Shoes", "Accessories"];
    }

    const clothes = [];

    // Check whether a wardrobe item suits the current temperature.
    const wardrobe = getWardrobe();

    suggestedCategories.forEach(function(category) {
        const suitableItems = wardrobe.filter(function(item) {
            const matchesCategory = item.category === category;

            const matchesTemperature =
                temperature >= Number(item.minTemp ?? -20) &&
                temperature <= Number(item.maxTemp ?? 30);

            return matchesCategory && matchesTemperature;
        });

        if (suitableItems.length > 0) {
            clothes.push(suitableItems[0].name);
        }
    });

    // If the user has not added enough items, provide general suggestions.
    if (clothes.length === 0) {
        if (temperature > 25) {
            clothes.push("T-shirt", "Shorts", "Light shoes");
        } else if (temperature >= 18) {
            clothes.push("Shirt", "Jeans", "Sneakers");
        } else if (temperature >= 10) {
            clothes.push("Sweater", "Jeans", "Light jacket");
        } else if (temperature >= 0) {
            clothes.push("Warm sweater", "Winter jacket", "Boots");
        } else {
            clothes.push("Heavy winter coat", "Scarf", "Gloves", "Warm boots");
        }
    }

    if (rainChance >= 50) {
        clothes.push("Waterproof jacket or umbrella");
    }

    if (wind > 30) {
        clothes.push("Wind-resistant outerwear");
    }

    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
        clothes.push("Waterproof winter boots");
    }

    const uniqueClothes = [...new Set(clothes)];

    let explanation = "Your outfit is selected using the weather conditions.";

    if (temperature > 25) {
        explanation = "It is warm, so choose light and breathable clothing.";
    } else if (temperature >= 18) {
        explanation = "The temperature is comfortable for everyday clothing.";
    } else if (temperature >= 10) {
        explanation = "A few warm layers will help keep you comfortable.";
    } else {
        explanation = "It is cold, so warm layers are recommended.";
    }

    if (rainChance >= 50) {
        explanation += " Rain is likely, so remember rain protection.";
    }

    if (wind > 30) {
        explanation += " Strong wind makes an extra outer layer useful.";
    }

    return {
        clothes: uniqueClothes,
        explanation: explanation,
        temperature: temperature,
        rainChance: rainChance
    };
}
