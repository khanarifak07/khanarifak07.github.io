# Portfolio

A static site: plain HTML, CSS and JavaScript, with no build step.

```
index.html      all content, one commented block per section
css/style.css   styles; colours and font are variables at the top
js/main.js      theme toggle, mobile menu, scroll reveal
assets/         resume PDF
```

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Editing

- **Text and projects:** edit `index.html`. To add a project, copy an `<article class="card">` block.
- **Accent colour:** change `--accent` in `css/style.css`, once under `:root` (light) and twice for dark.
- **Resume:** replace `assets/Mohd-Arif-Khan-Resume.pdf`, keeping the file name.
- Search `index.html` for `TODO` to find the links that still need filling in.

## Deploy on GitHub Pages

1. Create a public repository on GitHub named `khanarifak07.github.io`.
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/khanarifak07/khanarifak07.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**, set the source to **Deploy from a branch**, and choose `main` and `/ (root)`.

The site appears at https://khanarifak07.github.io within a minute or two. With any other repository name it is served at `https://khanarifak07.github.io/<repo-name>/` instead.

## Deploy on Netlify

Go to https://app.netlify.com/drop and drag this folder onto the page. For automatic deploys on every push, choose **Add new site → Import an existing project**, pick the GitHub repository, and leave the build command empty with the publish directory set to `.`.
