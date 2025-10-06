# -*- coding: utf-8 -*-
"""
Nikola configuration for GuidedMapping documentation
"""

import os

# Site metadata
BLOG_AUTHOR = "Christian Prior-Mamulyan"
BLOG_TITLE = "GuidedMapping Documentation"
SITE_URL = "https://rpapub.github.io/GuidedMapping/"
BLOG_EMAIL = ""
BLOG_DESCRIPTION = "Data transformation pipeline implementing the Eleven Fundamental Data Operations"

# Nikola behavior
TIMEZONE = "UTC"
DEFAULT_LANG = "en"

# Theme
THEME = "cprima"

# Output and directories
OUTPUT_FOLDER = "output"
CACHE_FOLDER = "cache"
DEPLOY_DRAFTS = False
DEPLOY_FUTURE = False

# Content configuration
# This is the critical part - map existing docs/ structure to pages
PAGES = (
    (os.path.join("docs", "index.md"), "", "story.tmpl"),
    (os.path.join("docs", "pipeline-architecture.md"), "", "story.tmpl"),
    (os.path.join("docs", "DRAFT-*.md"), "", "story.tmpl"),
    (os.path.join("docs", "operations", "*.md"), "operations", "story.tmpl"),
    (os.path.join("docs", "visualizations", "index.md"), "visualizations", "story.tmpl"),
    (os.path.join("docs", "visualizations", "01_validation", "input-output.md"), "visualizations/01_validation", "story.tmpl"),
    (os.path.join("docs", "visualizations", "02_normalization", "input-output.md"), "visualizations/02_normalization", "story.tmpl"),
    (os.path.join("docs", "visualizations", "03_deduplication", "input-output.md"), "visualizations/03_deduplication", "story.tmpl"),
    (os.path.join("docs", "visualizations", "04_transformation", "input-output.md"), "visualizations/04_transformation", "story.tmpl"),
    (os.path.join("docs", "visualizations", "06_filter_sort", "input-output.md"), "visualizations/06_filter_sort", "story.tmpl"),
    (os.path.join("docs", "visualizations", "07_aggregation", "input-output.md"), "visualizations/07_aggregation", "story.tmpl"),
    (os.path.join("docs", "visualizations", "08_redaction", "input-output.md"), "visualizations/08_redaction", "story.tmpl"),
    (os.path.join("docs", "visualizations", "09_response", "input-output.md"), "visualizations/09_response", "story.tmpl"),
    (os.path.join("docs", "visualizations", "10_persistence", "input-output.md"), "visualizations/10_persistence", "story.tmpl"),
    (os.path.join("docs", "visualizations", "11_lineage", "input-output.md"), "visualizations/11_lineage", "story.tmpl"),
    (os.path.join("docs", "styleguide", "*.md"), "styleguide", "story.tmpl"),
    (os.path.join("docs", "adr", "*.md"), "adr", "story.tmpl"),
    # Slides - reveal.js presentations
    # Convention: All slide decks MUST include ".. template: slide.tmpl" and ".. is_html: true" in file metadata
    # The wildcards below enable future files in these directories but don't override file-level template metadata
    (os.path.join("docs", "slides", "index.md"), "slides", "story.tmpl"),  # Landing page only
    (os.path.join("docs", "slides", "test", "*.md"), "slides/test", "slide.tmpl"),
    (os.path.join("docs", "slides", "operations", "*.md"), "slides/operations", "slide.tmpl"),
    (os.path.join("docs", "slides", "styleguide", "*.md"), "slides/styleguide", "slide.tmpl"),
)

# No blog posts (this is documentation, not a blog)
POSTS = ()
COMPILERS = {
    "markdown": [".md", ".mdown", ".markdown"],
    "rest": [".txt", ".rst"],
    "html": [".html", ".htm"],
}

# Read Markdown metadata from filename pattern or YAML front matter
FILE_METADATA_REGEXP = None
ADDITIONAL_METADATA = {}

# Disable blog-specific features
SHOW_BLOG_TITLE = True
SHOW_SOURCELINK = False
COPY_SOURCES = False

# Navigation
NAVIGATION_LINKS = {
    DEFAULT_LANG: (
        ("/", "Home"),
        ("/pipeline-architecture/", "Pipeline Architecture"),
        ("/operations/", "Operations"),
        ("/visualizations/", "Visualizations"),
        ("/slides/", "Slides"),
        ("/styleguide/", "Styleguide"),
    ),
}

# Indexes and archives (disable blog features)
GENERATE_RSS = False
GENERATE_ATOM = False
INDEX_PATH = ""
INDEX_FILE = "index.html"

# Disable unnecessary features for documentation site
WRITE_TAG_CLOUD = False
DISABLE_INDEXES = True
HIDDEN_TAGS = []
HIDDEN_CATEGORIES = []

# Output configuration
PRETTY_URLS = True
STRIP_INDEXES = True
INDEX_TEASERS = False

# GitHub Pages deployment configuration
GITHUB_DEPLOY_BRANCH = "gh-pages"
GITHUB_SOURCE_BRANCH = "development/v0.1.0"
GITHUB_COMMIT_SOURCE = True

# Filters
FILTERS = {}

# Markdown extensions
MARKDOWN_EXTENSIONS = ["extra", "codehilite", "toc"]

# Files to exclude from processing
IGNORE_FILES = [
    "extract.ts",
    "*.ts",
    ".deno",
    "node_modules",
]

# Redirects
REDIRECTIONS = []

# Additional metadata
USE_REST_DOCINFO_METADATA = False
USE_SLUGIFY = True

# Show index.md content on directory index
INDEX_READ_MORE_LINK = ""
FEED_READ_MORE_LINK = ""

# Date format
DATE_FORMAT = "yyyy-MM-dd HH:mm"

# Comments (disabled)
COMMENT_SYSTEM = ""

# Search (can enable later if needed)
SEARCH_FORM = ""

# Social buttons (disabled for documentation)
SOCIAL_BUTTONS_CODE = ""
