/* ==========================================================================
   main.js — project cards + all the interactive behavior.
   The featured project (NotebookLLM-minus), Experience and "More projects"
   are plain HTML in index.html; the cards below are generated here.
   ========================================================================== */

/* ---------------------------------------------------------------------------
   PROJECT CARDS — the part you edit most often.
   impact:      one line with the result, shown first in bold
   description: 40–70 words, outcome first
   tags:        at most 6 (extra ones collapse into "+N")
   image:       a file in img/, or { dark, light } for a themed logo
--------------------------------------------------------------------------- */
const projects = [
  {
    title: "Legal Review Agent",
    impact: "Finds 70% of the risky passages lawyers marked, up from 23%.",
    description:
      "My final internship project at D-HUB. It reads a contract, lists the risks and quotes " +
      "the clause behind each one; 99.9% of the quotes are really in the contract. Measured on " +
      "460 public contracts (CUAD) kept out of tuning. You can also ask about your contracts, " +
      "typed or spoken, and get answers with page numbers.",
    tags: ["AI Agents", "RAG", "Temporal", "FastAPI", "pgvector", "LLM Evaluation"],
    image: "img/legal-review.webp",
    imageAlt: "",
    github: "https://github.com/omarTBakr/legal-review-agent",
    demo: "https://omartbakr.github.io/demos/legal-review-agent.mp4",
  },
  {
    title: "Inbox Memory Agent",
    impact: "Reads Gmail, writes the replies, and waits for your approval.",
    description:
      "A LangGraph agent on a local model that sorts new email, drafts replies and offers " +
      "times that are free in Google Calendar. Nothing is sent or booked until you tap Send " +
      "in Telegram or the web app. It keeps facts, corrected examples and its own rules in " +
      "PostgreSQL, so a correction changes how the next similar email is handled.",
    tags: ["LangGraph", "Long-Term Memory", "pgvector", "FastAPI", "Ollama", "Langfuse"],
    image: "img/inbox-agent.webp",
    imageAlt: "",
    chart: true,
    github: "https://github.com/omarTBakr/inbox-memory-agent",
    demo: "https://omartbakr.github.io/demos/inbox-memory-agent.mp4",
  },
  {
    title: "Volleyball Group Activity Recognition",
    impact: "85.64% accuracy, beating the CVPR 2016 paper's 81.9%.",
    description:
      "Reproduced the hierarchical deep temporal model on the Volleyball Dataset " +
      "(4,830 clips, 60+ GB) with eight PyTorch baselines, from a fine-tuned ResNet-50 " +
      "to player- and scene-level LSTMs, each isolating one component. The ablation " +
      "traced +11.9 points to team-split pooling. Trained on dual T4 GPUs, with the " +
      "models on Hugging Face Hub.",
    tags: ["PyTorch", "ResNet-50", "LSTM", "Ablation Study", "Multi-GPU", "Hugging Face Hub"],
    image: "img/volleyball-teams.webp",
    imageAlt: "",
    github: "https://github.com/omarTBakr/Volleyball-Group-Activity-Recognition",
  },
  {
    title: "Credit Card Fraud Detection",
    impact: "XGBoost: F1 0.89 and ROC-AUC 0.98 at under 0.2% fraud.",
    description:
      "Benchmarked 11 models on 285K transactions, against F1 0.77 for logistic " +
      "regression, and trained focal-loss models in PyTorch; the focal-loss variants " +
      "reached only F1 0.75–0.77.",
    tags: ["XGBoost", "PyTorch", "Focal Loss", "Imbalanced Data", "scikit-learn", "LightGBM"],
    image: "img/fraud-dots.webp",
    imageAlt: "",
    github:
      "https://github.com/omarTBakr/ML-Projects/tree/main/Credit%20Card%20Fraud%20Detection",
  },
  {
    title: "NYC Taxi Trip Duration",
    impact: "R² 71.6% and RMSE 0.397 (log scale) on 224,734 held-out trips.",
    description:
      "Predicted trip duration with Ridge Regression by putting the work into the features: " +
      "55 of them, engineered across 1M training trips from pickup time, distance, boroughs, " +
      "traffic volume and weather, plus route estimates from a local OSRM server in Docker. " +
      "The picture is the data itself: the pickups, drawn as dots.",
    tags: ["Feature Engineering", "scikit-learn", "Ridge Regression", "OSRM", "Docker", "Pandas"],
    image: "img/nyc-taxi.webp",
    imageAlt: "",
    github:
      "https://github.com/omarTBakr/ML-Projects/tree/main/New%20York%20City%20Taxi%20Trip%20Duration",
  },
  {
    title: "Basir",
    status: "In progress",
    impact: "A camera that remembers where it saw your things.",
    description:
      "A phone streams what it sees to a laptop, which builds a spatial memory of the " +
      "objects around it. Ask where something is, by voice in Arabic or English, and Basir " +
      "guides you back to it. The geometry and object memory run on recorded indoor scenes; " +
      "tests on real phone recordings are next. " +
      "The picture is the robot that will carry it: designed in Blender, not built yet.",
    tags: ["Computer Vision", "3D Mapping", "Python", "PyTorch", "pgvector", "Voice"],
    image: "img/basir-robot.webp",
    imageAlt: "",
    github: "https://github.com/omarTBakr/Basir",
  },
];

