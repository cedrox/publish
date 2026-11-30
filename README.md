# publish
Website about Elevating Software Quality with AI and Modern Tools: https://cedrox.github.io/publish/

[![Excel to JSON](https://github.com/cedrox/publish/actions/workflows/excel-to-json.yml/badge.svg)](https://github.com/cedrox/publish/actions/workflows/excel-to-json.yml)

## ✨ What's on the site

| Section | Source | Purpose |
|---|---|---|
| **Guide** (`/master/`) | `_master/*.md` | The backbone: an ordered, structured guide to software quality (strategy, landscape, practice, reference) |
| **Blog** (`/blog/`) | `_posts/*.md` | Dated articles (2024 to now) that go deeper on one topic and link back to the guide |
| **QA Tools** (`/qa-tools/`) | `data/tools.json` | A searchable, filterable catalogue of QA tools, with URL-synced filters |
| **Strategy calculator** | `_includes/calculator.html`, `assets/js/src/calculator.ts` | Interactive QA strategy score, shareable via the URL hash |
| **Search** | `search.json` | Client-side search over the guide, posts and tools (press `/`) |

The design is a custom Jekyll theme (layouts in `_layouts/`, shared markup in `_includes/`, one stylesheet at `assets/css/style.css` using CSS variables, light and dark themes, no framework). Interactivity is written in TypeScript in `assets/js/src/` and compiled to `assets/js/dist/` (git-ignored, built by CI).

Analytics: every page loads the Google Tag Manager container set by `google_tag_manager` in `_config.yml` (currently `GTM-5JSHVN47`, which sends GA4 page views). The snippet lives in `_includes/head.html`; remove the setting to disable it.

### Excel to JSON Automation

Automatically converts tool data from Excel to JSON for website consumption.

- **Source**: `/data/QA.xlsx` (worksheet "Tools", table "Tools")
- **Output**: `/data/tools.json` (flat array of tool objects)
- **Trigger**: GitHub Actions workflow on Excel file changes
- **Error Handling**: Preserves existing JSON if conversion fails

📖 **[View Documentation](specs/001-excel-json-api/quickstart.md)** - Setup guide, testing instructions, and API reference

## 🚀 Deployment

This Jekyll site is automatically built and deployed using GitHub Actions.

### Production Deployment

When changes are merged to the `main` branch, the site is automatically:
1. Built (TypeScript compiled, then Jekyll)
2. Deployed to GitHub Pages
3. Available at: **https://cedrox.github.io/publish/**

### Pull Request Previews

When you create a pull request:
1. The site is automatically built (TypeScript and Jekyll)
2. Build artifacts are available for download from the workflow run
3. A comment is added to the PR with instructions on how to test locally

## 🛠️ Local Development

To build and test the site locally:

```bash
# Install dependencies
bundle install
npm ci

# Compile the TypeScript (use `npm run watch` while editing)
npm run build

# Build the site
bundle exec jekyll build

# Serve the site locally (with auto-rebuild)
bundle exec jekyll serve

# Visit http://localhost:4000/publish/ in your browser
```

No Ruby installed? Build with Docker instead:

```bash
docker run --rm -v "$PWD":/src -w /src ruby:3.1 bash -c "bundle install && bundle exec jekyll serve --host 0.0.0.0"
```

To generate the json file locally:

```python
python scripts/excel-to-json.py data/QA.xlsx data/tools.json
```


## 📝 Adding Content

### A guide page (`_master/`)

Create `_master/my-topic.md`. The sidebar, previous/next links and search index are generated from the front matter:

```yaml
---
title: My topic
part: Practice          # Foundations | Landscape | Practice | Reference (groups the sidebar)
order: 12               # position within the whole guide
summary: One sentence shown in listings and search.
tool_types: [API, E2E]  # optional: links to matching tools in the catalogue (values from the Type column)
# wide: true            # optional: full-width content
# toc: false            # optional: hide "On this page"
# scripts: [calculator.js]  # optional: extra compiled module from assets/js/dist/
---
```

### A blog post (`_posts/`)

Create `_posts/YYYY-MM-DD-title.md`. The file name sets the URL (`/blog/title/`):

```yaml
---
layout: post
title: "Post title"
description: One or two sentences used on cards and for SEO.
date: 2025-01-31 09:00:00 +0000
tags: [testing, ai]          # shown as filters on /blog/
guide: [test-strategy]       # optional: slugs of guide pages to link at the end
---
```

Write links to other pages with `{{ '/master/test-strategy/' | relative_url }}` so they work under the `/publish` base URL. Posts dated in the future are not published.

### Other

- Standalone pages go in the root directory as `.md` files (see `about.md`).
- Main navigation is in `data/navigation.yml`.
- Site configuration is in `_config.yml`.
- Diagrams are inline SVG includes in `_includes/diagrams/`.
