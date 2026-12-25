# Portfolio

A Next.js site (App Router, TypeScript) with animations from [Motion](https://motion.dev). It builds to plain static files, so it can be hosted free anywhere.

```
src/data/site.ts      all the content: text, skills, projects, timeline, links
src/app/globals.css   all the styles; colours are variables at the top
src/app/page.tsx      the order of the sections
src/components/       one file per section; DevTools.tsx is the toolbar, Phone.tsx the phone frame
public/               resume PDF
```

## The idea

The page behaves like a Flutter app started with `flutter run`. A toolbar at the bottom offers the same commands, on the same keys:

- `r` hot reload: switches between the light (drafting paper) and dark (blueprint) themes
- `p` debug paint: outlines the "widgets" on the page and labels them
- `P` performance overlay: a live graph of real frame times

The phone in the hero is a working launcher (its icons link to the projects, resume and contact details), skills are written as a `pubspec.yaml` file, and the experience section is laid out like a `Stepper`.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000. The page reloads as you edit.

If `npm install` fails with a message about root-owned files in the cache, run the command it prints (`sudo chown -R 501:20 ~/.npm`) once and try again.

To check the exact files that will be deployed:

```
npm run build
npm run preview
```

## Editing

- **Content:** everything is in `src/data/site.ts`. To add a project, copy one entry in `projects`.
- **Colours:** change `--accent` and `--accent-2` in `src/app/globals.css`, under `:root` (light) and `[data-theme="dark"]`.
- **Resume:** replace `public/Mohd-Arif-Khan-Resume.pdf`, keeping the file name.
- Search `src/data/site.ts` for `TODO` to find the links that still need filling in.

## Deploy on GitHub Pages

A workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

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
3. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.

The site appears at https://khanarifak07.github.io once the workflow finishes.

With any other repository name the site is served from `/<repo-name>/`, so the build needs to know: in `deploy.yml`, add `env: { BASE_PATH: /<repo-name> }` to the `npm run build` step.

## Deploy on Netlify

Choose **Add new site → Import an existing project**, pick the GitHub repository, and set the build command to `npm run build` and the publish directory to `out`.
