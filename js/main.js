/* ==========================================================================
   main.js — projects list + all the interactive behavior.
   ========================================================================== */

/* ---------------------------------------------------------------------------
   YOUR PROJECTS — the part you edit most often.
   Each project has an "image" (a file inside the img/ folder). You can
   replace any .svg with a real screenshot (.png/.jpg) later — just change
   the path here.
--------------------------------------------------------------------------- */
const projects = [
  {
    title: "NotebookLLM-minus",
    // An optional `status: "In progress"` here shows as a pill next to the title.
    description:
      "A solo, open-source alternative to NotebookLM, shipped over ten releases. " +
      "Add PDFs, Office files, spreadsheets, YouTube videos or web links and ask: " +
      "an agent plans the question, researches each part, reranks with a " +
      "cross-encoder and searches the web only when your sources fall short, " +
      "while guardrails screen the answer as it streams with citations to the " +
      "exact page, row or video moment. Talk to it in Arabic or English, and its " +
      "Studio turns your sources into cited slide decks, infographics, reports " +
      "and quizzes. Seven model providers, two swappable vector stores, Ragas " +
      "evaluation, Langfuse tracing and 1,400+ tests gating CI/CD to AWS EC2.",
    tags: [
      "Agentic RAG",
      "FastAPI",
      "PostgreSQL · pgvector",
      "Guardrails",
      "Ragas · Langfuse",
      "Whisper · Hugging Face",
      "Celery · RabbitMQ",
      "Arabic OCR",
      "Docker · AWS EC2",
      "Prometheus · Grafana",
    ],
    // An animated logo, one file per site theme (an SVG in an <img> cannot see
    // the theme toggle). It plays when the card scrolls into view.
    image: { dark: "img/notebookllm-dark.svg", light: "img/notebookllm-light.svg" },
    github: "https://github.com/omarTBakr/notebookllm-minus",
    // An optional extra link, shown after "View on GitHub".
    demo: "https://github.com/omarTBakr/notebookllm-minus#demo",
  },
  {
    title: "Legal Review Agent",
    status: "Internship · D-HUB",
    description:
      "A Python/FastAPI service running durable Temporal workflows over S3 " +
      "storage: an LLM reviews uploaded contracts for risks with a severity and " +
      "a location, pausing for a human whenever it needs a fact only the client " +
      "knows. Every quoted risk is checked against its source page, a finished " +
      "review answers questions by typing or voice, and a three-layer evaluation " +
      "on the CUAD benchmark (510 contracts) uses a different model at each level.",
    tags: [
      "AI Agents",
      "Temporal",
      "FastAPI",
      "S3",
      "Human-in-the-loop",
      "LLM Evaluation · CUAD",
      "Voice",
    ],
    // The same animated logo in both themes; it plays when scrolled into view.
    image: { dark: "img/legal-review.svg", light: "img/legal-review.svg" },
    github: "https://github.com/omarTBakr/legal-review-agent",
    demo: "https://github.com/omarTBakr/legal-review-agent#demo",
  },
  {
    title: "Volleyball Group Activity Recognition",
    description:
      "Reproduced the CVPR 2016 hierarchical deep temporal model on the Volleyball " +
      "Dataset (4,830 clips, 60+ GB) in PyTorch: eight baselines, from a ResNet-50 " +
      "fine-tuned from ImageNet to player- and scene-level LSTMs, each isolating one " +
      "component. The best reaches 85.64% accuracy and 0.855 macro-F1, above the " +
      "paper's 81.9%; team-split pooling alone added 11.9 points. A control run shows " +
      "a single YOLO classifier on raw frames lands within about 7 points. Trained on " +
      "dual T4 GPUs, with the models hosted on Hugging Face Hub.",
    tags: [
      "PyTorch",
      "Group Activity Recognition",
      "CNN · ResNet-50",
      "LSTM",
      "YOLO",
      "Ablation Study",
      "Multi-GPU · Hydra",
      "Transfer Learning",
      "Hugging Face Hub",
    ],
    image: "img/volleyball.jpg",
    github: "https://github.com/omarTBakr/Volleyball-Group-Activity-Recognition",
  },
  {
    title: "NYC Taxi Trip Duration Prediction",
    description:
      "Predicts New York taxi trip durations on 1M+ trips: 55 features engineered " +
      "from 10 by joining five external sources (traffic, weather, borough " +
      "geometry, holidays) and running a local OSRM routing server in Docker for " +
      "real road distance and travel time. Ridge Regression reaches RMSE 0.397 and " +
      "R² 71.6% on 224,734 held-out trips, with train and test within 0.003 RMSE.",
    tags: [
      "scikit-learn",
      "Ridge Regression",
      "Feature Engineering",
      "OSRM Routing",
      "Docker",
      "Custom Datasets",
      "Folium Maps",
    ],
    image: "img/taxi.jpg",
    github:
      "https://github.com/omarTBakr/ML-Projects/tree/main/New%20York%20City%20Taxi%20Trip%20Duration",
  },
  {
    title: "Credit Card Fraud Detection",
    description:
      "11 models benchmarked on 285K transactions at a fraud rate under 0.2%, " +
      "with focal loss implemented from scratch in PyTorch: XGBoost won at F1 0.89 " +
      "and ROC-AUC 0.98, against F1 0.77 for logistic regression.",
    tags: [
      "PyTorch",
      "Focal Loss",
      "Imbalanced Data",
      "XGBoost · LightGBM",
      "Random Forest",
      "Model Benchmarking",
    ],
    image: "img/fraud.jpg",
    github:
      "https://github.com/omarTBakr/ML-Projects/tree/main/Credit%20Card%20Fraud%20Detection",
  },
  {
    title: "Tech Job Market Analysis",
    description:
      "700,000+ tech job postings across five countries analysed in PostgreSQL, " +
      "with CTEs, window functions and joins over a star schema of companies, " +
      "postings and skills. Data roles carry the largest senior-level salary " +
      "premium, Python and SQL are near-universal requirements, and only about 8% " +
      "of postings offer remote work.",
    tags: [
      "PostgreSQL",
      "Advanced SQL",
      "CTEs · Window Functions",
      "Star Schema",
      "700K+ Records",
      "Data Analysis",
      "pgAdmin",
      "Market Trends",
    ],
    image: "img/jobmarket.jpg",
    github:
      "https://github.com/omarTBakr/Tech-job-market-analysis-using-PostgreSQL",
  },
];

