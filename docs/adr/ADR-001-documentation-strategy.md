# ADR-001: JSDoc-Style Documentation with Automated Extraction

**Date:** 2025-10-06
**Status:** Accepted
**Authors:** Christian Prior-Mamulyan

## Context

The GuidedMapping repository implements 11 fundamental data transformation operations (`src/ops/01_*.ts` through `src/ops/11_*.ts`). Each operation is a pure function with specific transformation logic, input/output contracts, and edge case behaviors.

### Problem

- Operation implementations lack structured documentation
- Transformation rules are implicit in code only
- No published documentation for users/developers
- Risk of code-documentation drift over time
- Need documentation suitable for publication and developer use

### Requirements

1. Document each operation's purpose, rules, inputs/outputs, examples, edge cases
2. Keep documentation synchronized with code changes
3. Generate publishable documentation (markdown → HTML/PDF)
4. Maintain single source of truth (avoid duplicate content)
5. Developer-friendly (visible in IDE, greppable)

## Decision

We will use **JSDoc-style structured comments** embedded in operation source files, with **automated extraction to Markdown documentation**.

### Implementation Approach

1. **JSDoc Comment Structure** - Add standardized documentation blocks to each `src/ops/*.ts` file:
   ```typescript
   /**
    * @operation 04_transformation
    * @category Data Enrichment
    * @description Brief summary
    * @purpose Bullet list of objectives
    * @input Schema/type descriptions
    * @output Result structure
    * @rules Numbered transformation rules
    * @example Before/after with real data
    * @edgecases Behavior notes
    */
   ```

2. **Documentation Extraction Tool** (`docs/extract.ts`):
   - Parses JSDoc comments from all operation files
   - Generates individual markdown files: `docs/operations/XX_*.md`
   - Creates catalog index: `docs/index.md`
   - Run via: `deno task docs`

3. **Generated Documentation Structure:**
   ```
   docs/
     adr/
       ADR-001-documentation-strategy.md
     operations/
       01_validation.md
       02_normalization.md
       ...
       11_lineage_observability.md
     index.md
     extract.ts
   ```

4. **Synchronization Strategy:**
   - **Primary:** Manual task `deno task docs` before commits
   - **Optional:** Git pre-commit hook validation
   - **Optional:** CI/CD check for documentation freshness

## Consequences

### Positive

- ✅ Single source of truth (documentation lives with code)
- ✅ IDE integration (JSDoc visible in hover tooltips)
- ✅ Searchable via code grep
- ✅ Publisher-ready markdown output
- ✅ Testable examples (can validate against actual output)
- ✅ Standard format familiar to TypeScript/Deno developers

### Negative

- ⚠️ Requires discipline to update JSDoc when code changes
- ⚠️ Additional tooling (extraction script) to maintain
- ⚠️ Documentation embedded in code increases file length

### Neutral

- Manual extraction step required (not automatic)
- Markdown format requires separate tooling for PDF/HTML (pandoc, etc.)

## Alternatives Considered

1. **Separate Markdown files** - Rejected: High risk of drift, duplicate maintenance
2. **TSDoc** - Considered: More TypeScript-native, but requires heavier tooling
3. **README-only** - Rejected: Insufficient detail, poor discoverability
4. **Wiki/External docs** - Rejected: Not version-controlled with code

## Implementation Plan

1. ✅ Create this ADR (ADR-001)
2. Add JSDoc template to one operation (04_transformation.ts)
3. Build `docs/extract.ts` tool
4. Verify extraction and markdown output
5. Apply JSDoc to all 11 operations
6. Add `deno task docs` to deno.jsonc
7. Update README.md with link to docs/

## References

- [Architecture Decision Records (ADR)](https://adr.github.io/)
- [JSDoc](https://jsdoc.app/)
- [TypeScript JSDoc Reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
