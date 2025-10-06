# 03_deduplication

**Category:** Data Quality

## Description

Removes duplicate records based on configurable key fields using deterministic hash-based matching

## Purpose

- Eliminate redundant records from datasets before processing
- Reduce data volume for improved performance in downstream operations
- Prevent double-counting in aggregations and analytics
- Support flexible deduplication keys (single field or composite keys)

## Input

- input: DataArray (array of records that may contain duplicates)
- ctx: RunContext (execution context with seed and timestamp)
- keyFields: string[] (optional, defaults to ["id"]) - Fields to use for uniqueness check

## Output

- data: Deduplicated array containing only first occurrence of each unique record
- report: Deduplication summary including duplicatesRemoved count and keyFields used

## Transformation Rules

1. Generate composite key by joining values of all keyFields with "|" separator
2. Hash the composite key using deterministic hash function
3. Keep first occurrence of each unique hash value
4. Discard subsequent occurrences (duplicates)
5. Preserve insertion order of first occurrences
6. Missing key field values treated as empty string

## Operation Flow

```mermaid
flowchart TD
    A["Input Array<br/>record₀, record₁, ..., recordₙ"] --> B["Initialize seen = new Set()"]
    B --> C["Initialize result = empty array"]
    C --> D{For each record}
    D --> E["Build composite key<br/>keyFields.join('|')"]
    E --> F["hash = hash(compositeKey, seed)"]
    F --> G{hash in seen?}
    G -->|Yes| H["Skip record<br/>(duplicate)"]
    G -->|No| I["Add hash to seen"]
    I --> J["Add record to result"]
    H --> K{More records?}
    J --> K
    K -->|Yes| D
    K -->|No| L["Return deduplicated array"]

    style A fill:#e1f5ff
    style L fill:#e7f9e7
    style H fill:#ffe1e1
    style J fill:#e7f9e7
```

### Hash-Based Matching Visualization

```
┌────────────────────────────────────────────────┐
│ Input: 4 records                               │
│ ┌──────────────────────────────────────────┐   │
│ │ 0: { "id": "001", "name": "Alice" }      │   │
│ │ 1: { "id": "002", "name": "Bob" }        │   │
│ │ 2: { "id": "001", "name": "Alice Upd." } │   │  ← duplicate!
│ │ 3: { "id": "003", "name": "Charlie" }    │   │
│ └──────────────────────────────────────────┘   │
└──────────────┬─────────────────────────────────┘
               │ keyFields = ["id"]
               ▼
┌────────────────────────────────────────────────┐
│ Build Composite Keys & Hash                    │
│                                                 │
│ Record 0: key="001" → hash("001",seed) → h₁    │
│ Record 1: key="002" → hash("002",seed) → h₂    │
│ Record 2: key="001" → hash("001",seed) → h₁    │  ← same hash!
│ Record 3: key="003" → hash("003",seed) → h₃    │
└──────────────┬─────────────────────────────────┘
               │
               ▼
┌────────────────────────────────────────────────┐
│ Hash Table (seen)                              │
│ ┌───────────┬─────────┬──────────────────────┐ │
│ │ Iteration │ Hash    │ Action               │ │
│ ├───────────┼─────────┼──────────────────────┤ │
│ │ 0         │ h₁      │ ✓ New → Keep         │ │
│ │ 1         │ h₂      │ ✓ New → Keep         │ │
│ │ 2         │ h₁      │ ✗ Duplicate → Skip   │ │
│ │ 3         │ h₃      │ ✓ New → Keep         │ │
│ └───────────┴─────────┴──────────────────────┘ │
│ seen = {h₁, h₂, h₃}                            │
└──────────────┬─────────────────────────────────┘
               │ Keep only first occurrences
               ▼
┌────────────────────────────────────────────────┐
│ Output: 3 records                              │
│ ┌──────────────────────────────────────────┐   │
│ │ 0: { "id": "001", "name": "Alice" }      │   │  ← first kept
│ │ 1: { "id": "002", "name": "Bob" }        │   │
│ │ 2: { "id": "003", "name": "Charlie" }    │   │
│ └──────────────────────────────────────────┘   │
│ duplicatesRemoved: 1                           │
└────────────────────────────────────────────────┘
```

## Examples

### Example 1

```typescript
Input:
  [
    { "id": "001", "name": "Alice" },
    { "id": "002", "name": "Bob" },
    { "id": "001", "name": "Alice Updated" },  // duplicate id
    { "id": "003", "name": "Charlie" }
  ]
KeyFields: ["id"]

Output:
  {
    data: [
      { "id": "001", "name": "Alice" },        // first occurrence kept
      { "id": "002", "name": "Bob" },
      { "id": "003", "name": "Charlie" }
    ],
    report: {
      operation: "deduplication",
      inputCount: 4,
      outputCount: 3,
      duplicatesRemoved: 1,
      keyFields: ["id"]
    }
  }
```

### Example 2

```typescript
// Composite key deduplication
Input: [
  { "email": "alice@example.com", "phone": "555-0001" },
  { "email": "alice@example.com", "phone": "555-0002" },  // different phone
  { "email": "alice@example.com", "phone": "555-0001" }   // exact duplicate
]
KeyFields: ["email", "phone"]

Output: {
  data: [
    { "email": "alice@example.com", "phone": "555-0001" },
    { "email": "alice@example.com", "phone": "555-0002" }
  ],
  duplicatesRemoved: 1
}
```

## Edge Cases

- Empty input array: Returns empty array, duplicatesRemoved = 0
- No duplicates: Returns all records unchanged, duplicatesRemoved = 0
- All duplicates: Returns single record (first occurrence), duplicatesRemoved = n-1
- Missing key field: Treated as empty string in composite key
- Null/undefined key values: Coerced to empty string
- Hash collisions: Extremely rare with deterministic hash function, would incorrectly mark as duplicate

---

*Generated from: `src/ops/03_deduplication.ts`*
