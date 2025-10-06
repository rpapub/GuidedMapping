# 01_validation

**Category:** Data Quality

## Description

Validates input records against a JSON Schema and reports validation errors

## Purpose

- Ensure data conforms to expected schema before processing
- Identify invalid records early in the pipeline to prevent downstream errors
- Generate detailed validation error reports for troubleshooting
- Support optional schema validation (pass-through when no schema provided)

## Input

- input: DataArray (array of records to validate)
- ctx: RunContext (execution context with seed and timestamp)
- schemaPath: string (optional path to JSON Schema file, e.g., "schemas/contact.json")

## Output

- data: Original input records (unchanged, always passed through)
- report: Validation summary including validCount, errorCount, and up to 10 error messages

## Transformation Rules

1. If schemaPath is provided → validate all records against the schema
2. If schemaPath is omitted → skip validation, mark all records as valid
3. Validation errors include field path and error message
4. Only first 10 errors are included in report (to avoid excessive output)
5. Data is always passed through unchanged (validation does not filter records)

## Examples

### Example 1

```typescript
// With schema validation
Input: [{ "id": "001", "email": "invalid-email" }]
Schema: { "properties": { "email": { "format": "email" } } }
Output: {
  data: [{ "id": "001", "email": "invalid-email" }],  // unchanged
  report: {
    operation: "validation",
    validCount: 0,
    errorCount: 1,
    errors: ["email: must match format 'email'"]
  }
}
```

### Example 2

```typescript
// Without schema (pass-through)
Input: [{ "id": "001", "name": "Test" }]
Output: {
  data: [{ "id": "001", "name": "Test" }],
  report: {
    operation: "validation",
    validCount: 1,
    errorCount: 0,
    errors: []
  }
}
```

## Edge Cases

- No schema provided: All records marked as valid (validCount = inputCount)
- Schema file not found: Validation fails, errorCount > 0
- Empty input array: validCount = 0, errorCount = 0
- More than 10 errors: Only first 10 errors reported
- Invalid JSON Schema: Validation may fail with schema parsing error

---

*Generated from: `src/ops/01_validation.ts`*
