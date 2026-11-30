const reportForm = document.getElementById("report-form");
const itemList = document.getElementById("item-list");
const searchInput = document.getElementById("search-input");

// Load saved items
let items = JSON.parse(localStorage.getItem("findItItems")) || [];

// Display items and search results
function displayItems(searchText = "") {

    itemList.innerHTML = "";

    const filteredItems = items.filter(function(item) {

        return (
            item.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.location.toLowerCase().includes(searchText.toLowerCase())
        );

    });

    if (filteredItems.length === 0) {

        itemList.textContent = searchText
            ? "No matching items found."
            : "No items reported yet. Be the first to report one!";

        return;
    }

    filteredItems.forEach(function(item) {

        const card = document.createElement("div");
        card.className = "feature-card";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        const location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.append(heading, status, location, description);

        itemList.appendChild(card);

    });

}

// Submit a new item
reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("item-name").value.trim();
    const status = document.getElementById("item-status").value;
    const location = document.getElementById("item-location").value.trim();
    const description = document.getElementById("item-description").value.trim();

    const newItem = {
        name: name,
        status: status,
        location: location,
        description: description
    };

    items.push(newItem);

    // Save items in browser storage
    localStorage.setItem("findItItems", JSON.stringify(items));

    // Refresh item list
    displayItems(searchInput.value.trim());

    alert("Your item has been reported successfully!");

    reportForm.reset();

});

// Search by item name or location
searchInput.addEventListener("input", function() {

    displayItems(this.value.trim());

});

// Display saved items when website opens
displayItems();