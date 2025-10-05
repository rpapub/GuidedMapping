# The Fundamental Data Operations

A unified reference for reproducible data-processing pipelines.
Each operation describes its **intent**, **scope**, **inputs/outputs**, and **examples** relevant to structured automation datasets (e.g., Salesforce, UiPath, or JSON-based business objects).

---

## 1. Validation
**Purpose:** Ensure data complies with structural, schema, and business rules before processing.
**Typical actions:**
- Validate required fields, types, and formats.
- Check referential integrity (IDs, enums, ranges).
- Detect schema version mismatches.
**Input:** Raw or ingested records.
**Output:** Clean or rejected subsets with validation reports.

---

## 2. Normalization
**Purpose:** Align input shape and naming conventions for consistent downstream use.
**Typical actions:**
- Flatten or nest structures for analytics/interchange.
- Standardize casing, field names, units, date formats.
- Expand abbreviated codes into canonical values.
**Input:** Raw JSON, arrays, nested data.
**Output:** Uniform, schema-aligned records.

---

## 3. Deduplication
**Purpose:** Remove or merge duplicate entities based on key attributes.
**Typical actions:**
- Identify duplicates by primary or composite keys.
- Merge conflicting records deterministically.
- Maintain mapping between original and canonical IDs.
**Output:** Unique, consolidated dataset.

---

## 4. Transformation
**Purpose:** Derive, reshape, or enrich data to meet target requirements.
**Typical actions:**
- Rename, derive new fields, apply domain formulas.
- Change structural layout (wide ↔ long).
- Map categorical values to business taxonomy.
**Output:** Enriched dataset with consistent semantics.

---

## 5. Joining & Merging
**Purpose:** Combine data from multiple sources or entities.
**Typical actions:**
- Inner, left, or full joins between datasets.
- Merge/upsert by key for same-entity updates.
- Resolve foreign keys and relationships.
**Output:** Composite records with unified context.

---

## 6. Filtering & Sorting
**Purpose:** Select and order relevant subsets.
**Typical actions:**
- Filter by predicate, range, or pattern.
- Sort by key(s) for deterministic processing.
- Apply pagination or sampling strategies.
**Output:** Reduced, ordered dataset.

---

## 7. Aggregation & Windowing
**Purpose:** Summarize, compute metrics, or group within defined scopes.
**Typical actions:**
- Group by key(s) and compute aggregates (count, sum, avg).
- Apply rolling or tumbling windows over time-series data.
- Produce statistical or KPI summaries.
**Output:** Aggregated summaries or windowed metrics.

---

## 8. Redaction & Masking
**Purpose:** Protect confidential or personally identifiable information.
**Typical actions:**
- Replace or obfuscate PII fields.
- Hash sensitive IDs before persistence.
- Apply field-level access policies.
**Output:** Sanitized dataset safe for wider use.

---

## 9. Response Construction
**Purpose:** Build structured output for downstream consumers.
**Typical actions:**
- Compose response JSON, CSV, or event payloads.
- Add metadata, lineage, or summary blocks.
- Format for API, report, or message publication.
**Output:** Finalized consumable representation.

---

## 10. Persistence
**Purpose:** Write or publish processed data to storage or external systems.
**Typical actions:**
- Save to files, databases, or APIs.
- Manage versioned output directories.
- Ensure idempotent writes and recovery checkpoints.
**Output:** Durable data state with recorded provenance.

---

## 11. Lineage & Observability
**Purpose:** Trace data origin, measure quality, and record operational metrics.
**Typical actions:**
- Capture input → output relationships.
- Record run context, timing, and error counts.
- Produce logs, audit trails, or metrics dashboards.
**Output:** Execution metadata supporting reproducibility and governance.

---

## Additional Supporting Patterns

| Concept | Description |
|----------|-------------|
| **Schema Evolution** | Version and migrate schema definitions safely. |
| **Error Handling** | Classify and recover from transformation or validation failures. |
| **Idempotency** | Ensure repeated runs yield identical results. |
| **Determinism** | Maintain consistent outputs given identical inputs. |
| **Lineage Integrity** | Retain mapping of every derived record to its source(s). |

---

## Canonical Execution Order
1. **Validation**
2. **Normalization**
3. **Deduplication**
4. **Transformation**
5. **Joining & Merging**
6. **Filtering & Sorting**
7. **Aggregation & Windowing**
8. **Redaction & Masking**
9. **Response Construction**
10. **Persistence**
11. **Lineage & Observability**

---

**Author:** Christian Prior-Mamulyan
**License:** CC-BY
