import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue, update, remove }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, ADMIN_PASSWORD } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ---- Password gate ---------------------------------------------------------
const gate = document.getElementById("gate");
const gateForm = document.getElementById("gate-form");
const gateInput = document.getElementById("gate-input");
const gateError = document.getElementById("gate-error");
const panel = document.getElementById("panel");

const SESSION_KEY = "pr_admin_ok";

function openPanel() {
  gate.classList.add("hidden");
  panel.classList.remove("hidden");
  start();
}

if (sessionStorage.getItem(SESSION_KEY) === "1") {
  openPanel();
}

gateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (gateInput.value === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "1");
    openPanel();
  } else {
    gateError.textContent = "Wrong password.";
    gateInput.value = "";
  }
});

// ---- Panel -----------------------------------------------------------------
const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");
const hideRated = document.getElementById("hide-rated");
const clearRatedBtn = document.getElementById("clear-rated");

let cache = {}; // id -> submission

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); }
  catch { return url; }
}

// map a link's host to a friendly icon + label
function platform(url) {
  const h = hostOf(url).toLowerCase();
  if (h.includes("tiktok")) return { ico: "🎵", label: "TikTok" };
  if (h.includes("instagram")) return { ico: "📸", label: "Instagram" };
  if (h.includes("youtu")) return { ico: "▶️", label: "YouTube" };
  if (h.includes("twitch")) return { ico: "🎮", label: "Twitch" };
  if (h.includes("twitter") || h === "x.com") return { ico: "🐦", label: "X" };
  if (h.includes("snapchat")) return { ico: "👻", label: "Snapchat" };
  if (h.includes("discord")) return { ico: "💬", label: "Discord" };
  if (h.includes("spotify")) return { ico: "🎧", label: "Spotify" };
  if (h.includes("onlyfans")) return { ico: "🔒", label: "OnlyFans" };
  return { ico: "🔗", label: h || "link" };
}

// deterministic gradient + initials for each person's avatar
function avatarFor(name) {
  const n = (name || "?").trim();
  let hash = 0;
  for (let i = 0; i < n.length; i++) hash = (hash * 31 + n.charCodeAt(i)) >>> 0;
  const hue = hash % 360;
  const initials = n.replace(/[@\s]/g, "").slice(0, 2).toUpperCase() || "?";
  const bg = `linear-gradient(135deg, hsl(${hue} 80% 60%), hsl(${(hue + 55) % 360} 80% 52%))`;
  return { bg, initials };
}

function timeAgo(ts) {
  if (!ts) return "";
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return s + "s ago";
  const m = Math.floor(s / 60);
  if (m < 60) return m + "m ago";
  return Math.floor(m / 60) + "h ago";
}

function render() {
  const entries = Object.entries(cache)
    .sort((a, b) => (b[1].createdAt || 0) - (a[1].createdAt || 0));

  const visible = entries.filter(([, s]) => !(hideRated.checked && s.rated));
  countEl.textContent = entries.filter(([, s]) => !s.rated).length + " new";
  emptyEl.style.display = visible.length ? "none" : "block";

  listEl.innerHTML = visible.map(([id, s]) => {
    const links = (s.links || []).map((u) => {
      const p = platform(u);
      return `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="link"><span class="ico">${p.ico}</span>${esc(p.label)}</a>`;
    }).join("");
    const av = avatarFor(s.name);
    return `
      <article class="sub-card ${s.rated ? "rated" : ""}" data-id="${id}">
        <div class="sub-body">
          <div class="avatar" style="background:${av.bg}">${esc(av.initials)}</div>
          <div class="sub-main">
            <div class="sub-name">${esc(s.name)}</div>
            ${s.bio ? `<div class="sub-bio">${esc(s.bio)}</div>` : ""}
            <div class="sub-links">${links}</div>
            <div class="sub-time">${timeAgo(s.createdAt)}</div>
          </div>
        </div>
        <div class="sub-actions">
          <button class="rate-btn" data-act="rate">${s.rated ? "↩ Undo" : "✓ Rated"}</button>
          <button class="del-btn" data-act="del">Delete</button>
        </div>
      </article>`;
  }).join("");
}

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = btn.closest(".sub-card").dataset.id;
  if (btn.dataset.act === "rate") {
    update(ref(db, "submissions/" + id), { rated: !cache[id].rated });
  } else if (btn.dataset.act === "del") {
    if (confirm("Delete this submission?")) remove(ref(db, "submissions/" + id));
  }
});

hideRated.addEventListener("change", render);

clearRatedBtn.addEventListener("click", () => {
  const rated = Object.entries(cache).filter(([, s]) => s.rated);
  if (rated.length === 0) return;
  if (!confirm(`Delete ${rated.length} rated submission(s)?`)) return;
  rated.forEach(([id]) => remove(ref(db, "submissions/" + id)));
});

function start() {
  onValue(ref(db, "submissions"), (snap) => {
    cache = snap.val() || {};
    render();
  });
}
