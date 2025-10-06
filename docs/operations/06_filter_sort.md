# 06_filter_sort

**Category:** Data Filtering

## Description

Filters records based on custom criteria and sorts results by specified field using stable sort algorithm

## Purpose

- Reduce dataset to records matching specific conditions
- Order results for better readability and downstream processing
- Support custom filter logic via predicate functions
- Maintain stable sort order (equal elements preserve original order)

## Input

- input: DataArray (array of records to filter and/or sort)
- ctx: RunContext (execution context with seed and timestamp)
- filterFn: function (optional) - Predicate function returning true to keep record, false to discard
- sortKey: string (optional) - Field name to sort by (lexicographic/string comparison)

## Output

- data: Filtered and/or sorted records
- report: Summary including filteredOut count and sortKey used

## Transformation Rules

1. If filterFn provided → apply filter, keep only records where filterFn returns true
2. If sortKey provided → sort results by specified field using stable sort
3. Sorting uses lexicographic comparison (all values coerced to strings)
4. Missing sort field values treated as empty string
5. Both filter and sort are optional (can apply either, both, or neither)
6. Filter is applied before sort

## Operation Flow

```mermaid
flowchart TD
    A["Input Array"] --> B{filterFn<br/>provided?}
    B -->|Yes| C[Apply Filter]
    B -->|No| D[Skip Filter]
    C --> E["Filtered Array"]
    D --> E
    E --> F{sortKey<br/>provided?}
    F -->|Yes| G["Sort by sortKey<br/>(stable, lexicographic)"]
    F -->|No| H[Skip Sort]
    G --> I["Sorted Array"]
    H --> I
    I --> J["Return Result +<br/>Report"]

    style A fill:#e1f5ff
    style J fill:#e7f9e7
```

### Filter Operation (Marble Diagram)

Shows how filter predicate selects records:

```
Input Records:    ──①(A)──②(I)──③(A)──④(I)──⑤(A)──>
                     │      │      │      │      │
Filter Predicate:    ✓      ✗      ✓      ✗      ✓    (status === "active")
(r => r.status       │             │             │
    === "active")    │             │             │
                     ▼             ▼             ▼
Output Records:   ──①─────────────③─────────────⑤──>

Legend: (A) = active, (I) = inactive, ✓ = keep, ✗ = discard
```

### Sort Operation (Before/After)

Shows reordering by field value:

```
Input Order (unsorted):
  ┌────┬─────────┬────────┐
  │ #  │ name    │ status │
  ├────┼─────────┼────────┤
  │ 1  │ Charlie │ active │
  │ 2  │ Alice   │ active │
  │ 3  │ Bob     │ active │
  └────┴─────────┴────────┘
           │
           ▼ Sort by "name" (lexicographic)
           │
Output Order (sorted):
  ┌────┬─────────┬────────┐
  │ #  │ name    │ status │
  ├────┼─────────┼────────┤
  │ 1  │ Alice   │ active │  ← moved from #2
  │ 2  │ Bob     │ active │  ← moved from #3
  │ 3  │ Charlie │ active │  ← moved from #1
  └────┴─────────┴────────┘
```

### Combined Filter + Sort (Timeline)

Shows complete operation flow:

```
Step 1: Input
  ──Charlie(A)──Alice(I)──Bob(A)──Diana(I)──Eve(A)──>

Step 2: Filter (status === "active")
  ──Charlie(A)─────────────Bob(A)────────────Eve(A)──>
       │                     │                  │
       ✓                     ✓                  ✓

Step 3: Sort by "name"
  ──Bob(A)──────Charlie(A)──────Eve(A)──>
    (1st)         (2nd)           (3rd)

Result: 3 records, alphabetically ordered, all active
```

## Examples

### Example 1

```typescript
// Filter only: Keep active users
Input: [
  { "id": "001", "name": "Alice", "status": "active" },
  { "id": "002", "name": "Bob", "status": "inactive" },
  { "id": "003", "name": "Charlie", "status": "active" }
]
FilterFn: (r) => r.status === "active"

Output: {
  data: [
    { "id": "001", "name": "Alice", "status": "active" },
    { "id": "003", "name": "Charlie", "status": "active" }
  ],
  report: {
    inputCount: 3,
    outputCount: 2,
    filteredOut: 1
  }
}
```

### Example 2

```typescript
// Sort only: Order by name
Input: [
  { "id": "003", "name": "Charlie" },
  { "id": "001", "name": "Alice" },
  { "id": "002", "name": "Bob" }
]
SortKey: "name"

Output: {
  data: [
    { "id": "001", "name": "Alice" },
    { "id": "002", "name": "Bob" },
    { "id": "003", "name": "Charlie" }
  ]
}
```

### Example 3

```typescript
// Filter and sort: Active users ordered by name
Input: [
  { "name": "Charlie", "status": "active" },
  { "name": "Alice", "status": "inactive" },
  { "name": "Bob", "status": "active" }
]
FilterFn: (r) => r.status === "active"
SortKey: "name"

Output: [
  { "name": "Bob", "status": "active" },
  { "name": "Charlie", "status": "active" }
]
```

## Edge Cases

- No filterFn or sortKey: Returns input unchanged (pass-through)
- Filter removes all records: Returns empty array
- Missing sort field: Record sorted as empty string (appears first)
- Null/undefined sort values: Coerced to empty string
- Numeric sort values: Compared lexicographically ("10" < "2")
- Filter function errors: Error propagates (operation fails)

---

*Generated from: `src/ops/06_filter_sort.ts`*
