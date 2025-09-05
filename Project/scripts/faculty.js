/* 
   Faculty page logic for SSN CSE Dept.
   - Loads faculty data
   - Renders searchable/filterable list
   - Opens modal with profile on image click
*/

const facultyData = [
  // Professors (3)
  {
    name: "Dr. T. T. Mirnalinee",
    designation: "Professor & Head",
    image: "../images/Professor/mirnalini.png",
    email: "mirnalinee@ssn.edu.in",
    domains: ["Artificial Intelligence", "Machine Learning", "Pattern Recognition"],
    interests: ["Deep Learning", "Image Processing", "Research Guidance"]
  },
  {
    name: "Dr. R. Sagaya Milton",
    designation: "Professor",
    image: "../images/Professor/milton.jpg",
    email: "milton@ssn.edu.in",
    domains: ["Software Engineering", "Data Analytics"],
    interests: ["Agile Development", "Big Data", "Software Testing"]
  },
  {
    name: "Dr. D. Venkata Vara Prasad",
    designation: "Professor",
    image: "../images/Professor/dvvp.jpg",
    email: "varaprasad@ssn.edu.in",
    domains: ["Networks", "Distributed Computing"],
    interests: ["Cloud Computing", "Network Security", "IoT"]
  },

  // Associate Professors (11)
  {
    name: "Dr. B. Bharathi",
    designation: "Associate Professor",
    image: "../images/Associate/bharathi.jpg",
    email: "bharathi@ssn.edu.in",
    domains: ["Databases", "Information Retrieval"],
    interests: ["Data Mining", "Knowledge Management", "Ontology"]
  },
  {
    name: "Dr. D. Thenmozhi",
    designation: "Associate Professor",
    image: "../images/Associate/Thenmozhi.jpg",
    email: "thenmozhi@ssn.edu.in",
    domains: ["Computer Vision", "Natural Language Processing"],
    interests: ["Medical Image Analysis", "Text Mining", "Deep Learning"]
  },
  {
    name: "Dr. G. Raghu Raman",
    designation: "Associate Professor",
    image: "../images/Associate/raghu_raman.jpg",
    email: "raghuraman@ssn.edu.in",
    domains: ["Cyber Security", "Networks"],
    interests: ["Cryptography", "Wireless Networks", "IoT Security"]
  },
  {
    name: "Dr. J. Bhuvana",
    designation: "Associate Professor",
    image: "../images/Associate/bhuvana.jpg",
    email: "bhuvana@ssn.edu.in",
    domains: ["Artificial Intelligence", "Human Computer Interaction"],
    interests: ["Cognitive Systems", "AI for Education", "Assistive Tech"]
  },
  {
    name: "Dr. P. Mirunalini",
    designation: "Associate Professor",
    image: "../images/Associate/Mirunalini.png",
    email: "pmirunalini@ssn.edu.in",
    domains: ["Data Science", "Optimization"],
    interests: ["Predictive Analytics", "Healthcare AI", "Evolutionary Algorithms"]
  },
  {
    name: "Dr. B. Prabavathy",
    designation: "Associate Professor",
    image: "../images/Associate/prabha.jpg",
    email: "prabavathy@ssn.edu.in",
    domains: ["Networks", "Operating Systems"],
    interests: ["Adhoc Networks", "Mobile Computing", "IoT"]
  },
  {
    name: "Dr. R. Kanchana",
    designation: "Associate Professor",
    image: "../images/Associate/kanchana.png",
    email: "kanchana@ssn.edu.in",
    domains: ["Software Engineering", "Programming Languages"],
    interests: ["Software Metrics", "Formal Methods", "Object-Oriented Systems"]
  },
  {
    name: "Dr. Y. V. Lokeswari",
    designation: "Associate Professor",
    image: "../images/Associate/lokeshwari.png",
    email: "lokeswari@ssn.edu.in",
    domains: ["Embedded Systems", "IoT"],
    interests: ["Wireless Sensor Networks", "Smart Systems", "Cyber-Physical Systems"]
  },
  {
    name: "Dr. J. Suresh",
    designation: "Associate Professor",
    image: "../images/Associate/suresh.jpg",
    email: "suresh@ssn.edu.in",
    domains: ["Data Science", "Optimization"],
    interests: ["Recommender Systems", "Evolutionary Computation", "AI in Healthcare"]
  },
  {
    name: "Dr. S. Saraswathi",
    designation: "Associate Professor",
    image: "../images/Associate/saraswathi.jpg",
    email: "saraswathi@ssn.edu.in",
    domains: ["Theoretical Computer Science", "Algorithms"],
    interests: ["Graph Algorithms", "Complexity Theory", "Data Structures"]
  },
  {
    name: "Dr. V. S. Felix Enigo",
    designation: "Associate Professor",
    image: "../images/Associate/felix.jpg",
    email: "felixenigo@ssn.edu.in",
    domains: ["Cloud Computing", "Distributed Systems"],
    interests: ["Serverless Computing", "Edge Computing", "Virtualization"]
  },

  // Assistant Professors (19)
  {
    name: "Dr. S. Rajalakshmi",
    designation: "Assistant Professor",
    image: "../images/Assistant/raji.jpg",
    email: "rajalakshmi@ssn.edu.in",
    domains: ["Databases", "Data Analytics"],
    interests: ["Big Data", "Business Intelligence", "ETL Processes"]
  },
  {
    name: "Dr. K. R. Sarath Chandran",
    designation: "Assistant Professor",
    image: "../images/Assistant/Sarath.jpg",
    email: "sarath@ssn.edu.in",
    domains: ["Cybersecurity", "IoT"],
    interests: ["Penetration Testing", "Network Defense", "IoT Security"]
  },
  {
    name: "Dr. N. Sujaudeen",
    designation: "Assistant Professor",
    image: "../images/Assistant/sujaudeen.png",
    email: "sujaudeen@ssn.edu.in",
    domains: ["Artificial Intelligence", "Robotics"],
    interests: ["Reinforcement Learning", "Autonomous Systems", "AI Planning"]
  },
  {
    name: "Dr. M. Saritha",
    designation: "Assistant Professor",
    image: "../images/Assistant/saritha.png",
    email: "saritha@ssn.edu.in",
    domains: ["Software Engineering", "Requirement Engineering"],
    interests: ["Agile Models", "Software Architecture", "User Stories"]
  },
  {
    name: "Dr. H. Shahul Hamead",
    designation: "Assistant Professor",
    image: "../images/Assistant/shahul.png",
    email: "shahul@ssn.edu.in",
    domains: ["Networks", "Wireless Communication"],
    interests: ["5G Networks", "IoT Protocols", "Mobile Systems"]
  },
  {
    name: "Dr. S. Lakshmi Priya",
    designation: "Assistant Professor",
    image: "../images/Assistant/lakshmi_priya.jpg",
    email: "lakshmipriya@ssn.edu.in",
    domains: ["Data Science", "Machine Learning"],
    interests: ["Feature Engineering", "Explainable AI", "AI in Education"]
  },
  {
    name: "Dr. S. Angel Debora",
    designation: "Assistant Professor",
    image: "../images/Assistant/Angel.jpg",
    email: "debora@ssn.edu.in",
    domains: ["Programming Languages", "Compilers"],
    interests: ["Compiler Design", "Programming Paradigms", "Code Optimization"]
  },
  {
    name: "Dr. S. M. Dhannya",
    designation: "Assistant Professor",
    image: "../images/Assistant/Dhannya.png",
    email: "dhannya@ssn.edu.in",
    domains: ["Human Computer Interaction", "AI"],
    interests: ["Usability Engineering", "AI for Accessibility", "Interface Design"]
  },
  {
    name: "Dr. Nilu R. Salim",
    designation: "Assistant Professor",
    image: "../images/Assistant/Nilu.jpg",
    email: "nilu@ssn.edu.in",
    domains: ["Databases", "Information Systems"],
    interests: ["NoSQL Databases", "Knowledge Graphs", "Ontology"]
  },
  {
    name: "Dr. Sakali Raghavendra Kumar",
    designation: "Assistant Professor",
    image: "../images/Assistant/Ragavendra_kumar.jpg",
    email: "raghavendra@ssn.edu.in",
    domains: ["Cyber Security", "Data Privacy"],
    interests: ["Blockchain Security", "Cryptography", "Access Control"]
  },
  {
    name: "Dr. Poreddy Ajay Kumar Reddy",
    designation: "Assistant Professor",
    image: "../images/Assistant/ajay.jpg",
    email: "ajay@ssn.edu.in",
    domains: ["AI", "Natural Language Processing"],
    interests: ["Speech Recognition", "Language Models", "Conversational AI"]
  },
  {
    name: "Dr. J. Rajeswari",
    designation: "Assistant Professor",
    image: "../images/Assistant/Rajeswari.jpg",
    email: "rajeswari@ssn.edu.in",
    domains: ["Computer Vision", "Pattern Recognition"],
    interests: ["Object Detection", "Video Analytics", "Medical Imaging"]
  },
  {
    name: "Dr. Anusha Jayasimhan",
    designation: "Assistant Professor",
    image: "../images/Assistant/anusha.jpeg",
    email: "anusha@ssn.edu.in",
    domains: ["Cloud Computing", "Big Data"],
    interests: ["Hadoop Ecosystem", "Distributed Storage", "Edge AI"]
  },
  {
    name: "Dr. Vijaya Lakshmi",
    designation: "Assistant Professor",
    image: "../images/Assistant/vijayalakshmi.jpeg",
    email: "vijaya@ssn.edu.in",
    domains: ["AI", "Deep Learning"],
    interests: ["Generative AI", "Neural Networks", "Reinforcement Learning"]
  },
  {
    name: "Dr. K. A. Muthukumar",
    designation: "Assistant Professor",
    image: "../images/Assistant/Muthukumar.jpeg",
    email: "muthukumar@ssn.edu.in",
    domains: ["Operating Systems", "Embedded Systems"],
    interests: ["Real-Time Systems", "IoT Devices", "System Security"]
  },
  {
    name: "Dr. R. Neeraja",
    designation: "Assistant Professor",
    image: "../images/Assistant/neeraja.png",
    email: "neeraja@ssn.edu.in",
    domains: ["Networks", "Wireless Systems"],
    interests: ["Adhoc Networks", "Sensor Networks", "Mobile Computing"]
  },
  {
    name: "Dr. R. Sneha",
    designation: "Assistant Professor",
    image: "../images/Assistant/Sneka.jpeg",
    email: "sneha@ssn.edu.in",
    domains: ["Software Engineering", "Project Management"],
    interests: ["Agile Methods", "Software Process Models", "Team Productivity"]
  },
  {
    name: "Dr. Ahana Priyanka",
    designation: "Assistant Professor",
    image: "../images/Assistant/ahana.jpg",
    email: "ahana@ssn.edu.in",
    domains: ["AI", "Computer Vision"],
    interests: ["Image Classification", "Face Recognition", "Medical AI"]
  },
  {
    name: "Mr. E. Selvam",
    designation: "Assistant Professor",
    image: "../images/Assistant/Selvam.jpg",
    email: "selvam@ssn.edu.in",
    domains: ["Programming", "Software Engineering"],
    interests: ["Java Programming", "Web Development", "OOP Concepts"]
  }
];

