// nav, theme, year, and program dynamic content
document.addEventListener('DOMContentLoaded', () => {
  // nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav-about');
  toggle?.addEventListener('click', () => {
    nav.classList.toggle('show');
    toggle.setAttribute(
      'aria-expanded',
      String(toggle.getAttribute('aria-expanded') === 'true' ? false : true)
    );
  });

  // theme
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

  // year
  document.getElementById('year-about').textContent = new Date().getFullYear();

  // Program dynamic content
  const programData = {
    ug: {
      title: "Undergraduate (B.E.) — Program Outcomes & Objectives",
      content: `
        <h3>Program Educational Objectives (PEOs)</h3>
        <ul>
          <li>PEO1: Strong foundation in computing fundamentals.</li>
          <li>PEO2: Ability to design and develop computing solutions.</li>
          <li>PEO3: Pursue higher studies, research, or entrepreneurship.</li>
        </ul>
        <h3>Program Outcomes (POs)</h3>
        <ul>
          <li>PO1: Apply knowledge of computing and mathematics.</li>
          <li>PO2: Design and implement software solutions.</li>
          <li>PO3: Work effectively in teams and communicate well.</li>
        </ul>
      `
    },
    pg: {
      title: "Postgraduate (M.E/M.Tech) — Program Outcomes & Objectives",
      content: `
        <h3>PEOs</h3>
        <ul>
          <li>PEO1: Advanced knowledge in specialized computing domains.</li>
          <li>PEO2: Research and problem-solving skills.</li>
          <li>PEO3: Leadership in academia/industry.</li>
        </ul>
        <h3>POs</h3>
        <ul>
          <li>PO1: Demonstrate expertise in chosen specialization.</li>
          <li>PO2: Publish and present research work.</li>
          <li>PO3: Innovate solutions for real-world challenges.</li>
        </ul>
      `
    },
    integrated: {
      title: "Integrated M.Tech — Program Outcomes & Objectives",
      content: `
        <h3>PEOs</h3>
        <ul>
          <li>PEO1: Blend of undergraduate breadth and postgraduate depth.</li>
          <li>PEO2: Strong research and innovation skills.</li>
          <li>PEO3: Prepared for global careers.</li>
        </ul>
        <h3>POs</h3>
        <ul>
          <li>PO1: Mastery in advanced computing techniques.</li>
          <li>PO2: Critical thinking and independent learning.</li>
          <li>PO3: Social responsibility and ethical practices.</li>
        </ul>
      `
    }
  };

  const cards = document.querySelectorAll('.program-card');
  const detailsSection = document.getElementById('program-details');
  const titleEl = document.getElementById('prog-title');
  const contentEl = document.getElementById('prog-content');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const prog = card.getAttribute('data-prog');
      const data = programData[prog];
      if(data){
        titleEl.textContent = data.title;
        contentEl.innerHTML = data.content;
        detailsSection.classList.remove('hidden');
        detailsSection.scrollIntoView({behavior:"smooth"});
      }
    });
  });
});
