// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-links a");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !isExpanded);
    navMenu.classList.toggle("active");
  });

  // Close menu on link click
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("active");
    });
  });
}

// Dynamic Copyright Year
const yearElem = document.getElementById("year");
if (yearElem) {
  yearElem.textContent = new Date().getFullYear();
}

// Scroll Reveal Animations
const revealNodes = [...document.querySelectorAll(".reveal")];
revealNodes.forEach((node, index) => {
  // Stagger reveal slightly for aesthetics
  node.style.transitionDelay = `${Math.min((index % 4) * 90, 280)}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

revealNodes.forEach((node) => observer.observe(node));

// Active Nav Link Observer
const sections = [...document.querySelectorAll("section[id], header[id]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${activeId}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    });
  },
  { threshold: 0.25, rootMargin: "-15% 0px -45% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));
