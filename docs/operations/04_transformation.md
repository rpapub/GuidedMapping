# 04_transformation

**Category:** Data Enrichment

## Description

Derives new fields from existing data and adds processing metadata to enable data lineage tracking

## Purpose

- Compute derived/calculated fields from multiple source fields (e.g., fullName from FirstName + LastName)
- Extract components from composite fields (e.g., domain from email address)
- Add processing lineage metadata for observability (processedAt timestamp, processSeed)
- Enrich records with contextual information without modifying original fields

## Input

- DataArray: Array of records with arbitrary schema (no validation required)
- RunContext: Execution context containing timestamp (ctx.now) and seed (ctx.seed)

## Output

- data: Input records enriched with derived fields and metadata
- report: Transformation summary including operation name, seed, counts, and list of derived fields

## Transformation Rules

1. If both FirstName and LastName fields exist → create fullName as "FirstName LastName"
2. If only name field exists (no FirstName/LastName) → copy to fullName
3. If email field exists and is string → extract domain (text after @)
4. Always add processedAt field with ISO timestamp from ctx.now
5. Always add processSeed field with seed from ctx.seed
6. All transformations are non-destructive (original fields preserved)

## Example

```typescript
Input record:
  {
    "FirstName": "Jane",
    "LastName": "Doe",
    "email": "jane.doe@acme.com",
    "id": "001"
  }

Output record:
  {
    "FirstName": "Jane",
    "LastName": "Doe",
    "email": "jane.doe@acme.com",
    "id": "001",
    "fullName": "Jane Doe",
    "domain": "acme.com",
    "processedAt": "2025-10-05T21:54:09.203Z",
    "processSeed": "GuidedMapping-default"
  }
```

## Edge Cases

- Missing FirstName or LastName: fullName field not created
- Missing both FirstName/LastName but has name field: fullName = name
- Email without @ character: domain field not created
- Nested email (e.g., from.address): not processed (only top-level email field)
- Email as non-string type: domain field not created
- Empty/null email: domain field not created

---

*Generated from: `src/ops/04_transformation.ts`*
