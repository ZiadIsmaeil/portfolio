# Ziad Beyaly — portfolio

Static site. One page, one stylesheet, one script. No build step, no dependencies.

    index-off.html        the page
    assets/css/style.css
    assets/js/app.js      hero canvas, timeline, skill graph, reveals, nav
    assets/cv/            the CV the download buttons point at
    assets/img/           social preview image

## Preview locally

    python3 -m http.server 8000
    # http://localhost:8000/index-off.html

## Publishing (GitHub Pages)

The file is named `index-off.html` on purpose, so nothing is served while the site is unpublished.
To publish: rename it to `index.html`, then set Settings → Pages → Source to `main` / root.
