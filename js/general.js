"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Stop submission

        // collect values
        const name = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const date = document.getElementById("date").value;
        const guests = document.getElementById("guests").value;

        // validation
        if (!name || !email || !date || !guests) {
            alert("Please fill out all required fields.");
            return;
        }


        // reset 
        form.reset();
    });
});
