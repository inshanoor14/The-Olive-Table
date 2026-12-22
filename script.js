
/* =================================
   THE OLIVE TABLE - JAVASCRIPT
================================= */

// FEATURE 1: Today's Special Button

const specialButton = document.getElementById("specialButton");

const specialMessage = document.getElementById("specialMessage");

specialButton.addEventListener("click", function() {

    specialMessage.textContent =
        "Today's Special: Creamy Alfredo Pasta! Enjoy a delicious meal at The Olive Table.";

});


// FEATURE 2: Contact Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get customer information
    const customerName = document.getElementById("name").value.trim();

    const customerEmail = document.getElementById("email").value.trim();

    const customerMessage = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    // Check whether fields are empty
    if (customerName === "" || customerEmail === "" || customerMessage === "") {

        formMessage.textContent = "Please fill in all the fields.";

        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(customerEmail)) {

        formMessage.textContent = "Please enter a valid email address.";

        return;
    }

    // Display confirmation message
    formMessage.textContent =
        "Thank you, " + customerName +
        "! Your message has been received.";

    // Clear the form
    contactForm.reset();

});
