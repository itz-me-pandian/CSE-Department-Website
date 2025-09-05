// nav + theme + year + course details
document.addEventListener('DOMContentLoaded', () => 
{
  // Nav toggle
  const navBtn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav-courses');
  navBtn?.addEventListener('click', () => nav.classList.toggle('show'));

  // Theme toggle
  const themeBtn = document.getElementById('courses-theme');
  const saved = localStorage.getItem('ssn_theme') || 'light';
  if(saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  themeBtn?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('ssn_theme', isDark ? 'light' : 'dark');
  });

  // Footer year
  document.getElementById('year-courses').textContent = new Date().getFullYear();

  // Course details toggle
  document.querySelectorAll('.details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const details = document.getElementById(targetId);
      if(details.style.display === 'block') {
        details.style.display = 'none';
        btn.textContent = 'View Details';
      } else {
        details.style.display = 'block';
        btn.textContent = 'Hide Details';
      }
    });
  });
});
