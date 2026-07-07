import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const form = document.getElementById("profile-form");
const statusEl = document.getElementById("status");
const submitBtn = document.getElementById("submit-btn");
const linksWrap = document.getElementById("links");
const addLinkBtn = document.getElementById("add-link");
const bio = form.bio;
const bioCount = document.getElementById("bio-count");

// live character counter for the bio
bio.addEventListener("input", () => { bioCount.textContent = bio.value.length; });

// let people add up to 5 links
addLinkBtn.addEventListener("click", () => {
  const rows = linksWrap.querySelectorAll(".link-row");
  if (rows.length >= 5) return;
  const row = document.createElement("div");
  row.className = "link-row";
  row.innerHTML =
    '<input type="url" class="link-input" placeholder="https://instagram.com/you" />' +
    '<button type="button" class="remove-link" aria-label="Remove link">×</button>';
  row.querySelector(".remove-link").addEventListener("click", () => row.remove());
  linksWrap.appendChild(row);
});

function setStatus(msg, kind) {
  statusEl.textContent = msg;
  statusEl.className = "status" + (kind ? " " + kind : "");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const links = [...linksWrap.querySelectorAll(".link-input")]
    .map((i) => i.value.trim())
    .filter(Boolean);

  if (!name) { setStatus("Please add a name.", "err"); return; }
  if (links.length === 0) { setStatus("Please add at least one link.", "err"); return; }

  submitBtn.disabled = true;
  setStatus("Sending…");

  try {
    await push(ref(db, "submissions"), {
      name: name.slice(0, 60),
      links: links.slice(0, 5),
      bio: bio.value.trim().slice(0, 300),
      rated: false,
      createdAt: serverTimestamp(),
    });

    form.reset();
    bioCount.textContent = "0";
    linksWrap.querySelectorAll(".link-row:not(:first-child)").forEach((r) => r.remove());
    setStatus("Submitted! 🎉 Keep watching to see if you get picked.", "ok");
  } catch (err) {
    console.error(err);
    setStatus("Something went wrong. Please try again.", "err");
  } finally {
    submitBtn.disabled = false;
  }
});
