# GuidedMapping Pipeline Architecture

Visual overview of the complete data transformation pipeline and its 11 fundamental operations.

---

## Complete Pipeline Flow

```mermaid
graph TB
    Start([Raw Data Input]) --> V

    subgraph DQ["📊 Data Quality"]
        V[01_validation<br/>Schema Check] --> N[02_normalization<br/>Field Standardization]
        N --> D[03_deduplication<br/>Duplicate Removal]
    end

    subgraph DE["✨ Data Enrichment"]
        D --> T[04_transformation<br/>Field Derivation]
        T --> J[05_join_merge<br/>Dataset Combination]
    end

    subgraph DF["🔍 Data Filtering"]
        J --> F[06_filter_sort<br/>Criteria & Ordering]
        F --> A[07_aggregation_window<br/>Grouping & Metrics]
    end

    subgraph DS["🔒 Data Security"]
        A --> R[08_redaction<br/>PII Masking]
    end

    subgraph DD["📦 Data Delivery"]
        R --> RC[09_response_construct<br/>API Response Assembly]
        RC --> P[10_persistence<br/>Storage Writer]
    end

    subgraph DO["📈 Data Observability"]
        P --> L[11_lineage_observability<br/>Provenance Tracking]
    end

    L --> End([Processed Data Output])

    style Start fill:#e1f5ff
    style End fill:#e7f9e7
    style V fill:#fff4e1
    style N fill:#fff4e1
    style D fill:#fff4e1
    style T fill:#e8f4ff
    style J fill:#e8f4ff
    style F fill:#f0f8ff
    style A fill:#f0f8ff
    style R fill:#ffe8e8
    style RC fill:#f0fff0
    style P fill:#f0fff0
    style L fill:#fff0f8
```

---

## Data Flow Example

Sample record transformation through the complete pipeline:

```mermaid
flowchart TD
    A["🔵 Raw Input<br/>{<br/>  'FirstName': 'JANE',<br/>  'Email': ' JANE@EXAMPLE.COM ',<br/>  'Status': 'active'<br/>}"] --> B

    B[01_validation<br/>✓ Schema valid] --> C

    C["02_normalization<br/>✓ email → lowercase, trim<br/>✓ FirstName → firstName"] --> D

    D["03_deduplication<br/>✓ hash(email) → first occurrence<br/>no duplicates found"] --> E

    E["04_transformation<br/>+ fullName: 'Jane'<br/>+ domain: 'example.com'<br/>+ _processedAt: timestamp"] --> F

    F["05_join_merge<br/>(skip - no secondary dataset)"] --> G

    G["06_filter_sort<br/>✓ status === 'active'<br/>sort by: email"] --> H

    H["07_aggregation_window<br/>group by: status<br/>count: 1"] --> I

    I["08_redaction<br/>email: 'jane***@***'"] --> J

    J["09_response_construct<br/>+ metadata: { processedAt, seed }"] --> K

    K["10_persistence<br/>→ Write to: out/runs/.../final.json"] --> L

    L["11_lineage_observability<br/>Record lineage chain"] --> M

    M["🟢 Final Output<br/>{<br/>  'firstName': 'Jane',<br/>  'email': 'jane***@***',<br/>  'fullName': 'Jane',<br/>  'domain': 'example.com',<br/>  'status': 'active',<br/>  'metadata': {...}<br/>}"]

    style A fill:#e1f5ff
    style M fill:#e7f9e7
    style I fill:#ffe8e8
```

---

## Operation Categories

### 📊 Data Quality (Operations 1-3)

**Purpose**: Ensure data integrity and eliminate redundancy

```mermaid
graph LR
    A[Unvalidated<br/>Inconsistent<br/>Duplicated] --> B[01_validation]
    B --> C[02_normalization]
    C --> D[03_deduplication]
    D --> E[Clean<br/>Standardized<br/>Unique]

    style A fill:#ffe1e1
    style E fill:#e7f9e7
```

