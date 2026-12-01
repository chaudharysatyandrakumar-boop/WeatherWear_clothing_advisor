
"use strict";

// Display all clothing items that match the search and category.
function displayWardrobe() {
    const items = getWardrobe();
    const search = ($("#wardrobeSearch").val() || "").toLowerCase();
    const selectedCategory = $("#categoryFilter").val() || "All";

    const filteredItems = items.filter(function(item) {
        const matchesSearch = item.name.toLowerCase().includes(search);
        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const container = $("#wardrobeList");
    container.empty();

    if (filteredItems.length === 0) {
        container.append(
            $("<p>").addClass("text-muted")
                .text("No clothing items found. Add an item to your wardrobe.")
        );
        return;
    }

    filteredItems.forEach(function(item) {
        const column = $("<div>").addClass("col-md-6 col-lg-4");
        const card = $("<div>").addClass("wardrobe-card");

        // Show an image only if the user provided a valid image URL.
        if (item.image && /^https?:\/\//i.test(item.image)) {
            const image = $("<img>")
                .attr("src", item.image)
                .attr("alt", item.name)
                .addClass("wardrobe-image");

            image.on("error", function() {
                $(this).replaceWith(
                    $("<div>").addClass("image-placeholder").text("No image available")
                );
            });

            card.append(image);
        } else {
            card.append(
                $("<div>").addClass("image-placeholder").text("No image available")
            );
        }

        const name = $("<h5>").text(item.name);
        const category = $("<p>").text("Category: " + item.category);
        const colour = $("<p>").text("Colour: " + (item.colour || "Not specified"));
        const season = $("<p>").text("Season: " + (item.season || "All seasons"));
        const temperature = $("<p>").text(
            "Suitable temperature: " +
            item.minTemp + "°C to " + item.maxTemp + "°C"
        );

        const editButton = $("<button>")
            .addClass("btn btn-sm btn-outline-dark me-2")
            .text("Edit")
            .on("click", function() {
                editWardrobeItem(item.id);
            });

        const deleteButton = $("<button>")
            .addClass("btn btn-sm btn-outline-danger")
            .text("Delete")
            .on("click", function() {
                deleteWardrobeItem(item.id);
            });

        card.append(
            name, category, colour, season, temperature,
            editButton, deleteButton
        );

        column.append(card);
        container.append(column);
    });
}

// Add a new clothing item or update an existing one.
function handleWardrobeSubmit(event) {
    event.preventDefault();

    const id = $("#itemId").val();
    const name = $("#itemName").val().trim();
    const category = $("#itemCategory").val();
    const colour = $("#itemColour").val().trim();
    const season = $("#itemSeason").val();
    const minTemp = Number($("#itemMinTemp").val());
    const maxTemp = Number($("#itemMaxTemp").val());
    const image = $("#itemImage").val().trim();

    if (!name || !category) {
        alert("Please enter an item name and category.");
        return;
    }

    if (!Number.isFinite(minTemp) || !Number.isFinite(maxTemp) || minTemp > maxTemp) {
        alert("Please enter a valid temperature range.");
        return;
    }

    if (image && !/^https?:\/\//i.test(image)) {
        alert("Please enter an image URL beginning with http:// or https://.");
        return;
    }

    const items = getWardrobe();

    const clothingItem = {
        id: id || Date.now().toString(),
        name: name,
        category: category,
        colour: colour,
        season: season,
        minTemp: minTemp,
        maxTemp: maxTemp,
        image: image
    };

    if (id) {
        const index = items.findIndex(function(item) {
            return item.id === id;
        });

        if (index !== -1) {
            items[index] = clothingItem;
        }
    } else {
        items.push(clothingItem);
    }

    saveWardrobe(items);
    resetWardrobeForm();
    displayWardrobe();
}

// Load an existing item into the form.
function editWardrobeItem(id) {
    const item = getWardrobe().find(function(item) {
        return item.id === id;
    });

    if (!item) return;

    $("#itemId").val(item.id);
    $("#itemName").val(item.name);
    $("#itemCategory").val(item.category);
    $("#itemColour").val(item.colour || "");
    $("#itemSeason").val(item.season || "All seasons");
    $("#itemMinTemp").val(item.minTemp ?? -20);
    $("#itemMaxTemp").val(item.maxTemp ?? 30);
    $("#itemImage").val(item.image || "");

    $("#saveItemButton").text("Update item");
    $("#cancelEditButton").prop("hidden", false);

    $("#wardrobeForm")[0].scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Delete an item after confirmation.
function deleteWardrobeItem(id) {
    if (!confirm("Are you sure you want to delete this item?")) {
        return;
    }

    const items = getWardrobe().filter(function(item) {
        return item.id !== id;
    });

    saveWardrobe(items);
    displayWardrobe();
}

// Clear the form.
function resetWardrobeForm() {
    $("#wardrobeForm")[0].reset();
    $("#itemId").val("");
    $("#itemMinTemp").val(-20);
    $("#itemMaxTemp").val(30);
    $("#itemSeason").val("All seasons");
    $("#saveItemButton").text("Add item");
    $("#cancelEditButton").prop("hidden", true);
}

// Set up wardrobe event listeners.
$(document).ready(function() {
    $("#wardrobeForm").on("submit", handleWardrobeSubmit);
    $("#wardrobeSearch").on("input", displayWardrobe);
    $("#categoryFilter").on("change", displayWardrobe);
    $("#cancelEditButton").on("click", resetWardrobeForm);

    displayWardrobe();
});
