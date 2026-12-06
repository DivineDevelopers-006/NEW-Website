
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  const icon = menuToggle.querySelector("i");

  if (navLinks.classList.contains("show")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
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

