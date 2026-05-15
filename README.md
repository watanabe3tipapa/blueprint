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

## Features

- **URL → Blueprint** — Fetches any URL, extracts main content via Readability, wraps in a blueprint theme
- **CLI Tool** — `add`, `remove`, `list`, `build` commands for site management
- **Web Portal** — Browser-based UI to view managed sites and trigger conversions via GitHub Actions
- **Multi-Site Management** — Manage multiple URLs simultaneously; rebuild all with one command
- **GitHub Actions CI/CD** — Automatic conversion & deployment to GitHub Pages on push

## Installation

```bash
git clone https://github.com/watanabe3tipapa/blueprint.git
cd blueprint
npm install
```

## Usage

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

### CLI Reference

| Command | Description |
|---|---|
| `blueprint add <slug> <url>` | Add & convert a new site |
| `blueprint remove <slug>` | Remove a site |
| `blueprint list` | List all managed sites |
| `blueprint build [slug]` | Rebuild all or a specific site |

### Web Portal

Open `dist/index.html` to browse managed sites and add new URLs.  
Form submission triggers a GitHub Actions workflow that converts and deploys automatically.

### Project Structure

```
blueprint/
├── src/                 # Core logic
│   ├── cli.js           # CLI entry point
│   ├── convert.js       # fetch &#8594; extract &#8594; render &#8594; write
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

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) first.

## License

MIT License — see the [LICENSE](LICENSE) file for details.

## Contact

GitHub: [https://github.com/watanabe3tipapa/blueprint](https://github.com/watanabe3tipapa/blueprint)
