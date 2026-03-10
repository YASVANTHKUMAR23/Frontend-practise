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

