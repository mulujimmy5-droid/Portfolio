/* =====================================
   1. MOBILE NAVIGATION
===================================== */

// Select navigation elements
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close mobile navigation
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Update accessibility state
    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change menu icon
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu when a navigation link is clicked
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   2. AUTOMATIC COPYRIGHT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   3. SCROLL TO TOP BEHAVIOUR
===================================== */

// Smooth scrolling is already enabled in CSS.
// This handles links pointing to sections.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
