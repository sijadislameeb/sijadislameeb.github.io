# AGENTS.md — Autonomous Website Maintenance Instructions

Repository: `sijadislameeb.github.io` (Personal Academic Website of Sijad Islam)

These instructions govern all future edits and AI-assisted maintenance in this repository.

## 1. Autonomous Workflow
For requested improvements, follow the full lifecycle independently:
**Research → Design → Implement → Build → Test → Review → Improve → Retest.**
- Make reasonable professional decisions on design, layout, typography, accessibility, SEO, image selection, formatting, and technical architecture without repeatedly asking for minor approvals.
- Resolve technical, build, and dependency issues directly whenever safe and reversible.
- Maintain internal verification records (e.g., source logs in `_data/publications.yml`) for resolved metadata discrepancies.
- **Pause and ask the user only when:**
  - Authentication or account authorization is required.
  - A significant academic claim cannot be safely verified.
  - A destructive or irreversible operation is required.
  - A paid service or financial commitment is required.
  - Final public deployment / pushing live requires approval.

## 2. Identity & Design System
- Preserve **Sijad Islam's** academic identity (PhD Student in Ecology and Evolutionary Biology, Texas A&M University).
- Preserve the established palette & typography:
  - Deep pine `#173D36`, coastal teal `#287D78`, sage green `#A8BFA5`, ivory `#F7F8F3`, Texas A&M maroon `#500000` (limited institutional accents only).
  - Harmonized dark mode via `[data-theme="dark"]` in `assets/css/main.css`.
  - `Source Serif 4` (prose/headings) and `JetBrains Mono` (metadata/tree labels).
- Keep the site compatible with **zero-plugin Jekyll** (`plugins: []`) and **GitHub Pages**.
- Avoid generic portfolio aesthetics, empty placeholders, unnecessary coming-soon banners, excessive animations, gradients, or heavy frameworks.

## 3. Scientific Accuracy & Source Priority
- **Never fabricate** publications, citation counts, awards, fellowships, DOIs, research findings, credentials, course descriptions, student names, or testimonials.
- Resolve publication metadata discrepancies using this priority order:
  1. Published article PDF / official journal version of record
  2. Official publisher website
  3. Crossref / DOI metadata
  4. ORCID
  5. Google Scholar
  6. Existing academic website & CV
- Clearly distinguish **ongoing research**, **published research**, and **future research directions**.
- Keep `_data/publications.yml`, `/publications/`, homepage selected publications, and `assets/files/Sijad_Islam_CV.pdf` consistent.

## 4. Privacy, Assets & Repository Safety
- **Never publish** personal phone numbers, residential addresses, private email addresses, credentials, access tokens, or unpublished research details.
- Use only the institutional email (`sijad_islam@tamu.edu`).
- Verify licensing and attribution for all external images; download and optimize openly licensed assets locally in `assets/images/`.
- Never represent illustrative images as photographs from Sijad's own research, and never use AI-generated portraits.
- Do not modify or delete other repositories in `e:/Github/` (especially `sijadislameeb`).
- Never bypass CAPTCHA protections or authentication barriers.

## 5. Architecture & Quality Assurance
- Keep content separated from layout code (`_config.yml`, `_data/*.yml`, `_posts/*.md`, `_layouts/`, `_includes/`, `assets/`).
- Maintain semantic HTML, keyboard navigation, responsive desktop/tablet/mobile layouts, WCAG AA contrast in light & dark modes, SEO metadata, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt`, `feed.xml`, and `search-index.json`.
- Preserve `google_site_verification` in `_config.yml` (and the rendered `<meta name="google-site-verification">` tag in `_includes/head.html`) permanently.
- Test changes with a real Jekyll build and browser checks (desktop/mobile, light/dark, search, filters, PDF download, links) before presenting for approval.