**Key Metrics**:
- Validation: `validCount`, `errorCount`
- Normalization: `fieldsNormalized`
- Deduplication: `duplicatesRemoved`

---

### ✨ Data Enrichment (Operations 4-5)

**Purpose**: Add derived data and combine multiple sources

```mermaid
graph LR
    A[Basic Data] --> B[04_transformation]
    B --> C[Derived Fields<br/>Added]
    C --> D[05_join_merge]
    E[Secondary<br/>Dataset] --> D
    D --> F[Enriched<br/>Combined Data]

    style A fill:#e1f5ff
    style E fill:#fff4e1
    style F fill:#e7f9e7
```

**Examples**:
- Transformation: `fullName` from `firstName + lastName`, `domain` from `email`
- Join/Merge: Add order history to customer records

---

### 🔍 Data Filtering (Operations 6-7)

**Purpose**: Apply business logic and calculate metrics

```mermaid
graph LR
    A[All Records] --> B[06_filter_sort]
    B --> C[Matching<br/>Criteria Only]
    C --> D[07_aggregation_window]
    D --> E[Grouped<br/>With Metrics]

    style A fill:#e1f5ff
    style E fill:#e7f9e7
```

**Patterns**:
- Filter: Status = "active", Date > threshold
- Sort: Alphabetical, by timestamp, by metric
- Aggregate: COUNT, SUM, GROUP BY status/category

---

### 🔒 Data Security (Operation 8)

**Purpose**: Protect sensitive information (PII, confidential data)

```mermaid
graph LR
    A["Plain Text<br/>email: 'alice@example.com'<br/>phone: '555-1234'"] --> B[08_redaction]
    B --> C["Masked<br/>email: 'alic***@***'<br/>phone: '555-****'"]

    style A fill:#ffe1e1
    style C fill:#e7f9e7
```

**Default Sensitive Fields**: `email`, `Email`, `phone`, `ssn`

---

### 📦 Data Delivery (Operations 9-10)

**Purpose**: Package and persist results

```mermaid
graph LR
    A[Processed<br/>Records] --> B[09_response_construct]
    B --> C[API Response<br/>With Metadata]
    C --> D[10_persistence]
    D --> E[💾 JSON Output<br/>POSTed to API]

    style A fill:#e1f5ff
    style E fill:#e7f9e7
```

**Output Structure**:
```json
{
  "data": [...],
  "metadata": {
    "processedAt": "2025-10-06T10:00:00Z",
    "seed": "GuidedMapping-001",
    "domain": "example"
  }
}
```

---

### 📈 Data Observability (Operation 11)

**Purpose**: Track data provenance and execution metrics

```mermaid
graph TB
    A[All Operations] -->|Collect Metrics| B[11_lineage_observability]
    B --> C[Lineage Chain]
    B --> D[Execution Report]
    B --> E[Audit Trail]

    C --> F[lineage.json]
    D --> F
    E --> F

    style F fill:#e7f9e7
```

**Tracked Information**:
- Operation sequence and timing
- Record counts at each stage
- Transformation rules applied
- Data source provenance

---

## Pipeline Execution Modes

### Sequential Processing

Default mode - operations execute in order:

```mermaid
gantt
    title Pipeline Execution Timeline
    dateFormat X
    axisFormat %L ms

    section Data Quality
    01_validation      :a1, 0, 50
    02_normalization   :a2, after a1, 40
    03_deduplication   :a3, after a2, 60

    section Enrichment
    04_transformation  :b1, after a3, 45
    05_join_merge      :b2, after b1, 70

    section Filtering
    06_filter_sort     :c1, after b2, 55
    07_aggregation     :c2, after c1, 50

    section Security & Delivery
    08_redaction       :d1, after c2, 30
    09_response        :d2, after d1, 25
    10_persistence     :d3, after d2, 40

    section Observability
    11_lineage         :e1, after d3, 35
```

