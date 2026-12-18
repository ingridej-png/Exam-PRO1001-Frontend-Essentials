


// Booking form submit confirmation
const bookingForm = document.getElementById("bookingform");
const confirmation = document.getElementById("confirmation");

if (bookingForm && confirmation) {
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Checkboxes
const selectedClasses = Array.from(bookingForm.elements).filter(function(input) {
    return input.type === "checkbox" && input.checked;
});

if (selectedClasses.length === 0) {
    confirmation.textContent =
    "Please select at least one class before submitting.";
    return;
}

// Clear after error
confirmation.textContent ="";

// Booking confirmation
    confirmation.textContent =
    "Thank you for booking! You will receive an email with payment information and confirmation of your booking.";

    bookingForm.reset();
});
}



// Class details button index page

const classButton = document.getElementById("classButton");

if (classButton) {
    classButton.addEventListener("click", function() {
        window.location.href = "classes.html";
    });
}

// Book a class button 

const bookButton = document.getElementById("bookButton");

if (bookButton) {
    bookButton.addEventListener("click", function() {
        window.location.href = "booking.html";
    });
}

// From read more to read less on Classes page

const expandableSection = document.querySelectorAll("details");

expandableSection.forEach(function(section) {
    const summary = section.querySelector("summary");

    section.addEventListener("toggle",function() {
          if (section.open) {
        summary.textContent = "Read less";
    } else {
        summary.textContent = "Read more";
    }
    });
});


// API Map

const mapElement = document.getElementById("map");

async function loadMap() {
    if (!mapElement) {
        return;
    }
    
    const address = "Frysjaveien 33A, 0884 Oslo, Norway";

    const apiUrl = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(address)}`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("Could not show the address.");
        }

        const data = await response.json();

        if(data.length === 0) {
            throw new Error("Address not found.");
        }

        const latitude = Number(data[0].lat);
        const longitude = Number (data[0].lon);

        const map = L.map("map").setView(
            [latitude, longitude], 16
        );

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);

        L.marker([latitude, longitude]).addTo(map)
            .bindPopup("Dance Classes By Ingrid J");

    } catch(error) {
        console.error("Map error", error);
        mapElement.textContent =
        "The map could not be loaded. Try again later.";
    }
}

loadMap();