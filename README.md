# Sourava Kumar Swain — Portfolio

A responsive personal portfolio for showcasing Sourava Kumar Swain's developer profile, projects, skills, education, experience, and contact details.

## What it does

- Presents the portfolio in a responsive, animated 3D liquid-glass design.
- Uses smooth scrolling and a navigation indicator that follows the visible section.
- Includes light and dark themes and an animated pointer effect.
- Shows project screenshots in previews instead of embedding live websites.
- Loads project preview images from the portfolio API when available.

## Screenshot

![Portfolio website screenshot](images/portfolio-screenshot.png)

## Run locally

Create the Python environment and install the backend dependencies from the repository root:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
```

Configure the backend's local environment using `backend\.env.example` as a reference. Then run the API in one PowerShell terminal:

```powershell
Set-Location backend
..\.venv\Scripts\python.exe -m app.cli migrate
..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

In a second terminal at the repository root, serve the website:

```powershell
.\.venv\Scripts\python.exe -m http.server 5500
```

Open [http://localhost:5500](http://localhost:5500) in your browser. The frontend expects the local API at `http://localhost:8000`.