/* ============================
   DOM references
   ============================ */
const listEl = document.getElementById('faculty-list');
const searchInput = document.getElementById('faculty-search');
const designationSelect = document.getElementById('filter-designation');
const modal = document.getElementById('profile-modal');
const profileContent = document.getElementById('profile-content');
const modalClose = document.getElementById('modal-close');

/* Render function */
function renderFaculty(items){
  listEl.innerHTML = '';
  if(items.length === 0){
    listEl.innerHTML = '<p class="muted">No results found.</p>';
    return;
  }
  items.forEach(f => {
    const art = document.createElement('article');
    art.className = 'faculty-card';
    art.innerHTML = `
      <img src="${f.image}" alt="${f.name}" data-id="${f.name}" />
      <h3>${f.name}</h3>
      <p class="muted">${f.designation}</p>
      <p class="small"><strong>Domain:</strong> ${f.domains.join(', ')}</p>
    `;
    art.querySelector('img').addEventListener('click', () => openModal(f));
    listEl.appendChild(art);
  });
}

/* Search & filter */
function filterFaculty(){
  const q = (searchInput.value || '').trim().toLowerCase();
  const des = (designationSelect.value || '').trim();
  const res = facultyData.filter(f => {
    const matchQ = !q || 
      f.name.toLowerCase().includes(q) || 
      f.designation.toLowerCase().includes(q) || 
      f.domains.join(' ').toLowerCase().includes(q) ||
      f.interests.join(' ').toLowerCase().includes(q);
    const matchD = !des || normalizeDesignation(f.designation) === des;
    return matchQ && matchD;
  });
  renderFaculty(res);
}

