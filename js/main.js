/* ==========================================================================
   main.js — the projects + all the interactive behavior.
   Experience, Skills and About are plain HTML in index.html; every project,
   big or small, is generated from the list below.
   ========================================================================== */

/* ---------------------------------------------------------------------------
   PROJECTS — the part you edit most often. The order here is the order shown.
   level:       1 = large block, 2 = card, 3 = small card. Change the number to
                move a project.
   impact:      one line with the result, shown first in bold
   description: levels 1 and 2 only; 25–70 words, outcome first
   tags:        levels 1 and 2 only
   image:       a file in img/ (16:9, about 1000px wide). Level 3 may use
                imageText instead: a word shown on a plain tile
   proof:       level 1 only: [number, label, small note]
   demo:        a video in demos/; it plays in a window on the page
   demoNote:    a line under the video
--------------------------------------------------------------------------- */
const projects = [
  {
    level: 1,
    id: "notebookllm-minus",
    title: "NotebookLLM-minus",
    badge: "Solo · open source · MIT",
    stars: "omarTBakr/notebookllm-minus",
    impact: "Cited answers over your PDFs, sheets and videos: an open-source NotebookLM alternative, shipped over twelve releases.",
    description:
      "Every answer streams in with citations that open the exact page, row or video moment. " +
      "An agent plans the question, reranks with a cross-encoder and searches the web only " +
      "when your sources fall short. Guardrails screen the answer as it streams. Arabic scans " +
      "are read by the best of ten OCR engines I benchmarked (0.172 WER), you can talk to it " +
      "in Arabic or English, and Studio turns sources into cited slide decks, infographics " +
      "and quizzes.",
    proof: [
      ["61%", "right on FinanceBench", "150 questions, Claude Haiku 5.5; local Gemma 4: 38%"],
      ["79 s", "to ingest 274 PDF pages", "was 520 s"],
      ["~70 → ~5", "model calls per slide deck", "document digests"],
      ["2×", "the browsing traffic with 4 copies", "local Kubernetes cluster, 600 simulated users"],
    ],
    tags: ["Agentic RAG", "FastAPI", "pgvector · Qdrant", "Ragas · Langfuse", "Docker · AWS EC2", "Kubernetes (local)", "Hugging Face"],
    image: "img/notebookllm-3d.webp",
    imageAlt: "PDF, spreadsheet, slides, picture, video and web sources flow into an open notebook; a slide deck, mind map, quiz, infographic, voice and a cited answer come out",
    github: "https://github.com/omarTBakr/notebookllm-minus",
    demo: "demos/notebookllm-minus.mp4",
    demoLabel: "Watch the walkthrough",
    demoNote: "Six minutes, no sound.",
    links: [["Releases", "https://github.com/omarTBakr/notebookllm-minus/releases"]],
  },
  {
    level: 1,
    id: "legal-review-agent",
    title: "Legal Review Agent",
    badge: "Final internship project · D-HUB",
    impact: "Reads a contract, lists the risks, and quotes the clause behind each one.",
    description:
      "The model points at numbered sentences and code copies the words, so it can't invent a " +
      "quote. A second look reads the clauses it skipped, and it pauses for a person when a " +
      "fact is missing. You can ask about all your contracts, typed or spoken, and get answers " +
      "with page numbers.",
    proof: [
      ["70.3%", "of the risky passages lawyers marked", "was 22.6% at first"],
      ["99.9%", "of quotes verified in the contract", "copied by code"],
      ["460", "held-out contracts, scored once", "CUAD, tuned on 50 others"],
      ["1,100+", "tests", "run on every push"],
    ],
    tags: ["AI Agents", "RAG", "Temporal", "FastAPI", "pgvector", "LLM Evaluation"],
    image: "img/legal-review.webp",
    imageAlt: "A contract page with one clause highlighted, beside the high risk the agent reported for it",
    github: "https://github.com/omarTBakr/legal-review-agent",
    demo: "demos/legal-review-agent.mp4?v=2",
    demoNote: "Recorded on an earlier version, before the new chat and search. It has sound.",
  },
  {
    level: 2,
    title: "Inbox Memory Agent",
    impact: "Reads Gmail, writes the replies, and waits for your approval.",
    description:
      "A LangGraph agent on a local model that drafts replies and offers times that are free in " +
      "Google Calendar. Nothing is sent until you tap Send. Your corrections become memory, so " +
      "the next similar email is handled better.",
    tags: ["LangGraph", "Long-Term Memory", "pgvector", "Ollama"],
    image: "img/inbox-agent-3d.webp",
    github: "https://github.com/omarTBakr/inbox-memory-agent",
    demo: "demos/inbox-memory-agent.mp4",
  },
  {
    level: 2,
    title: "Volleyball Group Activity Recognition",
    impact: "88.3% accuracy, beating the CVPR 2016 paper's 81.9%.",
    description:
      "Reproduced the paper's model in PyTorch on 4,830 video clips and tested it one part at a " +
      "time: splitting the teams gave +11.9 points, and attention between players the best run.",
    tags: ["PyTorch", "ResNet-50", "LSTM", "Attention", "Multi-GPU"],
    image: "img/volleyball-3d.webp",
    github: "https://github.com/omarTBakr/Volleyball-Group-Activity-Recognition",
  },
  {
    level: 2,
    title: "Basir",
    status: "In progress",
    impact: "A camera that remembers where it saw your things.",
    description:
      "Ask where something is, in Arabic or English, and it guides you back to it. The geometry " +
      "and object memory run on recorded scenes; tests on real phone recordings are next. The " +
      "robot is designed in Blender, not built yet.",
    tags: ["Computer Vision", "3D Mapping", "PyTorch", "Voice"],
    image: "img/basir-robot.webp",
    github: "https://github.com/omarTBakr/Basir",
  },
  {
    level: 3,
    title: "Credit Card Fraud Detection",
    impact: "XGBoost: F1 0.89 and ROC-AUC 0.98 on 285K transactions, under 0.2% of them fraud.",
    image: "img/fraud-3d.webp",
    github: "https://github.com/omarTBakr/ML-Projects/tree/main/Credit%20Card%20Fraud%20Detection",
  },
  {
    level: 3,
    title: "NYC Taxi Trip Duration",
    impact: "R² 71.6% on 224,734 held-out trips, from 55 engineered features.",
    image: "img/nyc-taxi-3d.webp",
    github: "https://github.com/omarTBakr/ML-Projects/tree/main/New%20York%20City%20Taxi%20Trip%20Duration",
  },
  {
    level: 3,
    title: "Tech Job Market Analysis",
    impact: "700,000+ job postings from five countries, analyzed in PostgreSQL.",
    imageText: "SQL",
    github: "https://github.com/omarTBakr/Tech-job-market-analysis-using-PostgreSQL",
  },
];

