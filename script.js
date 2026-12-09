"use strict";

// Mobile navigation
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mainNav = document.getElementById("mainNav");

if (menuToggleBtn && mainNav) {
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Contact form: explain that a verified café email is needed before sending.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (formMessage) {
      formMessage.textContent =
        "The form is not connected yet. Please contact the café directly until its email address is confirmed.";
    }
  });
}
