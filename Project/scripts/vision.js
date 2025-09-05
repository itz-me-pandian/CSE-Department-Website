// vision.js - navigation + theme + year
document.addEventListener('DOMContentLoaded', () => {
  const navBtn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav-vision');
  navBtn?.addEventListener('click', () => nav.classList.toggle('show'));

  const themeBtn = document.getElementById('vision-theme');
  const saved = localStorage.getItem('ssn_theme') || 'light';
  if(saved === 'dark') document.documentElement.setAttribute('data-theme','dark');
  themeBtn?.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('ssn_theme', isDark ? 'light' : 'dark');
  });

  document.getElementById('year-vision').textContent = new Date().getFullYear();
});
