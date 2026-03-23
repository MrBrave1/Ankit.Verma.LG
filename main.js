/* ============================================================
   MAIN.JS — Er. Ankit Verma Resume Site
   ============================================================ */

// ── DATA ──────────────────────────────────────────────────────

const EQUIPMENT = [
  {
    category: "Bridge Launchers",
    name: "Bridge Builders",
    models: "Bridgecon 200MT",
    highlight: true
  },
  {
    category: "Gantry Cranes",
    name: "Gantry Crane Fleet",
    models: "200MT · 160MT · 130MT · 100MT · 60MT · 30MT"
  },
  {
    category: "Crawler Cranes",
    name: "Crawler Cranes",
    models: "Demag CC2800 · Kobelco CK1000i · TATA TFC280 · P&H 440 · American Crane 9320"
  },
  {
    category: "Tower Cranes",
    name: "Tower Cranes",
    models: "MTC135H8 · MTC3625"
  },
  {
    category: "Batching Plants",
    name: "Batching Plants",
    models: "M1TR · CP30M · CP30MZ"
  },
  {
    category: "Drilling Rigs",
    name: "Drilling / Piling Rigs",
    models: "Bauer BG30 · BG39 · MAIT HR300 / HR280 / HR260 · Sany SR285"
  },
  {
    category: "Heavy Transport",
    name: "Heavy Haulage Fleet",
    models: "TII HMT 190MT · Volvo FM400 / FM460 / FM500 · TATA 2518 / 2823K · Ashok Leyland 2820"
  },
  {
    category: "Specialised",
    name: "Specialised Equipment",
    models: "Vibro Hammers (ICE800 / ICE600) · Dredger (Decan 125HP)"
  },
];

const SKILLS = {
  eng: [
    { label: "Segment Launching & Bridge Erection", pct: 95, gold: true },
    { label: "Gantry & Crane Operations",           pct: 93, gold: true },
    { label: "Heavy Equipment Management",           pct: 90 },
    { label: "Maintenance & Breakdown Analysis",     pct: 88 },
    { label: "EHS & Safety Compliance",              pct: 90 },
  ],
  mgmt: [
    { label: "Project Monitoring (PMC)",             pct: 88 },
    { label: "ERP / SAP — PO & WO Management",       pct: 85 },
    { label: "Cost Estimation & Forecasting",        pct: 80 },
    { label: "Stakeholder Coordination",             pct: 85 },
    { label: "DPR / DMR Reporting",                  pct: 88 },
  ],
  it: [
    { label: "MS Office (Advanced)",                 pct: 90 },
    { label: "AutoCAD / MS Project",                 pct: 72 },
    { label: "Python / Web Development",             pct: 68 },
    { label: "MySQL / Database",                     pct: 60 },
    { label: "React / Bootstrap",                    pct: 58 },
  ],
};

const CERTS = [
  { icon: "🏅", name: "GATE 2020 — AIR 6306", sub: "75th Percentile", by: "IIT / GATE Committee", badge: "GATE", gold: true },
  { icon: "🏅", name: "GATE 2019 — AIR 10293", sub: "55th Percentile", by: "IIT / GATE Committee", badge: "GATE" },
  { icon: "🎓", name: "Certificate in Project Management", by: "IIT Guwahati", badge: "IIT" },
  { icon: "💻", name: "Full Stack Web Developer", by: "Udemy", badge: "UDEMY" },
  { icon: "🏆", name: "Certificate of Appreciation — EHS & Compliance", by: "NBCC India / SPSCIPL", badge: "NBCC", gold: true },
  { icon: "🛡", name: "Certificate of Recognition in Safety", by: "SPSCIPL", badge: "SAFETY" },
  { icon: "⭐", name: "Certificate of Excellence — Inventory & Maintenance", by: "SPSCIPL", badge: "EXCELLENCE", gold: true },
];

// ── INIT ──────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  buildEquipmentGrid();
  buildSkills();
  buildCerts();
  initScrollEffects();
  initNav();
  initCounters();
});

// ── NAV ───────────────────────────────────────────────────────

