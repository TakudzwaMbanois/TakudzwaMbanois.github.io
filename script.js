/* Cyber Portfolio JS
   - Fixed 5 projects
   - Modal with accessibility
   - Smooth scroll + theme toggle
*/

// Sample Projects
const projects = [
  {
    title: "Portable Air Purifier System",
    desc: "Battery-powered wearable air purifier.",
    tech: ["Embedded", "CAD", "Battery"],
    image: "https://via.placeholder.com/400x250?text=Air+Purifier",
  },
  {
    title: "Bus Fare Card System",
    desc: "Tap-to-pay transport card with admin dashboard.",
    tech: ["Java", "Android", "SQL"],
    image: "https://via.placeholder.com/400x250?text=Bus+Fare+System",
  },
  {
    title: "Bible Study Organizer",
    desc: "Desktop app for sermon notes and scripture tracking.",
    tech: ["JavaFX", "SQLite"],
    image: "https://via.placeholder.com/400x250?text=Bible+Organizer",
  },
  {
    title: "Smart Irrigation Controller",
    desc: "IoT-based garden irrigation automation system.",
    tech: ["IoT", "C++", "Sensors"],
    image: "https://via.placeholder.com/400x250?text=Smart+Irrigation",
  },
  {
    title: "Portfolio Dashboard UI",
    desc: "Stylish admin panel for managing projects.",
    tech: ["HTML", "CSS", "JS"],
    image: "https://via.placeholder.com/400x250?text=Portfolio+Dashboard",
  },
];

// Render projects
const projectList = document.getElementById("project-list");
projects.forEach((p) => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML = `
    <img src="${p.image}" alt="${p.title}" loading="lazy">
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="tech-tags">
      ${p.tech.map((t) => `<span>${t}</span>`).join("")}
    </div>
  `;
  card.addEventListener("click", () => openModal(p));
  projectList.appendChild(card);
});

// Modal handling
const modal = document.getElementById("project-modal");
const modalBody = modal.querySelector(".modal-body");
const closeBtn = modal.querySelector(".close-modal");

function openModal(project) {
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  modalBody.innerHTML = `
    <h2>${project.title}</h2>
    <img src="${project.image}" alt="${project.title}" style="width:100%;border-radius:10px;">
    <p style="margin-top:1rem;">${project.desc}</p>
    <div class="tech-tags">${project.tech.map(t => `<span>${t}</span>`).join("")}</div>
  `;
}

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

// Smooth scroll
document.getElementById("scroll-btn").addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});

// Theme toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", theme);
});

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}
