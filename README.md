# Ziad Beyaly | portfolio

A static portfolio site. No build step, no server, no dependencies beyond the Google Fonts CDN.
Open `index.html` straight from the folder and it works.

## Files

```
index.html                 the page
assets/css/style.css       all styles
assets/js/app.js           interactions: hero canvas, reveal, timeline, skill graph
assets/cv/Ziad_Beyaly_CV.pdf
.nojekyll                  tells GitHub Pages to serve the files as they are
```

## Publish on GitHub Pages (account ZiadIsmaeil)

Two ways. The first needs no terminal.

### A. Upload in the browser

1. Go to github.com/new. Repository name: `portfolio`. Set it to **Public**. Create repository.
2. On the empty repo page click **uploading an existing file**.
3. Drag in everything from inside this folder (`index.html`, the `assets` folder, `.nojekyll`). Do not drag the folder itself, drag its contents, so `index.html` sits at the top level of the repo.
4. Commit changes.
5. In the repo: **Settings → Pages**. Under "Build and deployment", Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**. Save.
6. Wait 1 to 2 minutes. The site is at `https://ziadismaeil.github.io/portfolio/`.

### B. From the terminal

```bash
cd path/to/portfolio
git init -b main
git add .
git commit -m "portfolio site"
git remote add origin https://github.com/ZiadIsmaeil/portfolio.git
git push -u origin main
```

Then set **Settings → Pages → Deploy from a branch → main → / (root)**.

## Notes

- Any change pushed to `main` republishes the site in about a minute.
- To use a custom domain later: **Settings → Pages → Custom domain**, and add the DNS records GitHub shows.
- The CV link points at `assets/cv/Ziad_Beyaly_CV.pdf`. Replace that file with a newer CV and keep the same name, or change both links in `index.html`.
- The Nazra repository is private, so the site links to the GitHub profile and offers a walkthrough instead.
