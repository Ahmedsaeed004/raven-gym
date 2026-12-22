# Raven Gym — bilingual gym website

A single-page website for Raven Gym, a gym in Senbellawein, Dakahlia, Egypt. Bilingual (Arabic RTL / English LTR), animated, and built with plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

**Live:** https://ahmedsaeed004.github.io/raven-gym/

![Raven Gym home page](docs/screenshot.jpg)

## What the page does

- **Intro animation** — a raven drawn on a `<canvas>` element flies in before the page reveals
- **Language toggle** — one button switches every string between Arabic (RTL) and English (LTR), no reload
- **Sections** — hero with key numbers, services, three membership plans, spa and classes, contact
- **BMI calculator** — height and weight in, BMI value, category and a short piece of advice out
- **Scroll reveals** and a sticky navbar that changes state once you scroll
- **Responsive** — phone, tablet and desktop breakpoints

## Stack

| Layer | Used |
|---|---|
| Markup | HTML5 |
| Styles | CSS3 with custom properties as design tokens (`css/variables.css`) |
| Behaviour | Vanilla JavaScript, no libraries |
| Fonts | Playfair Display and Cairo (Google Fonts) |
| Hosting | GitHub Pages, deployed from `main` |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

```
index.html            the page
css/variables.css     colours, spacing and type tokens
css/global.css        reset and base styles
css/animations.css    intro animation and scroll reveals
css/style.css         section and component styles
css/responsive.css    breakpoints
js/animation.js       raven canvas intro
js/app.js             language toggle, scroll reveal, navbar state
js/bmi.js             BMI calculator
demos/                four ready-made sample websites (dental, furniture, gym, market)
```

## `demos/`

`demos/` holds four small self-contained sample websites built as ready-made demos for local businesses. They are separate from the gym page and are opened from `demos/index.html`. Every name, number and photo in them is a placeholder.

## Notes

- The page ships without photography: there is no `assets/` folder yet, so the hero, services and spa sections are typography and CSS only. Gym photos and a hero video are the next step.
- Deployed with GitHub Pages from the `main` branch.
