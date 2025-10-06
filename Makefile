# Makefile for GuidedMapping Nikola Documentation
# Uses uv for Python package management

.PHONY: help install serve build clean deploy slides-pdf-install slides-pdf

# Default target
help:
	@echo "GuidedMapping Documentation - Make Targets"
	@echo "=========================================="
	@echo "  make install          - Install Nikola using uv"
	@echo "  make serve            - Start local dev server with live reload"
	@echo "  make build            - Build static site to output/"
	@echo "  make clean            - Remove generated output and cache"
	@echo "  make deploy           - Deploy to GitHub Pages (gh-pages branch)"
	@echo ""
	@echo "Slide PDF Generation:"
	@echo "  make slides-pdf-install  - Install decktape (one-time setup)"
	@echo "  make slides-pdf          - Generate FullHD PDFs (requires 'make serve' running)"

# Install Nikola and dependencies using uv
install:
	@echo "Installing Nikola with uv..."
	uv sync
	@echo "Installation complete."

# Start development server with live reload
serve:
	@echo "Starting Nikola dev server..."
	@echo "Site will be available at http://localhost:8000"
	@echo "Press Ctrl+C to stop the server"
	uv run nikola auto

# Build static site
build:
	@echo "Building Nikola site..."
	uv run nikola build

# Clean generated files
clean:
	@echo "Cleaning generated files..."
	uv run nikola clean
	@echo "Clean complete."

# Deploy to GitHub Pages
deploy:
	@echo "Deploying to GitHub Pages..."
	uv run nikola github_deploy
	@echo "Deployment complete."

# Build and serve (useful for testing)
test: build
	@echo "Building and serving..."
	uv run nikola serve --browser

# Install decktape for PDF generation (one-time setup)
slides-pdf-install:
	@echo "Installing decktape for PDF generation..."
	npm install
	@echo "decktape installation complete."
	@echo ""
	@echo "Next steps:"
	@echo "  1. Terminal 1: make serve"
	@echo "  2. Terminal 2: make slides-pdf"

# Generate FullHD PDFs from reveal.js slides
slides-pdf:
	@echo "Generating FullHD (1920x1080) PDFs from slides..."
	@echo "Note: Dev server must be running (make serve in another terminal)"
	@echo ""
	npm run generate-pdfs
