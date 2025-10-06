# Nikola Static Site Generator Setup

GuidedMapping documentation uses Nikola with the custom "cprima" theme for local preview and GitHub Pages deployment.

## Quick Start

### Prerequisites

- Python 3.10+
- [uv](https://github.com/astral-sh/uv) (fast Python package manager)

### Installation

```bash
# Install Nikola and dependencies (first time only)
make install

# This will take a few minutes as it downloads Nikola and dependencies
```

### Local Preview

```bash
# Build the site first
make build

# Start development server with live reload
make serve

# Opens browser at http://localhost:8000
# Auto-refreshes when you edit markdown files in docs/
# Press Ctrl+C to stop the server
```

**Note:** The first time you run `make install`, it may take 2-3 minutes to download and install Nikola and all its dependencies. Subsequent runs will be much faster.

## Available Commands

| Command | Description |
|---------|-------------|
| `make help` | Show all available commands |
| `make install` | Install Nikola using uv |
| `make serve` | Start local dev server with live reload |
| `make build` | Build static site to output/ |
| `make clean` | Remove generated files |
| `make deploy` | Deploy to GitHub Pages (gh-pages branch) |

## How It Works

### Directory Structure

```
GuidedMapping/
├── conf.py                  # Nikola configuration
├── pyproject.toml           # Python dependencies (uv)
├── Makefile                 # Build commands
├── themes/cprima/           # Custom theme
│   ├── parent               # Inherits from "base"
│   ├── templates/
│   │   └── base.tmpl       # Base HTML template with Mermaid.js
│   └── assets/css/
│       └── custom.css      # Styling
├── docs/                    # Source markdown (existing files)
├── output/                  # Generated HTML (gitignored)
└── cache/                   # Build cache (gitignored)
```

### Configuration (conf.py)

Nikola is configured to:
- Read markdown files from existing `docs/` structure
- Generate clean URLs (e.g., `/pipeline-architecture/` not `/pipeline-architecture.html`)
- Apply "cprima" theme with Mermaid.js support
- Disable blog features (this is documentation, not a blog)
- Deploy to GitHub Pages gh-pages branch

### Mermaid Diagrams

Mermaid.js is loaded in the base template (`themes/cprima/templates/base.tmpl`):
- All code blocks with ```mermaid language tag render as diagrams
- No changes needed to existing markdown files
- Diagrams render both locally and on GitHub Pages

## Editing Documentation

1. Edit markdown files in `docs/`
2. Save changes
3. Browser auto-refreshes (if using `make serve`)
4. Preview at http://localhost:8000

## Building for Production

```bash
# Build static HTML to output/
make build

# Check output/ directory for generated files
ls output/
```

## Deploying to GitHub Pages

```bash
# Deploy to gh-pages branch
make deploy
```

This command:
1. Builds the site
2. Commits HTML to gh-pages branch
3. Pushes to GitHub
4. Site appears at https://rpapub.github.io/GuidedMapping/

## Troubleshooting

### uv not found

Install uv:
```bash
pip install uv
# or
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Mermaid diagrams not rendering

- Ensure code blocks use triple backticks with `mermaid` language tag
- Check browser console for JavaScript errors
- Verify internet connection (Mermaid.js loads from CDN)

### Changes not appearing

- Run `make clean` to clear cache
- Restart `make serve`
- Hard refresh browser (Ctrl+F5)

## Customization

### Modifying Theme

- **HTML structure**: Edit `themes/cprima/templates/base.tmpl`
- **Styles**: Edit `themes/cprima/assets/css/custom.css`
- **Navigation**: Update `NAVIGATION_LINKS` in `conf.py`

### Configuration

All site settings are in `conf.py`:
- Site title, author, description
- URL structure
- GitHub Pages deployment settings
- Navigation links
- Markdown extensions

## No Changes Needed

The following remain unchanged:
- Existing markdown files in `docs/`
- Deno tasks for documentation generation (`deno task docs`)
- Auto-generated operation docs
- Auto-generated visualizations

## License

Theme and configuration: CC-BY Christian Prior-Mamulyan
