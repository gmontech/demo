// Sticky Navigation Menu
let nav = document.querySelector("nav");
let scrollBtn = document.querySelector(".scroll-button a");

// Show/hide sticky navigation and scroll button based on scroll position
window.onscroll = function () {
  if (nav && scrollBtn) {
    if (document.documentElement.scrollTop > 20) {
      nav.classList.add("sticky");
      scrollBtn.style.display = "block";
    } else {
      nav.classList.remove("sticky");
      scrollBtn.style.display = "none";
    }
  }
};

// Side Navigation Menu
let body = document.querySelector("body");
let navBar = document.querySelector(".navbar");
let menuBtn = document.querySelector(".menu-btn");
let cancelBtn = document.querySelector(".cancel-btn");

// Open side navigation
if (menuBtn) {
  menuBtn.onclick = function () {
    if (navBar) navBar.classList.add("active");
    if (menuBtn) {
      menuBtn.style.opacity = "0";
      menuBtn.style.pointerEvents = "none";
    }
    if (body) body.style.overflow = "hidden";
    if (scrollBtn) scrollBtn.style.pointerEvents = "none";
  };
}

const hideNavMenu = () => {
  if (navBar) navBar.classList.remove("active");
  if (menuBtn) {
    menuBtn.style.opacity = "1";
    menuBtn.style.pointerEvents = "auto";
  }
  if (body) body.style.overflow = "auto";
  if (scrollBtn) scrollBtn.style.pointerEvents = "auto";
};

// Close side navigation
if (cancelBtn) {
  cancelBtn.onclick = hideNavMenu;
}

// Close side navigation when a menu link is clicked
let navLinks = document.querySelectorAll(".menu li a");
if (navLinks.length > 0) {
  navLinks.forEach((link) => {
    link.addEventListener("click", hideNavMenu);
  });
}
