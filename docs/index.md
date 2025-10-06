# GuidedMapping Documentation

Complete documentation for the GuidedMapping data transformation pipeline.

## Architecture & Pipeline

- **[Pipeline Architecture](./pipeline-architecture.md)** - Visual overview of the 11-operation pipeline with Mermaid diagrams
- **[Operation Visualizations](./visualizations/index.md)** - Auto-generated input/output comparisons from real pipeline runs

## Code Styleguide

- **[Styleguide Overview](./styleguide/README.md)** - Coding standards and best practices
- **[Documentation Standards](./styleguide/01-documentation.md)** - JSDoc formatting and quality guidelines
- **[Visual Documentation Standards](./styleguide/02-visual-documentation.md)** - Diagram guidelines and visualization best practices

## Architecture Decision Records

- **[ADR-001: Documentation Strategy](./adr/ADR-001-documentation-strategy.md)** - JSDoc-style documentation with automated extraction

## Operations Reference

Auto-generated documentation from JSDoc comments in operation source files.

### [01_validation](./operations/01_validation.md)

**Category:** Data Quality

Validates input records against a JSON Schema and reports validation errors

### [02_normalization](./operations/02_normalization.md)

**Category:** Data Quality

Standardizes field names and formats to ensure consistent data representation across different source systems

### [03_deduplication](./operations/03_deduplication.md)

**Category:** Data Quality

Removes duplicate records based on configurable key fields using deterministic hash-based matching

### [04_transformation](./operations/04_transformation.md)

**Category:** Data Enrichment

Derives new fields from existing data and adds processing metadata to enable data lineage tracking

### [05_join_merge](./operations/05_join_merge.md)

**Category:** Data Integration

Combines records from two datasets using a left join strategy based on configurable key fields

### [06_filter_sort](./operations/06_filter_sort.md)

**Category:** Data Filtering

Filters records based on custom criteria and sorts results by specified field using stable sort algorithm

### [07_aggregation_window](./operations/07_aggregation_window.md)

**Category:** Data Filtering

Groups records by a field value and calculates aggregate metrics (count) for each group

### [08_redaction](./operations/08_redaction.md)

**Category:** Data Security

Masks sensitive field values to protect personally identifiable information (PII) and other confidential data

### [09_response_construct](./operations/09_response_construct.md)

**Category:** Data Delivery

Constructs API-ready response objects with metadata and optional field mapping based on templates

### [10_persistence](./operations/10_persistence.md)

**Category:** Data Delivery

Writes processed data to JSON files in the operation's output directory for durable storage

### [11_lineage_observability](./operations/11_lineage_observability.md)

**Category:** Data Observability

Tracks data lineage and operation metadata across pipeline execution for observability and debugging


---

*Last generated: 2025-10-06T10:20:54.620Z*
