// Navigation + Theme Toggle + Year
document.addEventListener('DOMContentLoaded', () => 
{
  // Toggle nav menu on mobile
  document.querySelector('.nav-toggle')?.addEventListener('click', () => 
  {
    document.getElementById('nav-clubs')?.classList.toggle('show');
  });

  // Theme toggle button
  const btn = document.getElementById('clubs-theme');
  const saved = localStorage.getItem('ssn_theme') || 'light';

  if (saved === 'dark') 
  {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  btn?.addEventListener('click', () => 
  {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('ssn_theme', isDark ? 'light' : 'dark');
  });

  // Current year in footer
  document.getElementById('year-clubs').textContent = new Date().getFullYear();
});

const btn = document.getElementById('about-theme-btn');
function setTheme(t){
    if(t === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('ssn_theme', t);
    btn.textContent = t === 'dark' ? '☀️' : '🌙';
  }
  const saved = localStorage.getItem('ssn_theme') || 'light';
  setTheme(saved);
  btn?.addEventListener('click', () =>
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
  );