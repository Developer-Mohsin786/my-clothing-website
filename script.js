
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Add to Bag buttons

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {
    button.addEventListener("click", function () {
        const product = this.dataset.product;

        alert(product + " added to your bag!");
    });
});

// Newsletter Form

const form = document.getElementById("subscribeForm");
const email = document.getElementById("email");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (email.value.trim() !== "") {
        message.textContent =
            "Thank you! You have subscribed successfully.";

        form.reset();
    }
});
