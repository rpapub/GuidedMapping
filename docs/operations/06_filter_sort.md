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
