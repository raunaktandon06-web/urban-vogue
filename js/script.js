/* =========================
   MOBILE NAVIGATION
========================= */

// Select navigation
const nav = document.querySelector("nav");

// Create mobile menu button
const menuButton = document.createElement("button");

menuButton.innerHTML = "☰";

menuButton.classList.add("menu-button");

// Add button to navbar
nav.appendChild(menuButton);

// Get navigation list
const navList = document.querySelector("nav ul");

// Open / close menu
menuButton.addEventListener("click", () => {
  navList.classList.toggle("mobile-menu");
});

/* =========================
   CLOSE MENU AFTER CLICK
========================= */

const navLinks = document.querySelectorAll("nav ul a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("mobile-menu");
  });
});

/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill in all the fields.");

      return;
    }

    alert(`Thank you ${name}! Your message has been received.`);

    contactForm.reset();
  });
}

/* =========================
   SCROLL REVEAL
========================= */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },

  {
    threshold: 0.15,
  },
);

sections.forEach((section) => {
  observer.observe(section);
});

/* =========================
   NAVBAR BACKGROUND
========================= */

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
