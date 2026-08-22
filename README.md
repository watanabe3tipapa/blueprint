[![Blueprint](https://via.placeholder.com/150x50?text=Blueprint)](https://github.com/watanabe3tipapa/blueprint)

<!-- badges -->
[![License](https://img.shields.io/github/license/watanabe3tipapa/blueprint.svg)](LICENSE)
[![Version](https://img.shields.io/github/v/release/watanabe3tipapa/blueprint.svg)](https://github.com/watanabe3tipapa/blueprint/releases)
[![Node](https://img.shields.io/node/v/blueprint.svg)](https://nodejs.org)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Maintenance](https://img.shields.io/badge/Maintenance-Active-brightgreen.svg)](https://github.com/watanabe3tipapa/blueprint)
[![Changelog](https://img.shields.io/badge/Changelog-Keep%20a%20Changelog-green.svg)](CHANGELOG.md)
[![Build](https://github.com/watanabe3tipapa/blueprint/actions/workflows/build-deploy.yml/badge.svg)](https://github.com/watanabe3tipapa/blueprint/actions)

[English](README.md) | [日本語](README_ja.md)

# Blueprint

Convert any web page URL into a blueprint-style static page with a two-color (sky blue `#2a6ba0` + white) grid design.

## Overview

Blueprint fetches a target URL, extracts the main article/content using Readability, and renders it into a simple blueprint-themed static page. It provides a command-line workflow for managing multiple sites and includes a small web portal for browsing managed entries. The project can be built to produce a static site suitable for GitHub Pages.

## Main features

- URL → Blueprint: fetch a URL, extract main content (Readability), and render with a blueprint theme
- CLI tool: add, remove, list, build commands to manage sites
- Web portal: a browser-based UI to view managed sites and trigger conversions
- Multi-site management: manage multiple URLs and rebuild all with one command
- CI/CD: GitHub Actions workflows are included to automate conversion and deployment

## Quick start

Prerequisites: Node.js (the project declares engines >=18 in package.json).

Installation

```bash
git clone https://github.com/watanabe3tipapa/blueprint.git
cd blueprint
npm install
```

Usage

You can invoke the CLI directly or via the npm scripts defined in package.json.

Examples (direct invocation):

```bash
# Add a URL and convert it
node src/cli.js add my-site https://example.com

# List all managed sites
node src/cli.js list

# Rebuild all sites (or a specific one)
node src/cli.js build
node src/cli.js build my-site

# Remove a site
node src/cli.js remove my-site

# Full build (converts all + copies assets + generates portal)
npm run build
```

Available npm scripts (as declared in package.json):

- npm run build — run the full build (tools/build-all.js)
- npm run add — shorthand for node src/cli.js add
- npm run remove — shorthand for node src/cli.js remove
- npm run list — shorthand for node src/cli.js list
- npm run rebuild — shorthand for node src/cli.js build
- npm run blueprint — shorthand for node src/cli.js

### CLI reference

| Command | Description |
|---|---|
| `blueprint add <slug> <url>` | Add & convert a new site |
| `blueprint remove <slug>` | Remove a site |
| `blueprint list` | List all managed sites |
| `blueprint build [slug]` | Rebuild all or a specific site |

## Web portal

Open the generated `dist/index.html` in a browser to browse managed sites and add new URLs. Submitting the portal form is implemented to trigger the conversion workflow in the repository's CI/CD setup.

## Project structure (high level)

```
blueprint/
├── src/                 # Core logic
│   ├── cli.js           # CLI entry point
│   ├── convert.js       # fetch → extract → render → write
│   ├── extract.js       # Readability wrapper
│   ├── render.js        # Nunjucks template rendering
│   └── config.js        # sites/*.json CRUD
├── templates/           # Blueprint theme & portal
│   ├── blueprint.html   # Blueprint page template
│   ├── portal.html      # Web portal template
│   └── assets/          # CSS / JS
├── sites/               # Site configurations (JSON)
├── dist/                # Build output (GitHub Pages root)
├── tools/build-all.js   # Bulk build script
└── .github/workflows/   # CI/CD workflows
```

The project depends on @mozilla/readability, jsdom, nunjucks and uses commander for CLI option parsing (see package.json for versions).

## Contributing

Contributions are welcome. Please read CONTRIBUTING.md and CODE_OF_CONDUCT.md in the repository before submitting pull requests.

## Status

The repository includes GitHub Actions workflows and a maintenance badge indicating active maintenance.

## Contact

GitHub: https://github.com/watanabe3tipapa/blueprint
