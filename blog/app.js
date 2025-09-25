/*
  HOW TO ADD/EDIT PAPERS
  ---------------------------------
  1) Each paper is an object in the `posts` array with:
     - title: string (required)
     - date: string in ISO format YYYY-MM-DD (required)
     - url: link to the paper or post (optional)
     - summary: short one-liner (optional)

  2) Add a new paper by inserting a new object at the bottom of the array.
     The renderer sorts by date DESC so the newest always appears first.

  3) You can remove any fields you don't need; the UI adapts gracefully.

  4) If you prefer to hand-write HTML instead of JS, you CAN delete this file
     and hard-code items into index.html—this JS approach just keeps things tidy.
*/

/** @type {{ title: string; date: string; url?: string; summary?: string }[]} */
const posts = [
  {
    title: "Real-Time Action Chunking with Large Models",
    date: "2025-06-09",
    url: "https://example.com/paper/rtac",
    summary: "System for real-time VLA precision and speed under high latency.",
  },
  {
    title: "VLAs that Train Fast, Run Fast, and Generalize Better",
    date: "2025-05-28",
    url: "https://example.com/paper/vla-fast",
    summary:
      "Method to train vision-language-action models with strong priors.",
  },
  {
    title: "π0.5: a VLA with Open-World Generalization",
    date: "2025-04-22",
    url: "https://example.com/paper/pi-0-5",
  },
  {
    title: "Teaching Robots to Listen and Think Harder",
    date: "2025-02-26",
    url: "https://example.com/paper/listen-think",
  },
  {
    title: "Open Sourcing π0",
    date: "2025-02-04",
    url: "https://example.com/paper/open-source-pi0",
  },
  {
    title: "FAST: Efficient Robot Action Tokenization",
    date: "2025-01-16",
  },
  {
    title: "π0: Our First Generalist Policy",
    date: "2024-10-31",
  },
];

// ---- Rendering logic ----

/**
 * Converts ISO date (YYYY-MM-DD) into a succinct readable label.
 * Adjust locale or options below to your preference.
 */
function formatDateLabel(isoDate) {
  const d = new Date(isoDate);
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Creates a single timeline entry element for a given post.
 */
function createEntry(post) {
  const li = document.createElement("li");
  li.className = "entry";
  // Simplified: no separate bullet element; rely on default list styling

  const content = document.createElement("div");
  const title = document.createElement("div");
  title.className = "title";

  if (post.url) {
    const a = document.createElement("a");
    a.href = post.url;
    a.textContent = post.title;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    title.appendChild(a);
  } else {
    // Link to generated per-paper page if no external URL is set
    const a = document.createElement("a");
    a.href = `posts/${slugify(post.title)}.html`;
    a.textContent = post.title;
    title.appendChild(a);
  }
  content.appendChild(title);

  if (post.summary) {
    const summary = document.createElement("div");
    summary.className = "summary";
    summary.textContent = post.summary;
    content.appendChild(summary);
  }

  li.appendChild(content);

  const date = document.createElement("div");
  date.className = "date";
  date.textContent = formatDateLabel(post.date);
  li.appendChild(date);

  return li;
}

/**
 * Renders the full list to the UL#timeline
 */
function renderTimeline(postList) {
  const container = document.getElementById("timeline");
  if (!container) return;

  // Sort newest first
  const sorted = [...postList].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  container.innerHTML = "";
  for (const p of sorted) {
    container.appendChild(createEntry(p));
  }
}

// Initialize on load
window.addEventListener("DOMContentLoaded", () => {
  renderTimeline(posts);
});

// Utility: very small slugifier to name per-paper pages
function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
