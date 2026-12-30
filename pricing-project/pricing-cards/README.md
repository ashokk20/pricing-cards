# Responsive Product Pricing Cards

InternCircle | Full Stack Web Development | Project 03

A pricing section for TaskNest, a made-up product, built with HTML, CSS and plain JavaScript.

## Features
- Three plans: Starter, Pro (Popular) and Team (Best Value)
- Monthly/Yearly switch that updates every price and label; yearly is about 20% cheaper
- Hover lift and shadow with CSS transitions, turned off for reduced motion
- One column below 800px with the Popular plan first
- Real buttons with `aria-pressed` and visible focus

Pro is marked Popular as the plan intended for most individual users. The label is part of the demo, not sales data.

## How the toggle works
Each price element holds `data-monthly` and `data-yearly`. `setPeriod()` in `app.js` reads the chosen one and updates the text, labels and button state.

## Files
`index.html`, `style.css`, `app.js`, `README.md`

## Run locally
Open the folder in VS Code and choose **Open with Live Server** on `index.html`.

## Publish with GitHub Pages
Upload these files to a public repository named `pricing-cards`, then Settings > Pages > **main**, **/ (root)** > Save.

## Author
Ashok Choudhary ([GitHub](https://github.com/ashokk20))
