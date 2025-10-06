# Documentation Standards

**Version:** 1.0
**Last Updated:** 2025-10-06
**Applies To:** All operation modules (`src/ops/*.ts`)

---

## Table of Contents

1. [Introduction](#introduction)
2. [When Documentation is Required](#when-documentation-is-required)
3. [Documentation Structure](#documentation-structure)
4. [Required Tags](#required-tags)
5. [Optional Tags](#optional-tags)
6. [Writing Guidelines](#writing-guidelines)
7. [Code Examples](#code-examples)
8. [Quality Checklist](#quality-checklist)
9. [Anti-Patterns](#anti-patterns)
10. [Tools & Automation](#tools--automation)
11. [References](#references)

---

## Introduction

Documentation is a **first-class artifact** in GuidedMapping. Every operation must be fully documented using JSDoc-style comments that serve multiple purposes:

- **Developer Understanding**: Help developers understand behavior without reading implementation
- **IDE Integration**: Enable IntelliSense tooltips and type information
- **Generated Documentation**: Automatically extract to markdown files via `deno task docs`
- **Code Review**: Provide criteria for assessing completeness and correctness
- **Maintenance**: Document edge cases and design decisions for future developers

### Documentation Philosophy

> "Documentation is code for humans. It must be precise, complete, and maintainable."

In GuidedMapping:
- Documentation lives **with** the code (not in separate wikis)
- Documentation is **extracted** automatically (single source of truth)
- Documentation is **tested** (examples match actual behavior)
- Documentation is **versioned** (changes tracked in git)

---

## When Documentation is Required

### ✅ MUST Document

All public operation functions:
- `src/ops/*.ts` - All 11 fundamental operations
- `export function run()` - Main operation entry points
- Complex helper functions (>10 lines or non-obvious logic)

### ⚠️ SHOULD Document

- Utility functions in `src/common/util.ts`
- Pipeline orchestrators
- Type definitions with non-obvious semantics

### 🔵 OPTIONAL

- Trivial getters/setters
- Single-line helper functions
- Private implementation details

---

## Documentation Structure

Every operation function follows this template:

```typescript
/**
 * @operation OPERATION_ID
 * @category CATEGORY_NAME
 * @description BRIEF_SUMMARY
 *
 * @purpose
 * DETAILED_OBJECTIVES
 *
 * @input
 * INPUT_SCHEMA_DESCRIPTION
 *
 * @output
 * OUTPUT_SCHEMA_DESCRIPTION
 *
 * @rules
 * NUMBERED_TRANSFORMATION_RULES
 *
 * @example
 * CONCRETE_EXAMPLES
 *
 * @edgecases
 * EDGE_CASE_BEHAVIORS
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  // implementation
}
```

### Tag Ordering

Tags MUST appear in this order for consistency:
1. `@operation`
2. `@category`
3. `@description`
4. `@purpose`
5. `@input`
6. `@output`
7. `@rules` (or `@algorithm`, `@transformations`)
8. `@example` (can have multiple)
9. `@edgecases`
10. Optional tags (`@complexity`, `@sideeffects`, etc.)

---

## Required Tags

### `@operation`

**Purpose**: Unique identifier for the operation
**Format**: `XX_operation_name` (matches filename without `.ts`)

```typescript
/**
 * @operation 04_transformation
 */
```

**Rules**:
- MUST match the filename (e.g., `04_transformation.ts` → `04_transformation`)
- Use lowercase with underscores
- Include 2-digit prefix for ordering

---

### `@category`

**Purpose**: Functional classification for grouping
**Format**: Title Case, 1-3 words

```typescript
/**
 * @category Data Enrichment
 */
```

**Standard Categories**:
- `Data Quality` - Validation, normalization, deduplication
- `Data Enrichment` - Transformation, derived fields
- `Data Integration` - Joining, merging
- `Data Filtering` - Filtering, sorting, windowing
- `Data Security` - Redaction, masking
- `Data Delivery` - Response construction, persistence
- `Data Observability` - Lineage, logging, metrics

---

### `@description`

**Purpose**: One-sentence summary of what the operation does
**Format**: Single sentence, present tense, imperative mood

```typescript
/**
 * @description Derives new fields from existing data and adds processing metadata to enable data lineage tracking
 */
```

**Guidelines**:
- Start with a verb (Derives, Validates, Filters, etc.)
- Be specific: "Derives fullName from FirstName + LastName" > "Transforms data"
- Mention key outputs or effects
- Keep under 120 characters when possible
- No period at the end

**Examples**:
- ✅ "Validates records against JSON Schema and reports violations"
- ✅ "Removes duplicate records based on configurable key fields"
- ❌ "Handles data" (too vague)
- ❌ "This function normalizes." (unnecessary words)

---

### `@purpose`

**Purpose**: Detailed explanation of why this operation exists and what problems it solves
**Format**: Bullet list of 3-5 objectives

```typescript
/**
 * @purpose
 * - Compute derived/calculated fields from multiple source fields (e.g., fullName from FirstName + LastName)
 * - Extract components from composite fields (e.g., domain from email address)
 * - Add processing lineage metadata for observability (processedAt timestamp, processSeed)
 * - Enrich records with contextual information without modifying original fields
 */
```

**Guidelines**:
- Each bullet is a complete sentence or phrase
- Start with action verbs
- Include concrete examples in parentheses
- Explain business/technical value
- Order from most to least important

---

### `@input`

**Purpose**: Describe input parameters and their constraints
**Format**: Bullet list with types and constraints

```typescript
/**
 * @input
 * - DataArray: Array of records with arbitrary schema (no validation required)
 * - RunContext: Execution context containing timestamp (ctx.now) and seed (ctx.seed)
 */
```

**Guidelines**:
- List each parameter with its type
- Explain structure for complex types
- Note optional vs required
- Document valid ranges, formats, or constraints
- Mention default values if applicable

**Example with constraints**:
```typescript
/**
 * @input
 * - input: DataArray (non-empty array of records)
 * - ctx: RunContext (must have valid seed string)
 * - keyFields: string[] (optional, defaults to ["id"])
 */
```

---

### `@output`

**Purpose**: Describe return value structure and semantics
**Format**: Bullet list describing output structure

```typescript
/**
 * @output
 * - data: Input records enriched with derived fields and metadata
 * - report: Transformation summary including operation name, seed, counts, and list of derived fields
 */
```

**Guidelines**:
- Describe both `data` and `report` fields
- Explain what changed from input
- Note any guarantees (ordering, uniqueness, etc.)
- Document error conditions

---

### `@rules`

**Purpose**: Numbered list of transformation rules or algorithm steps
**Format**: Numbered list with → arrows showing transformations

```typescript
/**
 * @rules
 * 1. If both FirstName and LastName fields exist → create fullName as "FirstName LastName"
 * 2. If only name field exists (no FirstName/LastName) → copy to fullName
 * 3. If email field exists and is string → extract domain (text after @)
 * 4. Always add processedAt field with ISO timestamp from ctx.now
 * 5. Always add processSeed field with seed from ctx.seed
 * 6. All transformations are non-destructive (original fields preserved)
 */
```

**Guidelines**:
- Use numbered list for sequential rules
- Use → arrow to show input → output transformations
- Be explicit about conditions (if/when/unless)
- Document order of operations if relevant
- Include non-obvious behaviors (e.g., "original fields preserved")

**Alternative Names**:
- `@algorithm` - For complex algorithms
- `@transformations` - For data transformations
- `@validations` - For validation rules

---

### `@example`

**Purpose**: Show concrete usage with real input/output
**Format**: Before/after code blocks with actual data

```typescript
/**
 * @example
 * Input record:
 *   {
 *     "FirstName": "Jane",
 *     "LastName": "Doe",
 *     "email": "jane.doe@acme.com",
 *     "id": "001"
 *   }
 *
 * Output record:
 *   {
 *     "FirstName": "Jane",
 *     "LastName": "Doe",
 *     "email": "jane.doe@acme.com",
 *     "id": "001",
 *     "fullName": "Jane Doe",
 *     "domain": "acme.com",
 *     "processedAt": "2025-10-05T21:54:09.203Z",
 *     "processSeed": "GuidedMapping-default"
 *   }
 */
```

**Guidelines**:
- Use **real data**, not placeholders like `<value>` or `xxx`
- Show complete input → output transformation
- Use proper JSON formatting
- Highlight what changed (added fields)
- Include multiple examples for different scenarios

**Multiple Examples**:
```typescript
/**
 * @example
 * // Scenario 1: Contact with both first and last name
 * Input: { FirstName: "Jane", LastName: "Doe" }
 * Output: { FirstName: "Jane", LastName: "Doe", fullName: "Jane Doe", ... }
 *
 * @example
 * // Scenario 2: Account with only name field
 * Input: { name: "Acme Corp" }
 * Output: { name: "Acme Corp", fullName: "Acme Corp", ... }
 */
```

---

### `@edgecases`

**Purpose**: Document non-happy-path behaviors
**Format**: Bullet list of edge cases and their handling

```typescript
/**
 * @edgecases
 * - Missing FirstName or LastName: fullName field not created
 * - Missing both FirstName/LastName but has name field: fullName = name
 * - Email without @ character: domain field not created
 * - Nested email (e.g., from.address): not processed (only top-level email field)
 * - Email as non-string type: domain field not created
 * - Empty/null email: domain field not created
 */
```

**Guidelines**:
- Document null/undefined handling
- Document empty arrays/objects
- Document type mismatches
- Document missing required fields
- Document boundary conditions (negative numbers, overflow, etc.)
- Use format: "Condition: Behavior"

---

## Optional Tags

### `@complexity`

Document time/space complexity for performance-critical operations:

```typescript
/**
 * @complexity
 * - Time: O(n) average, O(n²) worst case (all hash collisions)
 * - Space: O(n) for hash set storage
 */
```

---

### `@sideeffects`

Confirm purity or document side effects:

```typescript
/**
 * @sideeffects
 * None. Pure function - no mutations, no I/O, no global state.
 */
```

Or for impure functions:

```typescript
/**
 * @sideeffects
 * Writes files to out/ directory. Creates directories if they don't exist.
 */
```

---

### `@since`

Document when the operation was added:

```typescript
/**
 * @since v0.1.0
 */
```

---

### `@see`

Link to related operations or resources:

```typescript
/**
 * @see 02_normalization - For field standardization before transformation
 * @see https://schema.org/Person - Standard person schema
 */
```

---

### `@deprecated`

Mark deprecated operations:

```typescript
/**
 * @deprecated Use 04_transformation_v2 instead. Will be removed in v2.0.0.
 */
```

---

### `@security`

Document security considerations:

```typescript
/**
 * @security
 * Hash function is NOT cryptographically secure. Do not use for password hashing.
 * PII fields (email, name) are not redacted. Use 08_redaction for sensitive data.
 */
```

---

## Writing Guidelines

### Language & Style

**DO:**
- ✅ Use **present tense**: "Derives fields" not "Will derive fields"
- ✅ Use **active voice**: "Function extracts domain" not "Domain is extracted"
- ✅ Use **imperative mood** in descriptions: "Derive", "Validate", "Filter"
- ✅ Be **specific**: "Converts to lowercase" > "Normalizes"
- ✅ Use **consistent terminology**: Same terms as codebase (RunContext, DataArray, etc.)
- ✅ Include **units**: "timeout in milliseconds", "size in bytes"
- ✅ Explain **non-obvious choices**: "Uses MD5 for speed, not security"

**DON'T:**
- ❌ **Repeat the function name**: `transform() - Transforms data` (useless)
- ❌ **Describe implementation**: "Uses a for loop to iterate" (implementation detail)
- ❌ **Use vague terms**: "Handles data", "Processes input" (what does it DO?)
- ❌ **Write novels**: Be concise but complete
- ❌ **Use jargon** without context: Define domain-specific terms

---

### Specificity

**Vague (Bad)**:
```typescript
/**
 * @description Normalizes data
 */
```

**Specific (Good)**:
```typescript
/**
 * @description Standardizes field names to lowercase and trims whitespace from string values
 */
```

---

### Completeness

A complete docstring answers these questions:

1. **What** does this do? (one sentence)
2. **Why** does this exist? (purpose/motivation)
3. **When** should I use this? (use cases)
4. **How** do I use this? (example code)
5. **What** goes in? (input schema/constraints)
6. **What** comes out? (output schema)
7. **What** can go wrong? (edge cases, errors)
8. **What** are the limits? (performance, security)

---

## Code Examples

### ✅ GOOD Example (Complete)

From `src/ops/04_transformation.ts`:

```typescript
/**
 * @operation 04_transformation
 * @category Data Enrichment
 * @description Derives new fields from existing data and adds processing metadata to enable data lineage tracking
 *
 * @purpose
 * - Compute derived/calculated fields from multiple source fields (e.g., fullName from FirstName + LastName)
 * - Extract components from composite fields (e.g., domain from email address)
 * - Add processing lineage metadata for observability (processedAt timestamp, processSeed)
 * - Enrich records with contextual information without modifying original fields
 *
 * @input
 * - DataArray: Array of records with arbitrary schema (no validation required)
 * - RunContext: Execution context containing timestamp (ctx.now) and seed (ctx.seed)
 *
 * @output
 * - data: Input records enriched with derived fields and metadata
 * - report: Transformation summary including operation name, seed, counts, and list of derived fields
 *
 * @rules
 * 1. If both FirstName and LastName fields exist → create fullName as "FirstName LastName"
 * 2. If only name field exists (no FirstName/LastName) → copy to fullName
 * 3. If email field exists and is string → extract domain (text after @)
 * 4. Always add processedAt field with ISO timestamp from ctx.now
 * 5. Always add processSeed field with seed from ctx.seed
 * 6. All transformations are non-destructive (original fields preserved)
 *
 * @example
 * Input record:
 *   {
 *     "FirstName": "Jane",
 *     "LastName": "Doe",
 *     "email": "jane.doe@acme.com",
 *     "id": "001"
 *   }
 *
 * Output record:
 *   {
 *     "FirstName": "Jane",
 *     "LastName": "Doe",
 *     "email": "jane.doe@acme.com",
 *     "id": "001",
 *     "fullName": "Jane Doe",
 *     "domain": "acme.com",
 *     "processedAt": "2025-10-05T21:54:09.203Z",
 *     "processSeed": "GuidedMapping-default"
 *   }
 *
 * @edgecases
 * - Missing FirstName or LastName: fullName field not created
 * - Missing both FirstName/LastName but has name field: fullName = name
 * - Email without @ character: domain field not created
 * - Nested email (e.g., from.address): not processed (only top-level email field)
 * - Email as non-string type: domain field not created
 * - Empty/null email: domain field not created
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  // implementation
}
```

**Why this is good**:
- ✅ All required tags present and ordered correctly
- ✅ Specific description with concrete details
- ✅ Clear purpose bullets with examples in parentheses
- ✅ Explicit transformation rules with → arrows
- ✅ Real before/after example with actual data
- ✅ Comprehensive edge cases (6 scenarios)
- ✅ No vague language or redundancy

---

### ❌ BAD Example (Incomplete)

```typescript
/**
 * Transforms data
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  // implementation
}
```

**Why this is bad**:
- ❌ No @operation tag
- ❌ No category classification
- ❌ Vague description ("transforms data" - how?)
- ❌ No purpose, input, output documentation
- ❌ No transformation rules
- ❌ No examples
- ❌ No edge cases

---

### ❌ BAD Example (Vague)

```typescript
/**
 * @operation 04_transformation
 * @description Handles transformation logic
 *
 * @purpose
 * - Transform data
 * - Process records
 *
 * @input
 * - Data to transform
 *
 * @output
 * - Transformed data
 */
export function run(input: DataArray, ctx: RunContext): OperationResult {
  // implementation
}
```

**Why this is bad**:
- ❌ "Handles transformation logic" - what logic? what transformation?
- ❌ "Transform data" - circular definition, not helpful
- ❌ "Data to transform" - doesn't specify structure or constraints
- ❌ No concrete examples
- ❌ No edge cases
- ❌ No transformation rules

---

## Quality Checklist

Use this checklist when writing or reviewing documentation:

### Required Elements
- [ ] `@operation` tag matches filename
- [ ] `@category` is one of the standard categories
- [ ] `@description` is specific and starts with a verb
- [ ] `@purpose` has 3-5 bullets explaining why this exists
- [ ] `@input` documents all parameters with types and constraints
- [ ] `@output` describes return value structure
- [ ] `@rules` or `@algorithm` lists transformation steps
- [ ] `@example` shows real before/after data (not placeholders)
- [ ] `@edgecases` covers null/empty/missing/invalid inputs

### Content Quality
- [ ] No vague language ("handles", "processes", "deals with")
- [ ] Specific examples with real data (not "foo", "bar", "xxx")
- [ ] Edge cases explain behavior, not just conditions
- [ ] Present tense, active voice throughout
- [ ] Consistent terminology with codebase
- [ ] No redundancy with function name or implementation

### Maintainability
- [ ] Examples match actual function behavior
- [ ] Version tags added if applicable (`@since`)
- [ ] Links to related functions (`@see`)
- [ ] Deprecation warnings if applicable

---

## Anti-Patterns

### 🚫 Repeating the Obvious

**Bad**:
```typescript
/**
 * @description Gets the name
 */
function getName(): string {
  return this.name;
}
```

**Good**:
```typescript
/**
 * @description Returns the normalized full name in "FirstName LastName" format
 *
 * @returns Trimmed, title-cased full name or empty string if name fields are missing
 */
function getName(): string {
  // implementation
}
```

---

### 🚫 Implementation Details

**Bad**:
```typescript
/**
 * @description Uses a for loop to iterate over records and push them to a new array
 */
```

**Good**:
```typescript
/**
 * @description Filters records where isActive is true, preserving insertion order
 */
```

---

### 🚫 Placeholder Examples

**Bad**:
```typescript
/**
 * @example
 * Input: { field1: "value1", field2: "value2" }
 * Output: { field1: "value1", field2: "value2", field3: "value3" }
 */
```

**Good**:
```typescript
/**
 * @example
 * Input: { FirstName: "Jane", LastName: "Doe" }
 * Output: { FirstName: "Jane", LastName: "Doe", fullName: "Jane Doe" }
 */
```

---

### 🚫 Missing Edge Cases

**Bad**:
```typescript
/**
 * @edgecases
 * - Handles edge cases appropriately
 */
```

**Good**:
```typescript
/**
 * @edgecases
 * - Empty array: Returns empty array with inputCount=0 in report
 * - Null records: Skipped with warning in report
 * - Missing key field: Uses empty string as key value
 */
```

---

## Tools & Automation

### Generate Documentation

Extract docstrings to markdown files:

```bash
deno task docs
```

This:
1. Parses all `src/ops/*.ts` files
2. Extracts JSDoc comments
3. Generates `docs/operations/*.md` files
4. Creates `docs/index.md` catalog

### Check Documentation

Validate documentation without writing files:

```bash
deno task docs:check
```

This:
1. Parses all operation files
2. Reports which files have JSDoc
3. Reports which files are missing JSDoc
4. Exits with status code 0 if all documented

### IDE Integration

Modern IDEs parse JSDoc comments for:
- **Hover tooltips**: Show documentation on mouse hover
- **IntelliSense**: Auto-complete with descriptions
- **Type checking**: Validate parameter types
- **Quick info**: F12 to jump to definition with docs

### Pre-Commit Hooks

Add to `.git/hooks/pre-commit`:

```bash
#!/bin/bash
deno task docs:check
if [ $? -ne 0 ]; then
  echo "❌ Some operations are missing JSDoc documentation"
  exit 1
fi
```

---

## References

### Internal

- [ADR-001: Documentation Strategy](../adr/ADR-001-documentation-strategy.md)
- [Generated Operations Documentation](../index.md)
- [Example: 04_transformation.ts](../../src/ops/04_transformation.ts)

### External Standards

- [JSDoc Official](https://jsdoc.app/)
- [TypeScript JSDoc Reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
- [TSDoc Standard](https://tsdoc.org/)
- [Google JavaScript Style Guide - Comments](https://google.github.io/styleguide/jsguide.html#jsdoc)

### Related Styleguide Topics

- Code Style (coming soon)
- Testing Standards (coming soon)
- Type Safety (coming soon)

---

**Last Updated:** 2025-10-06
**Maintainer:** Christian Prior-Mamulyan
**Version:** 1.0