/* ---------------------------------------------------------------------------
   RENDER PROJECT CARDS
   The title is the card's one real link; a CSS ::after stretches it over the
   whole card, so the card is clickable, keyboard-reachable and announced as a
   link, while text inside stays selectable and inner links still work.
--------------------------------------------------------------------------- */
const MAX_TAGS = 6;
const grid = document.getElementById("projects-grid");

for (const project of projects) {
  const card = document.createElement("article");
  card.className = "project-card reveal";

  const themed = typeof project.image === "object";
  const imageHtml = themed
    ? ["dark", "light"]
        .map(
          (theme) =>
            `<img data-src="${project.image[theme]}" alt="" class="brand theme-${theme}">`
        )
        .join("")
    : `<img src="${project.image}" alt="${project.imageAlt ?? ""}" loading="lazy" decoding="async"
           class="${project.chart ? "chart" : "photo"}">`;

  const shown = project.tags.slice(0, MAX_TAGS);
  const extra = project.tags.length - shown.length;

  card.innerHTML = `
    <div class="project-image">${imageHtml}</div>
    <div class="project-body">
      <div class="project-heading">
        <h3><a class="card-link" href="${project.github}" target="_blank" rel="noopener">${project.title}</a></h3>
        ${project.status ? `<span class="badge">${project.status}</span>` : ""}
      </div>
      ${project.impact ? `<p class="impact">${project.impact}</p>` : ""}
      <p class="desc">${project.description}</p>
      <ul class="tags">
        ${shown.map((tag) => `<li>${tag}</li>`).join("")}
        ${extra > 0 ? `<li class="more-tags">+${extra}</li>` : ""}
      </ul>
      <div class="project-links">
        <a href="${project.github}" target="_blank" rel="noopener">View on GitHub<span class="sr-only">: ${project.title}</span></a>
        ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener">Watch the demo<span class="sr-only">: ${project.title}</span></a>` : ""}
      </div>
    </div>
  `;

  grid.appendChild(card);
}

/* ---------------------------------------------------------------------------
   GITHUB STARS — the live count for the featured repo, so it never goes
   stale. Cached for the session to stay far under the API's rate limit.
--------------------------------------------------------------------------- */
async function showStars(repo, el) {
  if (!el) return;
  const key = `stars:${repo}`;
  let count = sessionStorage.getItem(key);
  if (count === null) {
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}`);
      if (!response.ok) return;
      count = String((await response.json()).stargazers_count);
      sessionStorage.setItem(key, count);
    } catch {
      return; // offline or rate-limited: leave the pill hidden
    }
  }
  el.textContent = `★ ${count} on GitHub`; // the visible text is the accessible name
  el.hidden = false;
}
showStars("omarTBakr/notebookllm-minus", document.getElementById("stars"));

/* ---------------------------------------------------------------------------
   TYPEWRITER — a decorative second line under the static "AI / LLM Engineer".
   It is aria-hidden in the HTML, so screen readers skip it. It types each
   phrase once, then stops on the first one (moving content should not loop
   forever, WCAG 2.2.2).
--------------------------------------------------------------------------- */
const roles = [
  "Agentic RAG systems",
  "LLM evaluation & guardrails",
  "Arabic & English voice and OCR",
];

const typewriterEl = document.getElementById("typewriter");
let roleIndex = 0;   // which role we're on
let charIndex = 0;   // how many characters are shown
let deleting = false;
let shownCount = 0;  // phrases fully typed so far

function type() {
  const currentRole = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typewriterEl.textContent = currentRole.slice(0, charIndex);

  let delay = deleting ? 40 : 85;              // deleting is faster than typing
  if (!deleting && charIndex === currentRole.length) {
    if (++shownCount > roles.length) {         // back on the first phrase: stop
      typewriterEl.parentElement.classList.add("done");
      return;
    }
    delay = 1800;                              // pause when the phrase is complete
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length; // next phrase, loop around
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
   add "visible" so CSS fades it in.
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
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------------------------------------------------------------------------
   COUNT-UP STATS — numbers climb from 80% of data-count to it the first time
   the stats come into view, so a glance or a screenshot is never far off. data-decimals and data-suffix are optional. The HTML
   already holds the final value, so the page reads right without JS.
--------------------------------------------------------------------------- */
function format(el, value) {
  const decimals = Number(el.dataset.decimals || 0);
  const number = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return number + (el.dataset.suffix || "");
}

function animateCounter(el) {
  const target = Number(el.dataset.count);
  const durationMs = 1000;
  const from = target * 0.8;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / durationMs, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out
    el.textContent = format(el, from + (target - from) * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statsGrid = document.querySelector(".stats-grid");
if (statsGrid && !reducedMotion) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".stat-number").forEach(animateCounter);
          statsObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.3 }
  );
  statsObserver.observe(statsGrid);
}

/* ---------------------------------------------------------------------------
   THEME TOGGLE — dark (default) or light, saved in localStorage. The saved
   theme is applied by a tiny script in <head>, before the page paints.
--------------------------------------------------------------------------- */
const themeButton = document.querySelector(".theme-toggle");

function syncThemeButton() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  themeButton.setAttribute("aria-pressed", String(isLight));
}
syncThemeButton();

themeButton.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
  }
  syncThemeButton();
});

/* ---------------------------------------------------------------------------
   MOBILE MENU
--------------------------------------------------------------------------- */
const toggleButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  toggleButton.setAttribute("aria-expanded", String(open));
  toggleButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggleButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
