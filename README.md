# Navigating the Rains: A Survival Guide for the Monsoon Season

An independent, zero-dependency interactive web portal built from the **Woxsen University (School of Technology)** Experiential Learning Project and research study on monsoon resilience and disaster preparedness.

## Project Team
- **Gundala Vihan** (`25WU0101043`)
- **Neeluri Om Prakash** (`25WU0101089`)
- **Sakhunala Sahaja** (`25WU0102237`)
- **Supervisor:** Dr. Dharavat Nagaraju (Asst. Professor, School of Technology, Woxsen University, Hyderabad)
- **Date of Submission:** 11-12-25

## Features
- **Interactive Atmospheric Wind Reversal Simulator** (Summer Onset vs. Winter Retreat + ITCZ & ENSO variability)
- **Severity of Major Monsoon Problems Chart** (interactive bars mapped to empirical evidence)
- **Andhra Pradesh Case Study Explorer** (Cyclone Montha Coastal vs. Cyclone Ditwah Interior, plus 5 districts: East Godavari, Krishna, Prakasam, Guntur, Nellore)
- **Interactive Household Survival Kit Builder** with `localStorage` persistence, custom item support, and printable emergency guide
- **Live Situation Triage & 5-Pillar Survival Action Guide**
- **100% Portable & Independent:** Uses relative `./` paths and hash `#` navigation — no backend, no `npm install`, and no external CDN dependencies.

## Run on Localhost
From inside the project directory:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080/` in your browser.

## Deploy to GitHub Pages (Independent Link)
1. Create a new repository on GitHub (e.g., `monsoon-survival-guide`) and upload/push all files from this folder.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, either:
   - Choose **Deploy from a branch** → select `main` and `/ (root)` → **Save**, **OR**
   - Choose **GitHub Actions** (uses the included `.github/workflows/deploy-pages.yml`).
4. Your independent live URL will be published at `https://<your-username>.github.io/<repo-name>/`.
