# Jamar Fordham — Portfolio

Personal portfolio site built with React + Vite.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

---

## Deploy to Vercel (Recommended)

### Option A: GitHub + Vercel (best for ongoing updates)

1. **Push to GitHub:**
   - Create a new repo on github.com (e.g. `jamar-portfolio`)
   - In VS Code terminal or any terminal:
     ```bash
     cd jamar-portfolio
     git init
     git add .
     git commit -m "Initial portfolio"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/jamar-portfolio.git
     git push -u origin main
     ```
   - Or use **GitHub Desktop**: File → Add Local Repository → select this folder → Publish

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "Add New Project"
   - Import your `jamar-portfolio` repo
   - Click "Deploy" — that's it!

3. **Connect your domain:**
   - In Vercel dashboard → your project → Settings → Domains
   - Add `jamarfordham.com`
   - Vercel gives you DNS records to add at your domain registrar
   - Update the nameservers or add the CNAME/A records they provide

### Option B: Drag & Drop (no GitHub needed)

1. Run `npm run build` in your terminal
2. Go to [vercel.com](https://vercel.com)
3. Drag the `dist/` folder onto the Vercel dashboard
4. Done! Connect your domain in Settings → Domains

---

## Deploy to Netlify (Alternative)

1. Run `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the `dist/` folder onto the page
4. Connect your domain in Domain Settings

---

## Making Updates

If using GitHub + Vercel:
1. Edit files in VS Code
2. Save, commit, and push to GitHub
3. Vercel auto-deploys in ~30 seconds

If using drag & drop:
1. Edit files
2. Run `npm run build`
3. Re-upload the `dist/` folder

---

## Project Structure

```
jamar-portfolio/
├── index.html          ← HTML entry point (SEO meta tags here)
├── package.json        ← Dependencies
├── vite.config.js      ← Build config
├── vercel.json         ← Vercel routing
├── public/
│   └── favicon.svg     ← JF monogram favicon
└── src/
    ├── main.jsx        ← React mount point
    └── Portfolio.jsx   ← Your entire portfolio
```
