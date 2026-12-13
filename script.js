
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

/* DIVINE DEVS - RESPONSIVE NAVIGATION */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const header = document.querySelector(".header");

  if (!menuToggle || !navLinks) return;

  const menuIcon = menuToggle.querySelector("i");

  // Open and close the mobile menu
  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("show", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    if (menuIcon) {
      menuIcon.classList.toggle("fa-bars", !isOpen);
      menuIcon.classList.toggle("fa-xmark", isOpen);
    }
  }

  // Mobile menu toggle button
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.contains("show");
    setMenuOpen(!isOpen);
  });

  // Close menu after clicking a navigation link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);

      navLinks.querySelectorAll("a").forEach((item) => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  // Close menu when clicking outside the navbar
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".navbar")) {
      setMenuOpen(false);
    }
  });

  // Close menu using Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Close mobile menu when switching to desktop screen
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      setMenuOpen(false);
    }
  });

  // Sticky navbar scroll effect
  function updateHeaderOnScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  }

  updateHeaderOnScroll();

  window.addEventListener("scroll", updateHeaderOnScroll, {
    passive: true
  });
});

// Close menu when clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");

    const icon = menuToggle.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

// Highlight active navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links a").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// Navbar scroll detection

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


document.querySelectorAll('.mobile-nav-item').forEach(item => {
    item.addEventListener('click', function () {

        document.querySelectorAll('.mobile-nav-item')
            .forEach(nav => nav.classList.remove('active'));

        this.classList.add('active');
    });
});

