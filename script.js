// ---------- Mobile navigation ----------
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");

function setMenu(open) {
  navList.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => {
  setMenu(!navList.classList.contains("open"));
});

// Close the menu after choosing a link, or when pressing Escape
navList.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => setMenu(false))
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// ---------- Smooth scrolling (CSS handles most; this covers older browsers) ----------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", anchor.getAttribute("href"));
  });
});

// ---------- Theme toggle (remembers choice) ----------
const themeBtn = document.getElementById("themeToggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (!themeBtn) return;
  themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved || (prefersDark ? "dark" : "light"));

if (themeBtn) themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
});

// ---------- Project filter ----------
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll("#projects .card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.hidden = !(filter === "all" || categories.includes(filter));
      card.classList.remove("pop");
      if (!card.hidden) {
        void card.offsetWidth; // restart the animation
        card.classList.add("pop");
      }
    });
  });
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Scroll reveal ----------
const revealTargets = document.querySelectorAll(
  "main h2, .filters, .skills-grid article, .card, .note, #contact p, .contact-list"
);
revealTargets.forEach((el) => {
  el.classList.add("reveal");
  const index = Array.from(el.parentElement.children).indexOf(el);
  el.style.setProperty("--d", (index % 4) * 90 + "ms");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("in"));
}

// ---------- Scroll progress bar ----------
const progress = document.createElement("div");
progress.className = "progress";
progress.setAttribute("aria-hidden", "true");
document.body.prepend(progress);

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();