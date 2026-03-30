"use strict";

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const yearSpan = document.getElementById("year");

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  }
}

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  applyTheme(saved === "light" ? "light" : "dark");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (navLinks) {
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function filterProjects(category) {
  projectCards.forEach((card) => {
    const match = category === "all" || card.dataset.category === category;
    card.classList.toggle("hidden", !match);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filterProjects(btn.dataset.filter || "all");
  });
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFormStatus(message, isError = false) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.classList.toggle("error", isError);
}

function validateContactForm(data) {
  if (!data.name || data.name.length < 2) return "Please enter your name.";
  if (!isValidEmail(data.email)) return "Please enter a valid email address.";
  if (!data.subject || data.subject.length < 3) return "Please add a short subject.";
  if (!data.message || data.message.length < 10) return "Message must be at least 10 characters.";
  return "";
}

function saveMessageDraft(entry) {
  const existing = JSON.parse(localStorage.getItem("portfolio-messages") || "[]");
  existing.push({ ...entry, submittedAt: new Date().toISOString() });
  localStorage.setItem("portfolio-messages", JSON.stringify(existing));
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = {
      name: contactForm.name.value.trim(),
      email: contactForm.email.value.trim(),
      subject: contactForm.subject.value.trim(),
      message: contactForm.message.value.trim(),
    };
    const error = validateContactForm(formData);
    if (error) {
      setFormStatus(error, true);
      return;
    }
    saveMessageDraft(formData);
    contactForm.reset();
    setFormStatus("Thanks! Your message has been recorded.");
  });
}

function updateScrollTopButton() {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle("visible", window.scrollY > 320);
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

function updateActiveNavLink() {
  let currentId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) currentId = sec.id;
  });
  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
  });
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(() => {
      updateScrollTopButton();
      updateActiveNavLink();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks && navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.altKey && event.key.toLowerCase() === "t" && themeToggle) {
    themeToggle.click();
  }
});

function getVisibleProjectCount() {
  return Array.from(projectCards).filter((c) => !c.classList.contains("hidden")).length;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.body.dataset.visibleProjects = String(getVisibleProjectCount());
  });
});

function initRevealObserver() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.dataset.visible = "true";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".project-card, .skill-card").forEach((el) => observer.observe(el));
}

if (contactForm) {
  contactForm.addEventListener("input", () => {
    if (formStatus && formStatus.classList.contains("error")) {
      setFormStatus("");
    }
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    sessionStorage.setItem("portfolio-filter", btn.dataset.filter || "all");
  });
});

function initSavedFilter() {
  const savedFilter = sessionStorage.getItem("portfolio-filter");
  if (!savedFilter) return;
  const targetBtn = Array.from(filterButtons).find((b) => b.dataset.filter === savedFilter);
  if (targetBtn) targetBtn.click();
}

const skipLink = document.querySelector(".skip-link");
if (skipLink) {
  skipLink.addEventListener("click", () => {
    const main = document.getElementById("main-content");
    if (main) { main.setAttribute("tabindex", "-1"); main.focus(); }
  });
}

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    if (!localStorage.getItem("portfolio-theme")) {
      applyTheme(e.matches ? "light" : "dark");
    }
  });
}

window.PORTFOLIO_META = {
  version: "1.0.0",
  stack: ["HTML5", "CSS3", "JavaScript"],
};

initTheme();
initSavedFilter();
updateScrollTopButton();
updateActiveNavLink();
initRevealObserver();
document.body.dataset.appReady = "true";
