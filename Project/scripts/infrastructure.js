document.addEventListener("DOMContentLoaded", () => {
  // --- Mobile Navigation Toggle ---
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  navToggle?.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  // --- Theme Toggle ---
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("ssn_theme") || "light";

  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeBtn.textContent = "☀️";
  }

  themeBtn?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    localStorage.setItem("ssn_theme", isDark ? "light" : "dark");
    themeBtn.textContent = isDark ? "🌙" : "☀️";
  });

  // --- Footer Year ---
  document.getElementById("year").textContent = new Date().getFullYear();
});

  // --- Scroll Animation for Facilities ---
  const facilityCards = document.querySelectorAll(".facility-card");

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    facilityCards.forEach(card => {
      const boxTop = card.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        card.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // run on load
