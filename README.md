# yifanr.github.io

Static personal website (plain HTML/CSS/JS, no build step), styled after the al-folio academic theme.

## Edit

- `index.html`: bio, links, publications. Search for `TODO` to find placeholders.
- `assets/img/profile.jpg`: your photo (then update the `<img src>` in `index.html`).
- `assets/img/pubs/`: optional publication preview images.
- `cv.pdf`: put your CV here (the nav links to it).
- `assets/css/main.css`: colors and layout; change `--accent` to restyle.

## Preview locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (GitHub Pages)

```sh
git init -b main && git add -A && git commit -m "Initial site"
gh repo create yifanr.github.io --public --source . --push
```

GitHub serves the `main` branch at https://yifanr.github.io (enable it under Settings → Pages if needed).

## CV

LaTeX source is in `cv-src/` (based on [Academic-CV-Template](https://github.com/hanyixu/Academic-CV-Template), MIT). Rebuild and publish:

```sh
cd cv-src && tectonic -X compile --outdir build main.tex && cp build/main.pdf ../cv.pdf
```
