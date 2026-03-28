const revealNodes = [...document.querySelectorAll(".reveal")];
revealNodes.forEach((node, index) => {
  node.style.transitionDelay = `${Math.min(index * 70, 320)}ms`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealNodes.forEach((node) => observer.observe(node));
document.getElementById("year").textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".links a")];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.style.color = isActive ? "var(--text)" : "var(--muted)";
        link.style.fontWeight = isActive ? "600" : "500";
      });
    });
  },
  { threshold: 0.35, rootMargin: "-25% 0px -40% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));
