# Sourava Kumar Swain — Portfolio

A responsive personal portfolio for showcasing Sourava Kumar Swain's developer profile, projects, skills, education, experience, and contact details.

## What it does

- Presents the portfolio in a responsive, animated 3D liquid-glass design.
- Uses smooth scrolling and a navigation indicator that follows the visible section.
- Includes light and dark themes and an animated pointer effect.
- Shows project screenshots in previews instead of embedding live websites.
- Loads portfolio content from a single JavaScript data file.

## Edit portfolio content

Edit [`js/data.js`](js/data.js). The `brand`, `about`, `projects`, `skillCategories`, `education`, `achievements`, and `contact` sections control the corresponding parts of the site. Add another project or entry by adding an object to the relevant array and keeping the same field names.

## Screenshot

![Portfolio website screenshot](images/portfolio-screenshot.png)

## Run locally

From the repository root, serve the static website:

```powershell
py -m http.server 5500
```

Open [http://localhost:5500](http://localhost:5500) in your browser.