function initNav() {
  const nav = document.getElementById("nav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  }, { passive: true });
}

// ── REVEAL ON SCROLL ──────────────────────────────────────────

function initScrollEffects() {
  const els = document.querySelectorAll(".reveal");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // stagger siblings
          const siblings = [...e.target.parentElement.querySelectorAll(".reveal:not(.visible)")];
          const delay = siblings.indexOf(e.target) * 80;
          setTimeout(() => e.target.classList.add("visible"), delay);
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach(el => obs.observe(el));

  // Equipment cards
  const eqObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const cards = e.target.querySelectorAll(".eq-card");
          cards.forEach((card, i) => {
            setTimeout(() => card.classList.add("visible"), i * 70);
          });
          eqObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  const grid = document.getElementById("equipment-grid");
  if (grid) eqObs.observe(grid);

  // Skill bars
  const skillObs = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          document.querySelectorAll(".skill-fill").forEach(fill => {
            fill.style.width = fill.dataset.pct + "%";
          });
          skillObs.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );
  const skillSection = document.getElementById("skills");
  if (skillSection) skillObs.observe(skillSection);
}

// ── COUNTER ANIMATION ─────────────────────────────────────────

function initCounters() {
  const nums = document.querySelectorAll(".stat-num[data-target]");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  nums.forEach(n => obs.observe(n));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  if (target === 0) { el.textContent = "0"; return; }
  const duration = 1600;
  const steps = 50;
  const stepTime = duration / steps;
  let current = 0;
  const increment = target / steps;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target >= 1000 ? (target).toLocaleString("en-IN") : target;
      clearInterval(timer);
    } else {
      const val = Math.floor(current);
      el.textContent = val >= 1000 ? val.toLocaleString("en-IN") : val;
    }
  }, stepTime);
}

// ── BUILD EQUIPMENT GRID ──────────────────────────────────────

function buildEquipmentGrid() {
  const grid = document.getElementById("equipment-grid");
  if (!grid) return;
  grid.innerHTML = EQUIPMENT.map(eq => `
    <div class="eq-card${eq.highlight ? " eq-card-highlight" : ""}">
      <div class="eq-category">${eq.category}</div>
      <div class="eq-name">${eq.name}</div>
      <div class="eq-models">${eq.models}</div>
    </div>
  `).join("");

  // Add highlight style inline for the feature card
  const highlights = grid.querySelectorAll(".eq-card-highlight");
  highlights.forEach(card => {
    card.style.borderColor = "rgba(201,168,76,0.45)";
    card.style.background = "linear-gradient(135deg, #fffdf4 0%, #fff 100%)";
  });
  const namels = grid.querySelectorAll(".eq-card-highlight .eq-name");
  namels.forEach(n => n.style.color = "#8B6914");
  const cats = grid.querySelectorAll(".eq-card-highlight .eq-category");
  cats.forEach(c => c.style.color = "#C9A84C");
}

// ── BUILD SKILLS ──────────────────────────────────────────────

function buildSkills() {
  renderSkills("eng-skills", SKILLS.eng);
  renderSkills("mgmt-skills", SKILLS.mgmt);
  renderSkills("it-skills", SKILLS.it);
}

function renderSkills(containerId, skills) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = skills.map(s => `
    <div class="skill-item">
      <div class="skill-label">
        <span>${s.label}</span>
        <span class="skill-pct">${s.pct}%</span>
      </div>
      <div class="skill-track">
        <div class="skill-fill${s.gold ? " gold" : ""}" data-pct="${s.pct}" style="width:0%"></div>
      </div>
    </div>
  `).join("");
}

// ── BUILD CERTS ───────────────────────────────────────────────

function buildCerts() {
  const el = document.getElementById("cert-list");
  if (!el) return;
  el.innerHTML = CERTS.map(c => `
    <div class="cert-item">
      <span class="cert-icon">${c.icon}</span>
      <div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-by">${c.by}</div>
      </div>
      <span class="cert-badge${c.gold ? " gold" : ""}">${c.badge}</span>
    </div>
  `).join("");
}

// ── SMOOTH ACTIVE NAV LINK HIGHLIGHT ─────────────────────────

(function () {
  const sections = document.querySelectorAll("section[id], header[id]");
  const links = document.querySelectorAll(".nav-links a");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(l => l.style.color = "");
          const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
          if (active) active.style.color = "#ffffff";
        }
      });
    },
    { threshold: 0.35 }
  );
  sections.forEach(s => obs.observe(s));
})();
