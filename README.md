# Accentuate website

Static homepage for Accentuate: plain HTML, CSS and JavaScript with no framework and no build step.

```
public/
  index.html   page markup
  styles.css   all styles (light and dark mode)
  main.js      scroll animations and the clickable modules board
  favicon.svg
vercel.json    tells Vercel to serve /public
```

## Run it locally

```
npx serve public
```

Then open http://localhost:3000. (Any static server works, e.g. `python3 -m http.server -d public`.)

## Deploy to Vercel

**Option A: from GitHub (recommended, redeploys on every push)**
1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**. Leave build command empty. Output directory is set by `vercel.json`.
4. Deploy, then add the custom domain under **Settings → Domains**.

**Option B: Vercel CLI**
```
npm i -g vercel
vercel        # preview deployment
vercel --prod # production
```

## Editing content

- Client names: `names` array near the top of the clients section in `main.js`.
- Module descriptions: `flow` and `about` in `main.js`.
- Colours: the CSS variables at the top of `styles.css` (`--accent`, `--ink`, `--bg`, `--band`).

## Still to do before launch

- Replace client names with the real logo files (put them in `public/logos/`).
- Swap the placeholder "A" badge for Accentuate's real logo.
- Confirm brand colours and the module descriptions with Accentuate.
