# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Jekyll static site for **Seconde Nature**, a French nonprofit recyclerie (reuse/repair/recycling association) in CDC Cœur de Saintonge. Deployed via **GitHub Pages** (the repo name `seconde-nature.github.io` is the GitHub Pages convention). Custom domain set in `CNAME`. All user-facing content is in **French**.

## Commands

```bash
bundle install                 # install gems (first time)
bundle exec jekyll serve       # serve locally at http://localhost:4000 with live reload
bundle exec jekyll build       # build static site into _site/
bundle exec htmlproofer _site  # validate links/HTML (html-proofer is in the dev gem group)
```

GitHub Pages rebuilds automatically on push to the default branch — there is no separate deploy step. `_site/` is the generated output and should not be hand-edited.

## Architecture

- **Pages are top-level `.md` files** at the repo root (`index.md`, `recycle.md`, `faq.md`, `ia.md`, etc.). Each has YAML front matter (`layout`, `title`, `description`) followed by content. Despite the `.md` extension, content is mostly raw **Bootstrap 5 HTML** with Liquid templating, not Markdown prose. The permalink for `foo.md` is `/foo` (`permalink: pretty` in `_config.yml`).
- **`_layouts/home.html`** is the single layout used by nearly every page — it just wraps content with `header.html` + `footer.html` includes. `case_study_redirect.html` is a minimal redirect layout.
- **`_includes/header.html`** holds the full `<head>`, the Bootstrap navbar (the site's primary navigation — add new pages to the nav menu here), Google Analytics (production only), and the Odoo LiveChat widget. `footer.html` closes the page.
- **`_data/*.yml`** drives content via Liquid loops. Pages iterate over `site.data.<name>` to render cards/tables rather than hardcoding entries. To change services, missions, partners, pricing, hours, or collected-item lists, **edit the YAML in `_data/`, not the page HTML**. E.g. `index.md` loops over `site.data.missions`. (`_includes/project-table.html` is unused legacy from the old theme.)
- **Styling**: the site has a **custom design system** ("L'Étiquette" — a recyclerie price-tag identity) in `assets/css/custom.scss`, imported by `assets/css/style.scss`. There is **no Jekyll theme** (the Cayman `remote_theme` was dropped). Bootstrap 5.3 + modern-normalize load from CDN in `header.html` **before** `style.css`, so the custom layer overrides Bootstrap; Bootstrap is kept only for behaviour (nav dropdowns, carousel, accordion) and is re-themed via its `--bs-*` CSS variables. Design tokens, the `.tag`/`.btn-tag` signature components, fonts (Bricolage Grotesque / Instrument Sans / Spline Sans Mono) and per-component styles all live in `custom.scss`. Pages follow a `.page-hero` + `.section` + `.tag` eyebrow structure.
  - **SCSS gotcha**: GitHub Pages pins the old `jekyll-sass-converter 1.5.2` (libsass), which errors on `clamp(<rem> + <vw>, …)` — wrap any additive term in `calc()`, e.g. `clamp(2rem, calc(1.6rem + 4vw), 5rem)`.
- **Assets**: images/media in `assets/img/`.

## Conventions

- Contact CTAs link to the **`/contact` page** (the `_includes/contact-form.html` form), optionally pre-selecting a reason via `?motif=<value>` (e.g. `dons`, `benevolat`, `partenariat`, `action`, `repair`, `pret`, `livraison`, `scenographie`, `autre`) — follow this pattern for new CTAs instead of `mailto:`. The form posts to **FormSubmit.co** (target set by `form_target` in `_config.yml`); GitHub Pages is static, so no SMTP/secret can live in the site. It submits via AJAX with a no-JS fallback (`_next` → `/merci`). FormSubmit requires a one-time activation: the first real submission triggers a confirmation email whose link must be clicked before delivery works.
- `safe: true` is set in `_config.yml`, so only whitelisted/GitHub-Pages-approved plugins run. Adding a new plugin requires it to be GitHub Pages-supported (see the `github-pages` gem) or the build will silently ignore it.
- Deployment is the **classic GitHub Pages build** (no `.github/workflows`), so only whitelisted plugins load. Used plugin-provided tags are `{% octicon %}` (footer) and `{% seo %}` — both whitelisted. The `Gemfile`/`Gemfile.lock` are **ignored by the classic builder** (it uses its own pinned `github-pages` gem env); they only matter for local `bundle exec`.
- `header.html` loads Highcharts (CDN) globally — currently unused by any page (`ia.md` is text/images), kept for future stock-automation visualizations.