### Error Handling

```mermaid
flowchart TD
    A[Operation N] --> B{Success?}
    B -->|Yes| C[Continue to N+1]
    B -->|No| D{Critical Error?}
    D -->|Yes| E[Pipeline STOP<br/>Report Error]
    D -->|No| F[Log Warning<br/>Continue with Empty/Default]
    F --> C

    style E fill:#ffe1e1
    style C fill:#e7f9e7
```

---

## Data Volume Changes

How record counts change through the pipeline:

```mermaid
graph TD
    A["Input: 1000 records"] --> B
    B["01_validation<br/>1000 → 1000<br/>(passthrough)"] --> C
    C["02_normalization<br/>1000 → 1000<br/>(transform)"] --> D
    D["03_deduplication<br/>1000 → 850<br/>(-150 duplicates)"] --> E
    E["04_transformation<br/>850 → 850<br/>(enrich)"] --> F
    F["05_join_merge<br/>850 → 850<br/>(left join)"] --> G
    G["06_filter_sort<br/>850 → 600<br/>(-250 filtered)"] --> H
    H["07_aggregation<br/>600 → 5<br/>(grouped)"] --> I
    I["08_redaction<br/>5 → 5<br/>(masked)"] --> J
    J["09_response_construct<br/>5 → 5<br/>(wrapped)"] --> K
    K["10_persistence<br/>5 → 5<br/>(saved)"] --> L
    L["11_lineage<br/>5 → 5<br/>(tracked)"] --> M
    M["Output: 5 records"]

    style A fill:#e1f5ff
    style M fill:#e7f9e7
    style D fill:#fff4e1
    style G fill:#fff4e1
    style H fill:#ffe8e8
```

**Volume Reduction Points**:
- **Deduplication** (-15%): Remove duplicate entries
- **Filtering** (-29%): Apply business criteria
- **Aggregation** (-99%): Group into summary records

---

## Pipeline Variants

### Minimal Pipeline (Fast Path)

For already-clean data:

```mermaid
graph LR
    A[Input] --> T[04_transformation]
    T --> F[06_filter_sort]
    F --> P[10_persistence]
    P --> L[11_lineage]
    L --> Z[Output]

    style A fill:#e1f5ff
    style Z fill:#e7f9e7
```

### Full Validation Pipeline

For untrusted data sources:

```mermaid
graph LR
    A[Input] --> V[01_validation]
    V --> N[02_normalization]
    N --> D[03_deduplication]
    D --> T[04_transformation]
    T --> R[08_redaction]
    R --> P[10_persistence]
    P --> L[11_lineage]
    L --> Z[Output]

    style A fill:#e1f5ff
    style Z fill:#e7f9e7
```

### Analytics Pipeline

For reporting and metrics:

```mermaid
graph LR
    A[Input] --> N[02_normalization]
    N --> F[06_filter_sort]
    F --> AG[07_aggregation]
    AG --> RC[09_response_construct]
    RC --> P[10_persistence]
    P --> Z[Output]

    style A fill:#e1f5ff
    style Z fill:#e7f9e7
```

---

## Context Flow

`RunContext` carries state through the pipeline:

```mermaid
graph TB
    A[RunContext Creation] --> B[seed: string<br/>timestamp: ISO8601<br/>outputDir: path]
    B --> C{For Each Operation}
    C --> D[Pass Context]
    D --> E[Operation Uses:<br/>- seed for determinism<br/>- timestamp for metadata<br/>- outputDir for files]
    E --> F[Return Result]
    F --> C
    C --> G[Lineage Aggregates<br/>All Reports]

    style A fill:#e1f5ff
    style G fill:#e7f9e7
```

**Context Properties**:
```typescript
interface RunContext {
  seed: string;           // e.g., "GuidedMapping-001"
  timestamp: string;      // e.g., "2025-10-06T10:00:00Z"
  outputDir: string;      // e.g., "out/runs/2025-10-06T10-00-00Z"
}
```

