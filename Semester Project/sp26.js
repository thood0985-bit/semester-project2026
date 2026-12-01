const form = document.querySelector("#emailForm");
if (form) {
    const email = document.querySelector("#email");
    const message = document.querySelector("#message");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (email.value.trim() === "") {
            message.textContent = "Please enter your email address.";
            message.style.color = "red";
        } else {
            message.textContent = "Thank you! Check your email.";
            message.style.color = "green";
            form.reset();
        }
    });
}

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
    const contactFeedback = document.querySelector("#contactFeedback");

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        contactFeedback.textContent = "Thank you for contacting CampusConnectr! Your message has been prepared.";
        contactFeedback.style.color = "green";
        contactForm.reset();
    });
}

const listingContainer = document.querySelector("#listingContainer");
const apiStatus = document.querySelector("#apiStatus");
const listingSearch = document.querySelector("#listingSearch");
let marketplaceListings = [];

async function loadListings() {
    if (!listingContainer || !apiStatus) return;

    apiStatus.textContent = "Loading sample listings...";
    try {
        const response = await fetch("https://dummyjson.com/products?limit=6");
        if (!response.ok) {
            throw new Error("The marketplace data could not be loaded.");
        }

        const data = await response.json();
        marketplaceListings = data.products;
        displayListings(marketplaceListings);
        apiStatus.textContent = "Sample listings loaded from the product API.";
    } catch (error) {
        apiStatus.textContent = "The sample API is unavailable right now. Please try again later.";
        console.error("API error:", error);
    }
}

function displayListings(listings) {
    if (!listingContainer) return;

    listingContainer.innerHTML = "";
    if (listings.length === 0) {
        listingContainer.textContent = "No listings match your search.";
        return;
    }

    listings.forEach(function(item) {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const category = document.createElement("p");
        category.textContent = "Category: " + item.category;

        const description = document.createElement("p");
        description.textContent = item.description;

        const price = document.createElement("p");
        price.textContent = "Price: $" + Number(item.price).toFixed(2);

        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(description);
        card.appendChild(price);
        listingContainer.appendChild(card);
    });
}

if (listingSearch) {
    listingSearch.addEventListener("input", function() {
        const searchText = listingSearch.value.toLowerCase().trim();
        const filteredListings = marketplaceListings.filter(function(item) {
            return item.title.toLowerCase().includes(searchText) ||
                   item.category.toLowerCase().includes(searchText) ||
                   item.description.toLowerCase().includes(searchText);
        });
        displayListings(filteredListings);
    });
}

// SELLER FORM (Sell page)
const sellerForm = document.querySelector("#sellerForm");
if (sellerForm) {
    const sellerMessage = document.querySelector("#sellerMessage");

    sellerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const sellerName = document.querySelector("#sellerName").value.trim();
        const itemName = document.querySelector("#itemName").value.trim();
        const itemCategory = document.querySelector("#itemCategory").value;
        const priceInput = document.querySelector("#itemPrice").value;
        const itemPrice = Number(priceInput);

        if (sellerName === "" || itemName === "" || itemCategory === "" ||
            priceInput === "" || !Number.isFinite(itemPrice) || itemPrice < 0) {
            sellerMessage.textContent = "Please complete every field with valid information.";
            sellerMessage.style.color = "red";
        } else {
            // Save this demo listing for this browser tab so it can appear on Buy page.
            const newListing = {
                title: itemName,
                category: itemCategory,
                description: "Listed by " + sellerName,
                price: itemPrice
            };

            const savedListings = JSON.parse(sessionStorage.getItem("campusconnectrListings") || "[]");
            savedListings.unshift(newListing);
            sessionStorage.setItem("campusconnectrListings", JSON.stringify(savedListings));

            sellerMessage.textContent = "Your sample listing has been posted! Visit the Buy page to see it.";
            sellerMessage.style.color = "green";
            sellerForm.reset();
        }
    });
}

// Load API listings on the Buy page, then include student demo listings.
if (listingContainer) {
    const savedListings = JSON.parse(sessionStorage.getItem("campusconnectrListings") || "[]");
    marketplaceListings = savedListings;
    displayListings(marketplaceListings);
    loadListings().then(function() {
        const currentSaved = JSON.parse(sessionStorage.getItem("campusconnectrListings") || "[]");
        if (currentSaved.length > 0) {
            displayListings(currentSaved.concat(marketplaceListings));
        }
    });
}
