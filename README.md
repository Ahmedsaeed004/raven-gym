# Raven Gym — landing page

Single-page website for Raven Gym, a gym in Senbellawein, Dakahlia, Egypt.

Live: https://ahmedsaeed004.github.io/raven-gym/

## What it is

A bilingual landing page (Arabic RTL, English LTR) with a canvas intro animation, a services section, three pricing plans, a spa and classes section, a BMI calculator and contact details.

## Stack

- HTML5 and CSS3, no framework, no build step
- Vanilla JavaScript: canvas intro animation, scroll reveal, language toggle, BMI calculator
- Google Fonts: Playfair Display and Cairo

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Files

```
index.html          the page
css/variables.css   colours and spacing tokens
css/global.css      reset and base styles
css/animations.css  intro animation and scroll reveals
css/style.css       component styles
css/responsive.css  breakpoints
js/animation.js     Raven canvas intro
js/app.js           language toggle and scroll reveal
js/bmi.js           BMI calculator
```

## Not in the repo

There is no `assets/` folder yet, so the page loads no photos or video. Gym photos and a hero video still need to be added.

Deployed with GitHub Pages from the `main` branch.
