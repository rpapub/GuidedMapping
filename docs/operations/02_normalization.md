# 02_normalization

**Category:** Data Quality

## Description

Standardizes field names and formats to ensure consistent data representation across different source systems

## Purpose

- Unify field naming conventions (e.g., "Id" vs "id", "Name" vs "name")
- Clean string values by trimming whitespace
- Standardize email addresses to lowercase for case-insensitive matching
- Prepare data for downstream operations that expect consistent field names

## Input

- input: DataArray (array of records with potentially inconsistent field names)
- ctx: RunContext (execution context with seed and timestamp)

## Output

- data: Normalized records with standardized field names (id, name, email)
- report: Normalization summary including fieldsNormalized list

## Transformation Rules

1. If "Id" or "id" exists → normalize to lowercase "id"
2. If "Name" or "name" exists → normalize to lowercase "name" and trim whitespace
3. If "Email" or "email" exists → normalize to lowercase "email", convert value to lowercase, trim whitespace
4. Other fields are preserved unchanged
5. Normalized fields are added/updated in-place (original field names may remain)

## Example

```typescript
Input record:
  {
    "Id": "SF-001",
    "Name": "  Acme Corporation  ",
    "Email": "  CONTACT@ACME.COM  "
  }

Output record:
  {
    "Id": "SF-001",
    "Name": "  Acme Corporation  ",
    "Email": "  CONTACT@ACME.COM  ",
    "id": "SF-001",
    "name": "Acme Corporation",
    "email": "contact@acme.com"
  }
```

## Edge Cases

- Missing id/name/email fields: Normalized fields not created
- Null or undefined values: Converted to empty string before processing
- Non-string values: Coerced to string via String() before normalization
- Already normalized fields: Normalized again (idempotent operation)
- Empty strings after trimming: Preserved as empty strings

---

*Generated from: `src/ops/02_normalization.ts`*
