# GitHub Pages Deployment Guide

## Setup Instructions

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and create a new repository named `shree-ji-ventures` (or any name you prefer).
2. Note your GitHub username and repository name.

### Step 2: Update Configuration

#### Option A: Deploy to Project Repository
If deploying to a project repository (e.g., `github.com/username/shree-ji-ventures`):

1. Open `vite.config.js`
2. Change `base: '/'` to `base: '/shree-ji-ventures/'`
3. Open `package.json`
4. Update `homepage` field:
   ```json
   "homepage": "https://yourusername.github.io/shree-ji-ventures"
   ```

#### Option B: Deploy to Personal/Organization Site
If deploying to `username.github.io` repository:
- Keep `base: '/'` in `vite.config.js`
- Update `homepage` to `"https://yourusername.github.io"`

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Initialize Git & Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Shree Ji Ventures website"
git branch -M main
git remote add origin https://github.com/yourusername/shree-ji-ventures.git
git push -u origin main
```

Replace:
- `yourusername` with your GitHub username
- `shree-ji-ventures` with your repository name (if different)

### Step 5: Deploy to GitHub Pages

```bash
npm run deploy
```

This will:
1. Build the production version
2. Deploy the `dist` folder to the `gh-pages` branch

### Step 6: Enable GitHub Pages

1. Go to your repository settings on GitHub
2. Navigate to **Pages** section (under Code and automation)
3. Under "Build and deployment":
   - **Source**: Select "Deploy from a branch"
   - **Branch**: Select `gh-pages` and `/root` folder
4. Save and wait for the deployment to complete (usually 1-2 minutes)

### Step 7: Access Your Site

Your site will be available at:
- **Project repository**: `https://yourusername.github.io/shree-ji-ventures`
- **Personal site**: `https://yourusername.github.io`

---

## Troubleshooting

### Assets not loading?
- Ensure `base` in `vite.config.js` matches your deployment path
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)

### Blank page?
- Check browser console for errors (F12)
- Verify GitHub Pages is enabled in repository settings

### Deploy script fails?
```bash
npm install --save-dev gh-pages
npm run deploy
```

---

## Ongoing Updates

To update your live site after making changes:

```bash
git add .
git commit -m "Your commit message"
git push origin main
npm run deploy
```

Or combine in one command:
```bash
git add . && git commit -m "Update" && git push && npm run deploy
```
