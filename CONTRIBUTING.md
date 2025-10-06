# Contributing to GuidedMapping

Welcome! Thank you for considering contributing to GuidedMapping. This document provides essential information for getting started.

---

## Quick Start

### Prerequisites

- [Deno](https://deno.land/) (latest stable version)
- Git
- Text editor with TypeScript support

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd GuidedMapping

# Run tests to verify setup
deno task test

# Generate documentation
deno task docs
```

### Documentation Preview (Optional)

Preview documentation locally with live reload:

```bash
# Install Nikola static site generator
make install

# Start local preview server
make serve

# Opens browser at http://localhost:8000
# Auto-refreshes when you edit markdown
```

See [docs/README_NIKOLA.md](docs/README_NIKOLA.md) for detailed Nikola documentation.

---

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-description
```

### 2. Make Changes

- **Code**: Follow the [Code Styleguide](docs/styleguide/)
- **Documentation**: Required for all operation functions (see [Documentation Standards](docs/styleguide/01-documentation.md))
- **Tests**: Add tests for new functionality

### 3. Test Your Changes

```bash
# Run all tests
deno task test

# Format code
deno fmt

# Check documentation completeness
deno task docs:check
```

### 4. Commit

Use [Conventional Commits](https://www.conventionalcommits.org/) format:

```bash
feat: add new aggregation operation
fix: correct email domain extraction in transformation
docs: update installation instructions
test: add deduplication edge case tests
```

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

---

## What to Contribute

### High Priority

- **JSDoc documentation** for operations missing documentation
- **Test coverage** for edge cases
- **Bug fixes** with test cases
- **Performance improvements** with benchmarks

### Welcome Contributions

- New operation implementations
- Pipeline orchestrators for additional data sources
- Documentation improvements
- Examples and tutorials

### Please Discuss First

- Breaking changes to existing APIs
- New dependencies
- Architectural changes

Open an issue to discuss before starting work on these.

---

## Code Standards

### Documentation

**All operation functions MUST include:**
- Complete JSDoc with all required tags
- Concrete examples with real data
- Comprehensive edge case documentation

See [Documentation Standards](docs/styleguide/01-documentation.md) for details.

### Code Quality

- ✅ **Type safety**: Full TypeScript strict mode
- ✅ **Pure functions**: No side effects (except I/O operations)
- ✅ **Deterministic**: Same input + seed = same output
- ✅ **Tested**: Tests for happy path and edge cases

### Testing

```bash
# Run tests
deno task test

# Tests must pass before PR merge
# Add tests for new features and bug fixes
```

---

## Pull Request Process

1. **Update documentation**
   - Add/update JSDoc in source files
   - Run `deno task docs` to regenerate markdown
   - Update README.md if adding major features

2. **Ensure tests pass**
   ```bash
   deno task test
   deno task docs:check
   ```

3. **Write descriptive PR description**
   - What problem does this solve?
   - How does it solve it?
   - Any breaking changes?
   - Related issues (if any)

4. **Request review**
   - PRs require maintainer approval
   - Address review feedback promptly

5. **Squash and merge**
   - Maintainers will squash-merge when ready

---

## Project Structure

```
GuidedMapping/
├── src/
│   ├── ops/           # 11 fundamental operations (document these!)
│   ├── common/        # Shared utilities
│   ├── pipelines/     # Pipeline orchestrators
│   ├── runners/       # CLI entrypoints
│   └── visualizers/   # Auto-generation of operation visualizations
├── tests/             # Test files
├── docs/              # Documentation (markdown files)
│   ├── styleguide/    # Code standards
│   ├── operations/    # Auto-generated (don't edit directly)
│   ├── visualizations/# Auto-generated (don't edit directly)
│   └── adr/           # Architecture decisions
├── corpus/            # Test data
├── out/               # Pipeline outputs (gitignored)
└── deno.jsonc         # Deno tasks and configuration
```

---

## Adding a New Operation

1. **Create operation file**: `src/ops/XX_operation_name.ts`
2. **Add complete JSDoc** (see [04_transformation.ts](src/ops/04_transformation.ts) as template)
3. **Implement `run()` function** with signature:
   ```typescript
   export function run(input: DataArray, ctx: RunContext, ...params): OperationResult
   ```
4. **Add tests**: `tests/ops/XX_operation_name.test.ts`
5. **Generate docs**: `deno task docs`
6. **Verify**: `deno task docs:check && deno task test`

---

## Getting Help

- **Documentation**: Start with [README.md](README.md) and [docs/index.md](docs/index.md)
- **Styleguide**: [docs/styleguide/](docs/styleguide/)
- **Examples**: Look at existing operations in `src/ops/`
- **Questions**: Open a GitHub issue with `question` label
- **Bugs**: Open a GitHub issue with detailed reproduction steps

---

## License

By contributing, you agree that your contributions will be licensed under the Creative Commons Attribution (CC-BY) license.

---

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors.

### Expected Behavior

- Be respectful and considerate
- Accept constructive criticism gracefully
- Focus on what's best for the project
- Show empathy toward other contributors

### Unacceptable Behavior

- Harassment, discrimination, or exclusionary behavior
- Trolling, insulting comments, or personal attacks
- Publishing others' private information
- Any conduct inappropriate in a professional setting

### Enforcement

Violations may result in temporary or permanent ban from the project. Report issues to project maintainers.

---

**Thank you for contributing to GuidedMapping!** 🚀
