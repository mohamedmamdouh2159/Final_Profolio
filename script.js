// ── THEME TOGGLE ──
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const html = document.documentElement;

const saved = localStorage.getItem("theme") || "dark";
html.setAttribute("data-theme", saved);
themeIcon.textContent = saved === "dark" ? "🌙" : "☀️";

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  themeIcon.textContent = next === "dark" ? "🌙" : "☀️";
  localStorage.setItem("theme", next);
});

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// ── ACTIVE NAV ON SCROLL ──
const sections = document.querySelectorAll("section[id], div[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 250) current = sec.getAttribute("id");
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

// ── MOBILE HAMBURGER ──
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  const isOpen = navMenu.classList.contains("open");
  spans[0].style.transform = isOpen ? "rotate(45deg) translate(4px,4px)" : "";
  spans[1].style.opacity = isOpen ? "0" : "1";
  spans[2].style.transform = isOpen ? "rotate(-45deg) translate(4px,-4px)" : "";
});

navMenu.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navMenu.classList.remove("open");
    hamburger.querySelectorAll("span").forEach((s) => {
      s.style.transform = "";
      s.style.opacity = "1";
    });
  });
});

// ── TYPED HERO TAG ──
const tagEl = document.getElementById("typed-tag");
if (tagEl) {
  const text = "Available for internship";
  let i = 0;
  tagEl.textContent = "";
  const type = () => {
    if (i < text.length) {
      tagEl.textContent += text[i++];
      setTimeout(type, 60);
    }
  };
  setTimeout(type, 500);
}
