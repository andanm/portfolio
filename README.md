# Andan M — Personal Portfolio

A single-page portfolio for **Andan M** — GTM Strategy | Revenue Planning | Sales Compensation Strategy & Governance | Revenue Operations.

Plain HTML, CSS and JavaScript. It has no build step, framework, database or paid dependencies, and it runs on **GitHub Pages for free**.

---

## Folder structure

```
andan-portfolio/
├── index.html                 ← all page content and the case-study text (<template> blocks)
├── css/style.css              ← all styling (design tokens at the top)
├── js/config.js               ← ★ links: LinkedIn, email, resume — edit here
├── js/script.js               ← navigation, mobile menu, animations, case-study panel
├── assets/
│   ├── icons/favicon.svg      ← favicon (placeholder "AM" mark)
│   ├── images/                ← optional images
│   └── documents/             ← put your resume PDF here
├── README.md
└── .nojekyll                  ← tells GitHub Pages to serve files as-is
```

## Placeholders to fill in

All contact links are in **`js/config.js`**:

| Setting     | Current value                              | What happens if empty |
|-------------|--------------------------------------------|-----------------------|
| `linkedin`  | `https://www.linkedin.com/in/andan-m/`     | Button hidden         |
| `email`     | `""` (**placeholder**)                     | "Email Me" button hidden |
| `resumeUrl` | `""` (**placeholder**)                     | "Download Resume" buttons hidden |

To add your resume, copy the PDF into `assets/documents/`, for example `Andan_M_Resume.pdf`. Then set
`resumeUrl: "assets/documents/Andan_M_Resume.pdf"`.

## Preview locally

Double-click `index.html` to open it in a browser. Or, from this folder, run:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## Deploy to GitHub Pages (step by step)

Your site address will be: **`https://USERNAME.github.io/REPOSITORY-NAME/`**
For example, with the repository name `andan-portfolio`, the address is `https://USERNAME.github.io/andan-portfolio/`.

> **Already have a site at `USERNAME.github.io`?** Keep it. Give this project its **own** repository name, such as `andan-portfolio` or `portfolio`. It then lives at `USERNAME.github.io/andan-portfolio/` and doesn't replace your existing site.

### 1. Create the repository
1. Sign in at <https://github.com>.
2. Click **+** (top right) → **New repository**.
3. Repository name: `andan-portfolio`.
4. Visibility: **Public**. GitHub Pages is free for public repositories.
5. Leave "Add a README" **unchecked**, because this project already has one.
6. Click **Create repository**.

### 2a. Upload with Git (recommended)
Install Git from <https://git-scm.com> if you don't have it. Open a terminal **inside the `andan-portfolio` folder** and run:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/andan-portfolio.git
git push -u origin main
```

Replace `USERNAME` with your GitHub username. When Git asks for a password, use a **Personal Access Token**, not your GitHub password. To create one, go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token, and tick the `repo` scope. If you use GitHub Desktop or have signed in before, Git may not prompt you at all.

### 2b. Or upload in the browser (no Git needed)
1. Open the new, empty repository and click **uploading an existing file**.
2. Drag in **everything inside** the `andan-portfolio` folder: `index.html`, `css`, `js`, `assets`, `README.md`.
3. Click **Commit changes**.
4. `.nojekyll` is a hidden file and may not be dragged across. If so, click **Add file → Create new file**, name it `.nojekyll`, leave it empty, and commit.

### 3. Turn on GitHub Pages
1. In the repository, go to **Settings → Pages** (left sidebar).
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
4. Wait 1–2 minutes and refresh the page. A banner shows **"Your site is live at …"**.

### 4. Open your site
Go to `https://USERNAME.github.io/andan-portfolio/`. Each case study also has its own link, for example
`https://USERNAME.github.io/andan-portfolio/#cs-inmobi`.

You can follow each deployment under the repository's **Actions** tab. A green tick means it's published.

---

## Updating the site later

**With Git:**
```bash
# edit files, then:
git add .
git commit -m "Update experience section"
git push
```

**In the browser:** open the file on GitHub, click the ✏️ pencil icon, edit it, then **Commit changes**.

GitHub Pages republishes automatically, usually within 1–2 minutes. If you don't see your change, hard-refresh with Ctrl/Cmd + Shift + R.

### Where to edit what
| Change | File |
|--------|------|
| LinkedIn / email / resume links | `js/config.js` |
| Any text, roles, projects | `index.html` |
| Case-study details | `index.html` → `<template id="cs-…">` blocks near the bottom |
| Colours, fonts, spacing | `css/style.css` → `:root` tokens at the top |
| Accent colour | `--accent` in `css/style.css` |
| Hero ring labels | `labels` array in `js/script.js` (`buildOrbit`) |

### Adding a new case study
1. Copy an existing `<template id="cs-…">` block in `index.html` and give it a new id, such as `cs-new`.
2. Add a card with a button: `<button class="btn btn-link" data-case="cs-new">View Case Study →</button>`.
The panel, the Previous/Next buttons and the deep link work automatically.

## Optional: custom domain
The site works without buying a domain. If you buy one later, go to **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.
