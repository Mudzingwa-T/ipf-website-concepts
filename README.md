# Investor Protection Fund — Website Design Concepts
### RFQ/IPF/01/2026 · Securities and Exchange Commission of Zimbabwe

Three switchable website design concepts (Home, About Us, Contact Us) on one link.

This version is built as a **single-file app** on purpose: all the page HTML lives
inside `server.js`, so the only folder is `public/` (one level deep). That makes it
upload to GitHub cleanly and deploy on Render without the "missing views" errors.

## Files
```
server.js          ← the whole app (all pages live here)
package.json       ← dependencies + start script
render.yaml        ← Render deploy settings
.gitignore
README.md
public/
  css/style.css    ← all styling + the 3 concept themes
  js/main.js       ← carousel + menu
  images/          ← logo + hero scenes (SVG)
```

## Run locally
Needs Node.js 18+ (nodejs.org).
```
npm install
npm start
```
Open http://localhost:3000

## Deploy on Render (browser only)

### 1. Put it on GitHub
- Create a public repo (e.g. `ipf-website-concepts`).
- **Add file → Upload files.**
- Drag in: `server.js`, `package.json`, `render.yaml`, `.gitignore`, `README.md`,
  and the **`public`** folder. (Only one folder to worry about now.)
- Commit.

### 2. Connect Render
- render.com → **New → Web Service** → pick the repo.
- Build Command: `npm install`
- Start Command: `npm start`
- Instance type: **Free**
- **Leave Root Directory EMPTY.**
- Create Web Service.

Render gives you a URL like `https://ipf-website-concepts.onrender.com` — that single
link shows all three designs. Use the switcher bar at the top of any page to compare.

## Notes
- No database; the contact form shows a demo confirmation.
- Free Render instances sleep after ~15 min idle; the first visit then takes ~30s to wake.
- Keep the site live through the 60-day bid validity.
