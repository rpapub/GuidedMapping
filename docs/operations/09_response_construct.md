# 09_response_construct

**Category:** Data Delivery

## Description

Constructs API-ready response objects with metadata and optional field mapping based on templates

## Purpose

- Format processed data for external API responses
- Add metadata (timestamp, domain, seed) for traceability
- Support field name mapping via templates (e.g., internal → external field names)
- Separate data from metadata for clean API structure

## Input

- input: DataArray (array of processed records ready for delivery)
- ctx: RunContext (execution context with metadata to include)
- template: Record<string, string> (optional) - Field mapping from source to target names

## Output

- data: Array of response objects with data and metadata sections
- report: Response construction summary including template used

## Transformation Rules

1. If no template provided → wrap each record in default structure with data + metadata
2. If template provided → map fields according to template (targetKey: sourceKey)
3. Default metadata includes: processedAt, domain, seed
4. Template-based responses use _metadata field instead of metadata
5. Missing source fields in template mapping → undefined in output
6. All records are included in output (no filtering)

## Examples

### Example 1

```typescript
// Default response (no template)
Input: [
  { "id": "001", "name": "Alice", "status": "active" }
]
Template: undefined

Output: {
  data: [
    {
      "data": { "id": "001", "name": "Alice", "status": "active" },
      "metadata": {
        "processedAt": "2025-10-06T10:00:00Z",
        "domain": "example",
        "seed": "GuidedMapping-001"
      }
    }
  ]
}
```

### Example 2

```typescript
// Template-based field mapping
Input: [
  { "internalId": "001", "userName": "alice", "accountStatus": "active" }
]
Template: {
  "id": "internalId",
  "name": "userName",
  "status": "accountStatus"
}

Output: {
  data: [
    {
      "id": "001",
      "name": "alice",
      "status": "active",
      "_metadata": {
        "processedAt": "2025-10-06T10:00:00Z",
        "domain": "example"
      }
    }
  ]
}
```

### Example 3

```typescript
// Missing source fields
Input: [{ "id": "001", "name": "Alice" }]
Template: { "id": "id", "email": "emailAddress" }  // emailAddress doesn't exist

Output: {
  id: "001",
  email: undefined,  // missing field
  _metadata: { ... }
}
```

## Edge Cases

- Empty input array: Returns empty array
- Empty template object: All fields undefined except _metadata
- Source field missing in record: Target field set to undefined
- Template with duplicate target keys: Last mapping wins
- Null/undefined source values: Preserved in output
- Complex nested objects: Shallow copy only (nested objects not deep-cloned)

---

*Generated from: `src/ops/09_response_construct.ts`*
