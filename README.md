# Sassy Culture Check

A culture diagnostic form that tells organisations whether their culture is alive and adapting — or quietly calcifying.

## Files

```
culture-check/
├── index.html    ← the form structure (4 pages)
├── styles.css    ← all visual styles
├── main.js       ← question logic, scoring, verdict
└── README.md     ← this file
```

## Deploy to GitHub Pages (step by step)

### Step 1 — Create a GitHub account
Go to https://github.com and sign up if you haven't already.

### Step 2 — Create a new repository
1. Click the **+** icon (top right) → **New repository**
2. Name it: `culture-check` (or anything you like)
3. Set it to **Public**
4. Do NOT initialise with a README (you already have one)
5. Click **Create repository**

### Step 3 — Upload your files
On the new (empty) repo page:
1. Click **uploading an existing file**
2. Drag and drop all three files: `index.html`, `styles.css`, `main.js`
3. Add a commit message like `initial upload`
4. Click **Commit changes**

### Step 4 — Enable GitHub Pages
1. Go to your repo's **Settings** tab
2. In the left sidebar click **Pages**
3. Under "Branch", select **main** and keep the folder as `/ (root)`
4. Click **Save**

### Step 5 — Get your live URL
GitHub will show a banner: *"Your site is live at..."*

Your URL will be:
```
https://YOUR-USERNAME.github.io/culture-check/
```

It takes 1–3 minutes to go live after enabling. Refresh the Pages settings tab to check.

---

## Deploy to Vercel (even faster — one click)

If you'd rather skip GitHub setup:
1. Go to https://vercel.com and sign up with Google or GitHub
2. Click **Add New → Project**
3. Drag your project folder directly into Vercel
4. Click **Deploy**

You'll get a live URL instantly, e.g. `https://culture-check.vercel.app`

---

## Customisation quick reference

| What to change | Where |
|---|---|
| Question copy | `main.js` → `QUESTIONS_PRIORITY` / `QUESTIONS_OTHER` |
| Verdict copy | `main.js` → `VERDICTS` |
| Score thresholds | `main.js` → `maxScore` values in `VERDICTS` |
| Brand colours | `styles.css` → `:root` comment block at top |
| Fonts | `index.html` → Google Fonts `<link>` tag |
| Stat (68%) | `index.html` → `.stat-block` section |