/* ---------------------------------------------------------------------------
   RENDER THE PROJECTS
   One rule everywhere: a project with a demo opens the demo when you click it,
   and a project without one opens GitHub. "View on GitHub" always goes there.
   The title is the one real link; a CSS ::after stretches it over the whole
   card, so the card is clickable, keyboard-reachable and announced as a link,
   and inner links still work.
   Demo links are ordinary links to the video, so they work without this script
   and with "open in a new tab"; a plain click opens the player instead.
--------------------------------------------------------------------------- */
const demoAttributes = (p) =>
  `href="${p.demo}" data-demo data-title="${p.title}" data-note="${p.demoNote ?? ""}"`;

const titleLink = (p) =>
  p.demo
    ? `<a class="card-link" ${demoAttributes(p)}>${p.title}<span class="sr-only">: play the demo</span></a>`
    : `<a class="card-link" href="${p.github}" target="_blank" rel="noopener">${p.title}</a>`;

const githubLink = (p) =>
  `<a href="${p.github}" target="_blank" rel="noopener">View on GitHub<span class="sr-only">: ${p.title}</span></a>`;

const demoLink = (p) =>
  p.demo ? `<a ${demoAttributes(p)}>${p.demoLabel ?? "Watch the demo"}<span class="sr-only">: ${p.title}</span></a>` : "";

