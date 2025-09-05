// home interactivity: nav toggle, theme toggle, set year

document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });

  // Theme toggle (persist in localStorage)
  const themeBtn = document.getElementById('theme-btn');
  function applyTheme(theme){
    if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('ssn_theme', theme);
    themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  // load saved theme or system
  const saved = localStorage.getItem('ssn_theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  applyTheme(saved);
  themeBtn?.addEventListener('click', () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  // set year
  document.getElementById('year-index').textContent = new Date().getFullYear();
});

  // Make highlights cards clickable
  document.querySelectorAll('.highlights .card').forEach(card => {
    card.style.cursor = "pointer"; // show pointer on hover
    card.addEventListener('click', () => {
      const link = card.getAttribute('data-link');
      if(link) window.location.href = link;
    });
  });