/* ---------------------------------------------------------------------------
   RENDER PROJECT CARDS
--------------------------------------------------------------------------- */
const grid = document.getElementById("projects-grid");

for (const project of projects) {
  const card = document.createElement("article");
  card.className = "project-card reveal";

  // Photos (.jpg/.png) fill the band and colorize on hover;
  // .svg line-art stays contained and flips with the theme.
  // An image given as { dark, light } is a coloured, animated logo: one <img>
  // per theme, and CSS shows the one that matches. Their src is set only when
  // the card scrolls into view, so the intro plays when it can be seen.
  const themed = typeof project.image === "object";
  const isPhoto = !themed && !project.image.endsWith(".svg");

  const imageHtml = themed
    ? ["dark", "light"]
        .map(
          (theme) =>
            `<img data-src="${project.image[theme]}" alt="${theme === "dark" ? project.title : ""}"
                  class="brand theme-${theme}" ${theme === "dark" ? "" : 'aria-hidden="true"'}>`
        )
        .join("")
    : `<img src="${project.image}" alt="${project.title}" loading="lazy"
           class="${isPhoto ? "photo" : ""}">`;

  card.innerHTML = `
    <div class="project-image">${imageHtml}</div>
    <div class="project-body">
      <div class="project-heading">
        <h3>${project.title}</h3>
        ${project.status ? `<span class="badge">${project.status}</span>` : ""}
      </div>
      <p>${project.description}</p>
      <ul class="tags">
        ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
      </ul>
      <div class="project-links">
        <a href="${project.github}" target="_blank" rel="noopener">View on GitHub</a>
        ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener">Watch the demo</a>` : ""}
      </div>
    </div>
  `;

  // The whole card is clickable and opens the project's GitHub page.
  // (Clicks on the inner link are left alone so it isn't opened twice.)
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    window.open(project.github, "_blank", "noopener");
  });

  grid.appendChild(card);
}

/* ---------------------------------------------------------------------------
   TYPEWRITER — types the rotating job titles in the hero, then deletes
   them, forever. Edit the "roles" list to change what it says.
--------------------------------------------------------------------------- */
const roles = [
  "AI / LLM Engineer",
  "Machine Learning Engineer",
  "Computer Vision Developer",
  "Competitive Programmer",
];

const typewriterEl = document.getElementById("typewriter");
let roleIndex = 0;   // which role we're on
let charIndex = 0;   // how many characters are shown
let deleting = false;

function type() {
  const currentRole = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typewriterEl.textContent = currentRole.slice(0, charIndex);

  let delay = deleting ? 40 : 85;              // deleting is faster than typing
  if (!deleting && charIndex === currentRole.length) {
    delay = 1800;                              // pause when the word is complete
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length; // next role, loop around
    delay = 400;
  }
  setTimeout(type, delay);
}

// Respect users who turned off animations in their OS settings
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reducedMotion) {
  typewriterEl.textContent = roles[0];
} else {
  type();
}

/* ---------------------------------------------------------------------------
   SCROLL REVEAL — when an element with class "reveal" enters the screen,
   add "visible" so CSS fades it in. IntersectionObserver watches for us.
--------------------------------------------------------------------------- */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Animated logos load now, so their intro starts when they are seen.
        entry.target.querySelectorAll("img[data-src]").forEach((img) => {
          img.src = img.dataset.src;
        });
        observer.unobserve(entry.target); // animate only once
      }
    }
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------------------------------------------------------------------------
   COUNT-UP STATS — numbers climb from 0 to their data-count value the
   first time the stats section scrolls into view.
--------------------------------------------------------------------------- */
function animateCounter(el) {
  const target = Number(el.dataset.count);
  const durationMs = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / durationMs, 1);
    // ease-out: fast at first, slows near the end
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".stat-number").forEach((el) => {
          if (reducedMotion) {
            el.textContent = el.dataset.count; // no animation, just the value
          } else {
            animateCounter(el);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.3 }
);

statsObserver.observe(document.querySelector(".stats-grid"));

/* ---------------------------------------------------------------------------
   THEME TOGGLE — flips between dark (default) and light. The choice is
   saved in localStorage so it survives page reloads.
--------------------------------------------------------------------------- */
const themeButton = document.querySelector(".theme-toggle");

// Apply the saved theme (if any) as soon as the page loads
if (localStorage.getItem("theme") === "light") {
  document.documentElement.setAttribute("data-theme", "light");
}

themeButton.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
  }
});

/* ---------------------------------------------------------------------------
   MOBILE MENU
--------------------------------------------------------------------------- */
const toggleButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggleButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
});
