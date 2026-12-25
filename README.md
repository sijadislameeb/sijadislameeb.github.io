# Sijad Islam — Academic Website

Source repository for [sijadislameeb.github.io](https://sijadislameeb.github.io/), built with **zero-plugin Jekyll**, custom CSS, and vanilla JavaScript.

## Repository Structure

```text
_config.yml                Site metadata, profile URLs, Jekyll settings (plugins: [])
Gemfile                    Pinned Jekyll ~> 4.3 + webrick for local preview
_data/
  navigation.yml           Sidebar tree navigation
  publications.yml         Peer-reviewed articles & conference presentations (single source of truth)
  research.yml             Three primary research themes
  teaching.yml             Teaching assistantships & mentoring
  tools.yml                Data, code repositories, and bioinformatics resources
  news.yml                 Academic news & updates
  cv.yml                   Structured CV (public-safe fields only)
_includes/                 Reusable head, JSON-LD, icons, sidebar, topbar, footer
_layouts/                  default.html, page.html, post.html
_posts/                    Beyond the Lab science communication articles (Markdown)
assets/
  css/main.css             Design tokens, light/dark themes, responsive & print styles
  js/site.js               Theme toggle, sidebar tree, mobile drawer, ⌘K search, filters, copy-citation
  images/                  Favicon, profile photo (when uploaded), blog images
  files/                   Approved downloadable documents (e.g., public CV PDF)
research/                  Research overview and 3 thematic subpages
.github/workflows/pages.yml  GitHub Actions build & deploy workflow for GitHub Pages
```

## Running Locally

Requires Ruby and Bundler (`ruby`, `gem install bundler`).

```bash
bundle install
bundle exec jekyll serve --livereload
```

Then open `http://127.0.0.1:4000/`.

## How to Update Content

### Add a Publication
Edit `_data/publications.yml` and add a new entry under `articles:` (newest first) or `conferences:`. Include `id`, `year`, `type`, `featured` (`true` to show on homepage), `first_author`, `title`, `authors` (use `"Islam, S."` so it auto-bolds), `journal`, `volume`, `issue`, `pages`, `doi`, `publisher_url`, `bibtex_key`, and `bibtex`. Both `/publications/`, the homepage selected list, `search-index.json`, `llms.txt`, and JSON-LD update automatically.

### Add a *Beyond the Lab* Blog Article
Create a Markdown file in `_posts/` named `YYYY-MM-DD-your-slug.md`:

```yaml
---
layout: post
title: "Article Title"
subtitle: "One-sentence summary."
date: 2027-01-07
author: "Sijad Islam"
category: "Animal behavior"
tags:
  - tag-one
  - tag-two
read_time: 5
image: /assets/images/your-image.webp
image_alt: "Descriptive alt text."
image_credit: "Photo credit / source"
image_source_url: "https://..."
image_license: "CC BY 4.0"
takeaway: "Concise key scientific takeaway."
references:
  - citation: "Author (Year). Title. Journal, vol(issue), pages."
    doi: "10.xxxx/xxxxx"
---
```

The post automatically appears on `/beyond-the-lab/`, the homepage recent list, `/feed.xml`, `/search-index.json`, `/sitemap.xml`, and `/llms.txt`.

### Update Research Pages
- Theme summaries/cards: edit `_data/research.yml`.
- Detailed pages: edit `research/index.md`, `research/invasion-genomics.md`, `research/conservation-genomics.md`, or `research/molecular-biodiversity.md`.

### Add News & Updates
Add a new item at the top of `entries:` in `_data/news.yml`. It automatically renders on `/news/` and the homepage.

### Replace / Update Downloadable CV PDF
1. Update `_data/cv.yml` and `_data/publications.yml` (keep personal phone number, residential address, and private email omitted).
2. Regenerate and save the approved public PDF as `assets/files/Sijad_Islam_CV.pdf`.
3. Keep `pdf_available: true` and `pdf_url: "/assets/files/Sijad_Islam_CV.pdf"` in `_data/cv.yml`.

### Update Profile Information or Portrait
- Email, Scholar, ORCID, LinkedIn, GitHub, ResearchGate, TAMU EEB profile: edit `_config.yml`.
- Portrait: replace `assets/images/sijad-islam-portrait.jpg` with a square optimized image (used on Home and About).

## Building & Deploying to GitHub Pages

1. Create the public GitHub repository `https://github.com/sijadislameeb/sijadislameeb.github.io` and connect it as `origin`:
   ```bash
   git remote add origin https://github.com/sijadislameeb/sijadislameeb.github.io.git
   ```
2. Push your approved branch to `main`.
3. In GitHub repository settings: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` builds Jekyll 4.3 with zero additional plugins and publishes to `https://sijadislameeb.github.io/`.

See `AGENTS.md` for permanent maintenance and accuracy rules.