---

## Output Directory Structure

Pipeline creates organized output hierarchy:

```
out/
└── runs/
    └── 2025-10-06T10-00-00Z/          # timestamp-based run
        ├── 01_validation/
        │   ├── data.json               # validated records
        │   └── report.json             # validation metrics
        ├── 02_normalization/
        │   ├── data.json
        │   └── report.json
        ├── 03_deduplication/
        │   ├── data.json
        │   └── report.json
        ├── ...                         # (operations 4-10)
        ├── 11_lineage_observability/
        │   └── lineage.json            # complete audit trail
        └── pipeline_summary.json       # overall execution report
```

---

## Determinism Guarantee

Same seed produces identical results:

```mermaid
graph TB
    subgraph Run1["Run 1: seed='GuidedMapping-001'"]
        A1[Input Data] --> P1[Pipeline]
        P1 --> O1["Output: Hash X"]
    end

    subgraph Run2["Run 2: seed='GuidedMapping-001'"]
        A2[Same Input Data] --> P2[Pipeline]
        P2 --> O2["Output: Hash X"]
    end

    O1 -.->|Identical| O2

    style O1 fill:#e7f9e7
    style O2 fill:#e7f9e7
```

**Ensured By**:
- Deterministic hash function (uses seed)
- Stable sort algorithm
- No randomness or timestamps in transformations
- Same input + same seed = same output

---

## Performance Characteristics

**Time Complexity per Operation** (for n records):

| Operation             | Complexity | Notes                        |
| --------------------- | ---------- | ---------------------------- |
| 01_validation         | O(n)       | Schema validation per record |
| 02_normalization      | O(n)       | Field mapping per record     |
| 03_deduplication      | O(n)       | Hash table lookup            |
| 04_transformation     | O(n)       | Field derivation per record  |
| 05_join_merge         | O(n + m)   | n primary + m secondary      |
| 06_filter_sort        | O(n log n) | Sorting dominates            |
| 07_aggregation        | O(n)       | Single pass grouping         |
| 08_redaction          | O(n)       | Masking per record           |
| 09_response_construct | O(n)       | Template mapping             |
| 10_persistence        | O(n)       | File write                   |
| 11_lineage            | O(1)       | Metadata aggregation         |

**Overall Pipeline**: O(n log n) dominated by sorting operation

---

## Extension Points

### Adding Custom Operations

```mermaid
graph LR
    A[Define Operation] --> B[Implement run Function]
    B --> C[Add JSDoc]
    C --> D[Write Tests]
    D --> E[Update Pipeline]
    E --> F[Generate Docs]

    style A fill:#e1f5ff
    style F fill:#e7f9e7
```

Requirements:
1. Signature: `run(input: DataArray, ctx: RunContext, ...params): OperationResult`
2. Pure function (no side effects except I/O)
3. Complete JSDoc with all required tags
4. Unit tests with edge cases
5. Add to pipeline orchestrator

### Custom Pipeline Configuration

```typescript
const customPipeline = [
  { op: "01_validation", params: { schemaPath: "custom.json" } },
  { op: "04_transformation", params: {} },
  { op: "06_filter_sort", params: { sortKey: "name" } },
  { op: "10_persistence", params: { outputName: "final" } }
];
```

---

## Related Documentation

- **[ADR-001: Documentation Strategy](/adr/adr-001-documentation-strategy)** - JSDoc architecture decision
- **[Visual Documentation Standards](/styleguide/02-visual-documentation)** - Diagram guidelines
- **[Documentation Standards](/styleguide/01-documentation)** - JSDoc tag requirements
- **[Operations Index](/)** - Complete operation reference

---

*This architecture enables modular, testable, and maintainable data transformations following the Eleven Fundamental Data Operations pattern.*