/* Modal functions */
function openModal(f){
  modal.setAttribute('aria-hidden','false');
  profileContent.innerHTML = `
    <div style="display:flex;gap:1rem;align-items:flex-start">
      <img src="${f.image}" alt="${f.name}" style="width:160px;height:160px;object-fit:cover;border-radius:8px" />
      <div>
        <h2>${f.name}</h2>
        <p class="muted">${f.designation}</p>
        <p><strong>Domain:</strong> ${f.domains.join(', ')}</p>
        <p><strong>Research Interests:</strong> ${f.interests.join(', ')}</p>
        <p><strong>Email:</strong> <a href="mailto:${f.email}">${f.email}</a></p>
      </div>
    </div>
  `;
}
function closeModal(){
  modal.setAttribute('aria-hidden','true');
  profileContent.innerHTML = '';
}

function normalizeDesignation(desig) {
  desig = desig.toLowerCase();
  if (desig.includes("associate")) return "Associate Professor";
  if (desig.includes("assistant")) return "Assistant Professor";
  return "Professor"; // catches "Professor", "Professor & Head"
}

/* Event listeners */
searchInput.addEventListener('input', filterFaculty);
designationSelect.addEventListener('change', filterFaculty);
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  renderFaculty(facultyData);
});

// theme
const themeBtn = document.getElementById('faculty-theme');
function setTheme(t) {
  if (t === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  localStorage.setItem('ssn_theme', t);
  themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
}
const saved = localStorage.getItem('ssn_theme') || 'light';
setTheme(saved);
themeBtn?.addEventListener('click', () => 
  setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
);