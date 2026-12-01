# Accentuate website

The marketing homepage for **Accentuate**, a full cloud ERP for small and growing businesses in
Singapore (CRM, quotations, invoicing, accounting, POS, inventory and more in one system), with the
message "Enterprise software. No markup."

The page tells that story through scroll-driven animation:

- **Hero:** a round blue mascot pops up and chomps the word "markup." from left to right as you scroll.
- **How we work:** four steps from sign-up to running the whole business in one system.
- **Modules board:** one sale flows through CRM, quotations, invoicing, inventory, delivery and
  accounting; visitors can also tap any module to read what it does.
- **Contact:** a call to action to email the team.

Two more pages were converted from the Accentuate Homepage Redesign design canvas. All three pages
share one look (Manrope + Inter, light background, navy bands, blue accent) and the same utility
bar, header with dropdown menus, and footer:

- **Odoo ERP** (`/odoo-erp`): what Odoo is, applications, implementation phases, services,
  process, industries and an FAQ.
- **Cybersecurity** (`/cybersecurity`): Acronis Cyber Protect, endpoint protection, EDR and threat
  response, a product comparison, how we help, grant support and an FAQ.

The site works at phone width and respects the reduced-motion setting
(the mascot still moves as you scroll, without the bouncing).

## Technology used

- **HTML, CSS and vanilla JavaScript.** No framework, no dependencies, no build step.
- **Inline SVG** for the mascot. Its mouth and teeth are redrawn in JavaScript each frame.
- **Scroll-linked animation** in JavaScript using `requestAnimationFrame`, with `position: sticky`
  sections that stay pinned while you scroll through them.
- **Modern CSS:** colour tokens as CSS variables, CSS masks to "eat" the word, and
  scroll-driven animations (`animation-timeline: view()`) where the browser supports them.
- **Google Fonts:** Manrope (headings) and Inter (body text).
- **Hosting:** Vercel, serving the `public/` folder as a static site, deployed from GitHub.

```
public/
  index.html   home page markup
  odoo-erp.html       Odoo ERP page (self-contained: its styles are inline)
  cybersecurity.html  Cybersecurity page (self-contained: its styles are inline)
  logo.png     Accentuate logo (used on the Odoo ERP and Cybersecurity pages)
  styles.css   home page styles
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

- Module descriptions: `flow` and `about` in `main.js`.
- Colours: the CSS variables at the top of `styles.css` (`--accent`, `--ink`, `--bg`, `--navy`). The
  Odoo ERP and Cybersecurity pages use the same hex values inline.

## Still to do before launch

- Odoo ERP page: replace the illustrative hero panel, the team photo and the Odoo Silver Partner
  logo placeholders with real images.
- Odoo ERP price calculator: confirm the prices in the `PRICE` object at the bottom of
  `odoo-erp.html` (currently placeholders: S$2,000 for up to 3 users, S$150 per extra user,
  S$800 data migration, S$500 hosting set-up, quotation above 50 users).
- Cybersecurity page: fill in the [CONFIRM] cells in the comparison table and the managed-service
  scope in the FAQ.
- Confirm brand colours and the module descriptions with Accentuate.
