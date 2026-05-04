// MENU
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// SMOOTH SCROLL (FULLY FIXED)
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");

        // ignore empty links
        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        // stop if section doesn't exist
        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // close mobile menu safely
        if (navLinks) navLinks.classList.remove("active");
    });
});

// CARD ANIMATION
const cards = document.querySelectorAll(".card");

function showCards() {
    const trigger = window.innerHeight * 0.85;

    cards.forEach(card => {
        const rect = card.getBoundingClientRect();

        if (rect.top < trigger) {
            card.classList.add("show");
        }
    });
}

// run on scroll
window.addEventListener("scroll", showCards);

// run on load
window.addEventListener("load", showCards);

// ✅ ALSO trigger immediately (fix delay)
showCards();
