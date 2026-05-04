// MENU
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        if (navLinks) navLinks.classList.remove("active");
    });
});

// SMOOTH SCROLL
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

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

window.addEventListener("scroll", showCards);
window.addEventListener("load", showCards);

showCards();
