# Anurag Gupta – Portfolio

One-page portfolio for an Adobe Analytics implementation specialist.
Built with **HTML + Tailwind CSS v4**. No framework, no build needed to deploy.

## Folder structure

```
anurag-portfolio/
├── index.html                 # the whole page (Tailwind classes)
├── src/
│   └── input.css              # Tailwind entry: theme colours, fonts, animations, small helpers
├── assets/
│   ├── css/
│   │   └── style.css          # compiled CSS (generated from src/input.css – don't edit by hand)
│   ├── js/
│   │   └── main.js            # mobile menu close + footer year
│   └── images/
│       ├── anurag-portrait.png
│       ├── favicon.svg
│       ├── projects/          # put project screenshots here
│       └── logos/             # put certificate logos here
├── package.json               # Tailwind build scripts
└── .gitignore
```

## Run / edit locally

`assets/css/style.css` is already built, so you can just open `index.html` in a browser.

If you change any Tailwind classes in `index.html` or edit `src/input.css`, rebuild the CSS:

```bash
npm install        # first time only
npm run dev        # watches files and rebuilds while you edit
npm run build      # one-off minified build before you push
```

## Deploy on GitHub Pages

1. Copy everything in this folder into the `portfolio` repo (replace the old files).
2. Commit and push to the branch GitHub Pages uses.
3. The site goes live at `https://anurag-gupta66.github.io/portfolio/`.

`node_modules/` is git-ignored; GitHub Pages only needs `index.html` and `assets/`.

## Still to add

| What | Where in `index.html` | Put the file in |
|------|-----------------------|-----------------|
| CJA report screenshot | search `CJA report screenshot` | `assets/images/projects/` |
| Power BI dashboard | search `Power BI dashboard` | `assets/images/projects/` |
| Excel dashboard | search `Excel dashboard` | `assets/images/projects/` |
| Certificate logos (Adobe, JP Morgan, PwC, Google, NSDC) | search `logo</div>` | `assets/images/logos/` |

Each placeholder has an HTML comment right above it with the exact `<img>` tag to paste in.

## Design tokens (src/input.css)

| Token | Value | Used for |
|-------|-------|----------|
| `adobe` | `#EB1000` | Adobe Red – hero, buttons, accents |
| `adobe-dark` | `#C70E00` | small red text (better contrast) |
| `ink` / `night` | `#1A1A1A` / `#141414` | dark sections, text |
| `sand` | `#F6F4F1` | alternate section background |
| `font-sans` | Outfit | all text |
| `font-serif` | Fraunces italic | highlighted words |

## Responsive breakpoints

- **< 768px (phone):** single column, hamburger menu, hero cards stack under the portrait
- **768px+ (tablet):** 2-column grids, floating hero cards
- **1024px+ (desktop):** 3-column projects and certificates

## Animations

All animations are CSS-only: hero fade-up, floating cards, funnel bars, tools marquee,
data-journey packets and scroll reveals (in browsers that support scroll timelines –
elsewhere the content is simply visible). Everything turns off for visitors who enable
"reduce motion".
