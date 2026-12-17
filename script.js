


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