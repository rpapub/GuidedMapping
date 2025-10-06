# GuidedMapping

A modular, deterministic data transformation pipeline implementing the **Eleven Fundamental Data Operations** for structured data processing.

## Overview

This Deno-based TypeScript repository provides a complete pipeline architecture for transforming structured data through 11 core operations:

1. **Validation** - Validate data against JSON schemas
2. **Normalization** - Align field names, types, and formats
3. **Deduplication** - Remove duplicate records
4. **Transformation** - Derive and enrich data fields
5. **Joining & Merging** - Combine multiple datasets
6. **Filtering & Sorting** - Apply criteria and ordering
7. **Aggregation & Windowing** - Calculate metrics and aggregates
8. **Redaction & Masking** - Protect sensitive information
9. **Response Construction** - Assemble final output structures
10. **Persistence** - Write results to storage
11. **Lineage & Observability** - Track data provenance and metrics

## Architecture

- **`src/common/`** - Shared utilities (I/O, logging, context, schema validation)
- **`src/ops/`** - Pure function modules for each operation
- **`src/pipelines/`** - Orchestration pipelines for different data domains
- **`src/runners/`** - CLI entrypoints for execution
- **`src/visualizers/`** - Auto-generation of operation visualizations
- **`corpus/`** - Synthetic input data (Salesforce, MS Graph, etc.)
- **`out/`** - Pipeline execution results
- **`docs/`** - Auto-generated documentation and visualizations

## Usage

### Run Full Pipeline

```bash
# Salesforce data pipeline
deno task salesforce

# MS Graph data pipeline
deno task msgraph

# With visualization generation
deno task salesforce:viz

# Or directly:
deno run -A src/runners/run_pipeline.ts salesforce --seed GuidedMapping-001

# With visualizations:
deno run -A src/runners/run_pipeline.ts salesforce --seed GuidedMapping-001 --generate-viz
```

### Run Single Operation

```bash
deno task op 02_normalization corpus/salesforce/Account_array.json

# Or:
deno run -A src/runners/run_op.ts 03_deduplication corpus/msgraph/messages.json
```

### Run Tests

```bash
deno task test
```

### Format & Lint

```bash
deno task fmt
```

## Output Structure

Pipeline runs create timestamped output directories:

```
out/
  runs/
    2025-10-05T12-00-00Z/
      01_validation/
        Account.json
        report.json
      02_normalization/
        Account.json
        report.json
      ...
      lineage.json
  latest/ -> symlink to most recent run
```

## Key Features

- **Deterministic**: Same seed produces identical results
- **Pure Functions**: No side effects, all state via `RunContext`
- **Modular**: Each operation is independently testable
- **Type Safe**: Full TypeScript with strict mode
- **Observable**: Complete lineage tracking and metrics

## Documentation

Detailed documentation for each operation is available in [docs/index.md](docs/index.md).

Documentation is automatically generated from JSDoc comments in the source code:

```bash
# Generate/update documentation
deno task docs

# Check documentation without writing files
deno task docs:check
```

See [ADR-001](docs/adr/ADR-001-documentation-strategy.md) for the documentation architecture decision.

### Visualizations

Auto-generated visualizations show input/output transformations for each operation based on real pipeline runs. Generate visualizations using the `--generate-viz` flag:

```bash
deno run -A src/runners/run_pipeline.ts salesforce --generate-viz
```

This creates input-output comparison markdown files in [docs/visualizations/](docs/visualizations/), including:
- Sample record transformations (before/after JSON)
- Field-level change analysis (added, modified, removed fields)
- Operation metrics and statistics

Browse all visualizations at [docs/visualizations/index.md](docs/visualizations/index.md).

## Code Styleguide

Coding standards and best practices are documented in [docs/styleguide/](docs/styleguide/):

- **[Documentation Standards](docs/styleguide/01-documentation.md)** - JSDoc formatting, required tags, quality checklist
- **Code Style** (coming soon) - Formatting, naming conventions, code organization
- **Testing Standards** (coming soon) - Unit testing, fixtures, test patterns
- **Type Safety** (coming soon) - TypeScript best practices

Contributors should review the styleguide before making changes to ensure consistency across the codebase.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Development setup and workflow
- Code standards and testing requirements
- Pull request process
- How to add new operations

## Author

Christian Prior-Mamulyan

## License

Creative Commons Attribution (CC-BY)
