# Makefile for GuidedMapping Nikola Documentation
# Uses uv for Python package management

.PHONY: help install serve build clean deploy

# Default target
help:
	@echo "GuidedMapping Documentation - Make Targets"
	@echo "=========================================="
	@echo "  make install  - Install Nikola using uv"
	@echo "  make serve    - Start local dev server with live reload"
	@echo "  make build    - Build static site to output/"
	@echo "  make clean    - Remove generated output and cache"
	@echo "  make deploy   - Deploy to GitHub Pages (gh-pages branch)"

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
