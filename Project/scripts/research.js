// Handles nav toggle, theme switch, footer year, and fetching data

document.addEventListener("DOMContentLoaded", () => 
{
  // ----- NAV MENU -----
  document.querySelector(".nav-toggle")?.addEventListener("click", () => 
  {
    document.getElementById("nav-res")?.classList.toggle("show");
  });

  // ----- THEME TOGGLE -----
  const btn = document.getElementById("research-theme");
  const saved = localStorage.getItem("ssn_theme") || "light";

  if (saved === "dark") 
  {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  btn?.addEventListener("click", () => 
  {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    localStorage.setItem("ssn_theme", isDark ? "light" : "dark");
  });

  // ----- FOOTER YEAR -----
  document.getElementById("year-research").textContent = new Date().getFullYear();

  // ----- DYNAMIC RESEARCH DETAILS -----
  const domains = [
    "Artificial Intelligence & Machine Learning",
    "Computer Vision",
    "Networks & Security",
    "Data Science & Databases"
  ];

  const publications = [
    "Project A — Funded by XYZ — 2024",
    "Paper B — International Conference — 2024",
    "Research C — Journal Publication — 2023"
  ];

  // Render Domains
  const domainsSection = document.getElementById("domains-section");
  const ul = document.createElement("ul");

  domains.forEach(domain => 
  {
    const li = document.createElement("li");
    li.textContent = domain;
    ul.appendChild(li);
  });

  domainsSection.appendChild(ul);

  // Render Publications
  const pubsList = document.getElementById("pubs-list");

  publications.forEach(pub => 
  {
    const li = document.createElement("li");
    li.textContent = pub;
    pubsList.appendChild(li);
  });
});