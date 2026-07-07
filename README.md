# Profile Rater

A tiny, free site for a live "rate my profile" segment.

- **`index.html`** — the form viewers fill in (name, links, short bio).
- **`admin.html`** — the streamer's live panel. New submissions appear **instantly**,
  newest first. Mark them "Rated" or delete them as she goes.

Everything is static HTML/CSS/JS, so it runs on **GitHub Pages** with no server.
Submissions are stored in **Firebase Realtime Database** (free tier).

---

## 1. Set up Firebase (~5 min, free)

1. Go to <https://console.firebase.google.com> → **Add project**. Name it anything,
   skip Analytics.
2. On the project home click the **`</>` (Web)** icon → register a web app.
3. Copy the `firebaseConfig` values it shows you into **`js/firebase-config.js`**
   (replace every `PASTE_...`).
4. Left menu → **Build → Realtime Database → Create Database**. Pick a location,
   choose **Start in test mode**, Enable.
5. Copy the database URL (e.g. `https://your-project-default-rtdb.firebaseio.com`)
   into `databaseURL` in `js/firebase-config.js`.
6. Set the panel password: change `ADMIN_PASSWORD` at the bottom of
   `js/firebase-config.js` to whatever you like.

### Lock down the database (do this before going live)
Test mode lets anyone read/write for 30 days. Replace it with the included rules:

- Firebase console → **Realtime Database → Rules** tab → paste the contents of
  **`database.rules.json`** → **Publish**.

These rules allow anyone to submit (needed for the public form) but validate the
data shape and cap field lengths so it can't be abused with junk.

> Note: the panel password lives in public code, so it's light protection, not
> real security — fine for a fun live segment. If you ever want proper login,
> ask and we can add Firebase Authentication.

---

## 2. Test locally

Because the pages use JS modules, open them through a local server (not by
double-clicking the file). From this folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000/index.html> (form) and
<http://localhost:8000/admin.html> (panel). Submit on one, watch it appear on the other.

---

## 3. Publish on GitHub Pages

1. Create a new repo on GitHub and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Profile rater site"
   git branch -M main
   git remote add origin https://github.com/YOURNAME/profile-rater.git
   git push -u origin main
   ```
2. On GitHub: repo **Settings → Pages** → Source: **Deploy from a branch** →
   Branch: **main** / **/ (root)** → Save.
3. After a minute your site is live at:
   - Form:  `https://YOURNAME.github.io/profile-rater/`
   - Panel: `https://YOURNAME.github.io/profile-rater/admin.html`

Share the **form** link with viewers. Keep the **admin** link for the streamer.

---

## Everyday use during a stream

- Viewers open the form link, submit their profile.
- Streamer opens the admin link, types the password, and profiles stream in live.
- Click **✓ Rated** after rating each one (toggle **Hide rated** to keep the list clean).
- **Clear rated** removes the ones she's finished with.
