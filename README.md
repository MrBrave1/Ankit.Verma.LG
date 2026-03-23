# Er. Ankit Verma — Resume Website

A professional, single-page resume website for **Er. Ankit Verma**, Mechanical & Launching Engineer.

## 🚀 How to Host on GitHub Pages

1. Create a new GitHub repository (e.g. `Curriculum-Vitae` or any name)
2. Upload all three files:
   - `index.html`
   - `style.css`
   - `main.js`
3. Go to **Settings → Pages**
4. Under **Source**, select `main` branch → `/ (root)` → Save
5. Your site will be live at: `https://<your-username>.github.io/<repo-name>/`

## 📁 Files

| File | Purpose |
|------|---------|
| `index.html` | Main page structure & content |
| `style.css` | All styles, colors, animations, responsive layout |
| `main.js` | Scroll animations, counters, dynamic content (equipment, skills, certs) |

## ✨ Features

- **Animated hero section** with stats counter
- **Scroll-reveal animations** on all sections
- **Interactive skill bars** with animated fill
- **Equipment grid** — dynamically rendered from JS data
- **Certifications list** — dynamically rendered
- **Responsive** — works on mobile, tablet, desktop
- **Sticky navigation** with smooth scroll
- **Zero dependencies** — pure HTML/CSS/JS, no npm needed

## 🎨 Updating Content

All resume data is in `main.js` at the top:
- `EQUIPMENT` — edit equipment categories and models
- `SKILLS` — update skill names and percentages
- `CERTS` — add/remove certifications

For experience, education, and summary text — edit directly in `index.html`.