// Part of the card's click area, so it is a picture of a button, not a second link
const playLabel = (p) =>
  p.demo ? `<span class="play-label" aria-hidden="true">▶<span class="play-text"> ${p.demoLabel ?? "Watch the demo"}</span></span>` : "";

const tagList = (p) => `<ul class="tags">${p.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>`;

const image = (p) => `<img src="${p.image}" alt="${p.imageAlt ?? ""}" loading="lazy" decoding="async">`;

const templates = {
  1: (p) => `
    <div class="featured-media">${image(p)}${playLabel(p)}</div>
    <div class="featured-body">
      <div class="project-heading">
        <h3>${titleLink(p)}</h3>
        <span class="badge">${p.badge}</span>
        ${p.stars ? `<a class="badge badge-outline" data-stars="${p.stars}" href="https://github.com/${p.stars}" target="_blank" rel="noopener" hidden></a>` : ""}
      </div>
      <p class="impact">${p.impact}</p>
      <p class="desc">${p.description}</p>
    </div>
    <div class="featured-facts">
      <ul class="proof">
        ${p.proof.map(([number, label, note]) => `<li><strong>${number}</strong> ${label} <span class="note">${note}</span></li>`).join("")}
      </ul>
      ${tagList(p)}
      <div class="project-links">
        ${githubLink(p)} ${demoLink(p)}
        ${(p.links ?? []).map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${label}<span class="sr-only">: ${p.title}</span></a>`).join("")}
      </div>
    </div>`,
  2: (p) => `
    <div class="project-image">${image(p)}${playLabel(p)}</div>
    <div class="project-body">
      <div class="project-heading">
        <h3>${titleLink(p)}</h3>
        ${p.status ? `<span class="badge">${p.status}</span>` : ""}
      </div>
      <p class="impact">${p.impact}</p>
      <p class="desc">${p.description}</p>
      ${tagList(p)}
      <div class="project-links">${githubLink(p)} ${demoLink(p)}</div>
    </div>`,
  3: (p) => `
    <div class="project-image">${p.image ? image(p) : `<span class="image-text" aria-hidden="true">${p.imageText}</span>`}</div>
    <div class="project-body">
      <h3>${titleLink(p)}</h3>
      <p>${p.impact}</p>
    </div>`,
};
const classes = { 1: "featured", 2: "project-card", 3: "project-card small-card" };

for (const project of projects) {
  const element = document.createElement("article");
  element.className = `${classes[project.level]} reveal`;
  if (project.id) element.id = project.id;
  element.innerHTML = templates[project.level](project);
  document.getElementById(`projects-${project.level}`).appendChild(element);
}

/* ---------------------------------------------------------------------------
   DEMO PLAYER — a <dialog> with one video. The file is requested only when
   somebody opens it, and dropped again when they close it. The browser gives
   us Escape, focus trapping and focus return for free.
--------------------------------------------------------------------------- */
const player = document.getElementById("player");
const playerVideo = player.querySelector("video");

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-demo]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  player.querySelector("h2").textContent = link.dataset.title;
  player.querySelector(".player-note").textContent = link.dataset.note;
  playerVideo.src = link.href;
  player.showModal();
  playerVideo.play().catch(() => {}); // autoplay refused: the controls are there
});
player.querySelector(".player-close").addEventListener("click", () => player.close());
player.addEventListener("click", (event) => {
  if (event.target === player) player.close(); // a click on the backdrop
});
player.addEventListener("close", () => {
  playerVideo.pause();
  playerVideo.removeAttribute("src");
  playerVideo.load();
});

/* ---------------------------------------------------------------------------
   GITHUB STARS — the live count for a repo with `stars` set, so it never goes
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
document.querySelectorAll("[data-stars]").forEach((el) => showStars(el.dataset.stars, el));

// Respect users who turned off animations in their OS settings
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------------------
   SCROLL REVEAL — when an element with class "reveal" enters the screen,
   add "visible" so CSS fades it in.
--------------------------------------------------------------------------- */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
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
