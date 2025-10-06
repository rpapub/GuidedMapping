# GuidedMapping Code Styleguide

**Version:** 1.0
**Purpose:** Establish consistent coding standards across the GuidedMapping repository
**Audience:** All contributors and maintainers

---

## Overview

This styleguide defines the coding standards, best practices, and conventions for the GuidedMapping project. Following these guidelines ensures:

- **Consistency**: Code looks and feels uniform across the entire codebase
- **Quality**: High standards for documentation, testing, and type safety
- **Maintainability**: Future developers can understand and modify code easily
- **Collaboration**: Clear expectations for code reviews and contributions

---

## Styleguide Sections

### [01-documentation.md](/styleguide/01-documentation)

**Documentation Standards**

Comprehensive guide to writing high-quality JSDoc documentation for operations, functions, and modules.

**Topics covered:**
- Required and optional JSDoc tags
- Documentation structure and formatting
- Writing guidelines (language, style, specificity)
- Code examples (good vs bad)
- Quality checklist
- Anti-patterns to avoid
- Automation tools (`deno task docs`)

**When to read this:**
- Before documenting any operation function
- During code review to assess documentation quality
- When adding new operations to ensure consistency

---

### [02-visual-documentation.md](/styleguide/02-visual-documentation)

**Visual Documentation Standards**

Guidelines for creating educational diagrams and visualizations to enhance operation documentation.

**Topics covered:**
- Diagram selection matrix (when to use which type)
- Mermaid diagram syntax and examples
- ASCII/Unicode box diagrams and templates
- Marble diagrams for filter/map/reduce operations
- Before/after comparison tables
- Best practices and anti-patterns
- Color coding standards
- Tool recommendations

**When to read this:**
- Before adding visual diagrams to operation documentation
- When designing educational materials
- To choose appropriate visualization for complex transformations
- When reviewing documentation that includes diagrams

---

### Code Style (Coming Soon)

Standards for TypeScript code formatting, naming conventions, and code organization.

---

### Testing Standards (Coming Soon)

Guidelines for writing unit tests, integration tests, and test fixtures.

---

### Type Safety (Coming Soon)

Best practices for TypeScript type definitions, generics, and type inference.

---

## How to Use This Styleguide

### For New Contributors

1. Read the [Documentation Standards](/styleguide/01-documentation) before writing any code
2. Review [Visual Documentation Standards](/styleguide/02-visual-documentation) when adding diagrams
3. Use the quality checklists to self-review your work
4. Reference examples when unsure about conventions
5. Ask maintainers if guidelines are unclear

### For Code Reviewers

1. Check that code follows the relevant styleguide sections
2. Use the anti-patterns list to identify issues
3. Point to specific styleguide sections in review comments
4. Suggest improvements aligned with styleguide principles

### For Maintainers

1. Keep styleguide up-to-date with evolving best practices
2. Add new sections as the project grows
3. Update examples when patterns change
4. Ensure CI/CD checks enforce styleguide rules

---

## Enforcement

### Automated Checks

Some styleguide rules are enforced automatically:

```bash
# Check documentation completeness
deno task docs:check

# Format code
deno fmt

# Lint code
deno lint

# Run all tests
deno task test
```

### Manual Review

Other guidelines require human judgment during code review:
- Documentation quality and completeness
- Example accuracy and clarity
- Edge case coverage
- Naming clarity

---

## Contributing to the Styleguide

The styleguide evolves with the project. To propose changes:

1. Create an [Architecture Decision Record (ADR)](/adr/) for significant changes
2. Open a pull request with the proposed update
3. Discuss with maintainers in PR comments
4. Update related documentation and examples

---

## Relationship to Other Documentation

- **[README.md](../../README.md)**: Project overview and quick start
- **[docs/index.md](/)**: Generated operation documentation
- **[docs/adr/](/adr/)**: Architecture decision records
- **[docs/operations/](/operations/)**: Auto-generated from JSDoc

The styleguide defines **how to write** documentation and code.
The other docs show **what has been written**.

---

## Version History

| Version | Date       | Changes                           |
|---------|------------|-----------------------------------|
| 1.0     | 2025-10-06 | Initial styleguide with documentation standards |

---

## References

- [JSDoc Official](https://jsdoc.app/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Deno Style Guide](https://deno.land/manual/references/contributing/style_guide)
- [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html)

---

**Maintainer:** Christian Prior-Mamulyan
**Last Updated:** 2025-10-06
