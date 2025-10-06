# 07_aggregation_window

**Category:** Data Filtering

## Description

Groups records by a field value and calculates aggregate metrics (count) for each group

## Purpose

- Summarize large datasets by grouping related records
- Calculate metrics per group (e.g., count customers by region, transactions by product)
- Support optional grouping (all records in single group if no groupBy field)
- Limit detailed records per group to prevent excessive output

## Input

- input: DataArray (array of records to group and aggregate)
- ctx: RunContext (execution context with seed and timestamp)
- groupBy: string (optional) - Field name to group records by

## Output

- data: Array of aggregated group summaries with count and sample records
- report: Aggregation summary including groupCount and groupBy field used

## Transformation Rules

1. If groupBy provided → group records by distinct values of that field
2. If groupBy omitted → place all records in single group with key "_all"
3. Records with missing/null groupBy field → grouped under key "_ungrouped"
4. For each group, calculate count of records
5. Include up to 5 sample records per group (for preview)
6. Store totalRecords count (all records in group, not just samples)

## Examples

### Example 1

```typescript
// Group by status
Input: [
  { "id": "001", "status": "active", "name": "Alice" },
  { "id": "002", "status": "inactive", "name": "Bob" },
  { "id": "003", "status": "active", "name": "Charlie" },
  { "id": "004", "status": "active", "name": "David" }
]
GroupBy: "status"

Output: {
  data: [
    {
      "groupKey": "active",
      "count": 3,
      "records": [
        { "id": "001", "status": "active", "name": "Alice" },
        { "id": "003", "status": "active", "name": "Charlie" },
        { "id": "004", "status": "active", "name": "David" }
      ],
      "totalRecords": 3
    },
    {
      "groupKey": "inactive",
      "count": 1,
      "records": [
        { "id": "002", "status": "inactive", "name": "Bob" }
      ],
      "totalRecords": 1
    }
  ],
  report: {
    inputCount: 4,
    outputCount: 2,
    groupCount: 2,
    groupBy: "status"
  }
}
```

### Example 2

```typescript
// No grouping (all records in one group)
Input: [{ "id": "001" }, { "id": "002" }]
GroupBy: undefined

Output: {
  data: [{
    "groupKey": "_all",
    "count": 2,
    "records": [{ "id": "001" }, { "id": "002" }],
    "totalRecords": 2
  }]
}
```

### Example 3

```typescript
// More than 5 records per group
Input: [
  { "status": "active", "id": "001" },
  { "status": "active", "id": "002" },
  // ... 8 more active records
]
GroupBy: "status"

Output: {
  groupKey: "active",
  count: 10,
  records: [...],  // Only first 5 records
  totalRecords: 10
}
```

## Edge Cases

- Empty input: Returns empty array, groupCount = 0
- All records have same group value: Single group returned
- Missing groupBy field in all records: All grouped under "_ungrouped"
- Null/undefined groupBy values: Grouped under "_ungrouped"
- More than 5 records per group: Only first 5 included in records array
- Group field with complex values (objects/arrays): Coerced to string via String()

---

*Generated from: `src/ops/07_aggregation_window.ts`*
