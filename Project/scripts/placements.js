// placements.js - placements page interactivity

document.addEventListener('DOMContentLoaded', () => 
{
  // ========== SAMPLE PLACEMENT STATS ==========
  const stats = 
  {
    avgSalary: "10.6 LPA",
    medianSalary: "8.2 LPA",
    highestSalary: "115.0 LPA",
    placed: "95%"
  };

  document.getElementById('avg-sal').textContent = stats.avgSalary;
  document.getElementById('med-sal').textContent = stats.medianSalary;
  document.getElementById('high-sal').textContent = stats.highestSalary;
  document.getElementById('placed').textContent = stats.placed;

  // ========== NAV TOGGLE ==========
  document.querySelector('.nav-toggle')?.addEventListener('click', () => 
  {
    document.getElementById('nav-pla')?.classList.toggle('show');
  });

  // ========== THEME HANDLER ==========
  const btn = document.getElementById('placements-theme');
  const saved = localStorage.getItem('ssn_theme') || 'light';
  if(saved === 'dark') 
  {
    document.documentElement.setAttribute('data-theme','dark');
  }

  btn?.addEventListener('click', () => 
  {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('ssn_theme', isDark ? 'light' : 'dark');
  });

  // ========== YEAR ==========
  document.getElementById('year-placements').textContent = new Date().getFullYear();

  // ========== ALUMNI CONNECT FORM ==========
  const form = document.getElementById('connect-form');
  const status = document.getElementById('form-status');

  form?.addEventListener('submit', (e) => 
  {
    e.preventDefault();

    // simulate send
    status.textContent = "✅ Your message has been sent to alumni!";
    status.style.color = "green";

    // clear form
    form.reset();
  });
});