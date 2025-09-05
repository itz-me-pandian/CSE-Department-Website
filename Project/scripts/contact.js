document.addEventListener('DOMContentLoaded', () => 
{
  // --- NAV ---
  document.querySelector('.nav-toggle')?.addEventListener('click', () => 
  {
    document.getElementById('nav-contact')?.classList.toggle('show');
  });

  // --- THEME ---
  const themeBtn = document.getElementById('contact-theme');
  const saved = localStorage.getItem('ssn_theme') || 'light';

  if (saved === 'dark') 
  {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  /*themeBtn?.addEventListener('click', () => 
  {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('ssn_theme', isDark ? 'light' : 'dark');
  });*/


    themeBtn?.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
    localStorage.setItem("ssn_theme", isDark ? "light" : "dark");
    themeBtn.textContent = isDark ? "🌙" : "☀️";
  });

  // --- FORM VALIDATION ---
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');

  function validateEmail(email) 
  {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => 
  {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // --- Basic Validation ---
    if (!name || !email || !subject || !message) 
    {
      msg.textContent = '⚠️ Please fill all fields.';
      msg.style.color = 'crimson';
      return;
    }

    if (!validateEmail(email)) 
    {
      msg.textContent = '⚠️ Please enter a valid email.';
      msg.style.color = 'crimson';
      return;
    }

    // --- Success ---
    msg.textContent = '✅ Message sent. Thank you!';
    msg.style.color = 'green';
    form.reset();
  });

  // --- FOOTER YEAR ---
  document.getElementById('year-contact').textContent = new Date().getFullYear();
});