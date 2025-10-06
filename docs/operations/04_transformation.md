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

## Operation Flow

```mermaid
flowchart TD
    A["Input Record"] --> B{Has FirstName<br/>& LastName?}
    B -->|Yes| C["fullName =<br/>FirstName + ' ' + LastName"]
    B -->|No| D{Has name<br/>field?}
    D -->|Yes| E["fullName = name"]
    D -->|No| F[Skip fullName]
    C --> G{Has email<br/>field?}
    E --> G
    F --> G
    G -->|Yes| H["domain =<br/>email.split('@') second part"]
    G -->|No| I[Skip domain]
    H --> J["Add processedAt =<br/>ctx.now"]
    I --> J
    J --> K["Add processSeed =<br/>ctx.seed"]
    K --> L["Enriched Record"]

    style A fill:#e1f5ff
    style L fill:#e7f9e7
```

### Field Derivation Tree

Shows how new fields are computed from existing fields:

```
Original Record Fields
┌────────────┬─────────────┬──────────────────────┐
│ FirstName  │ LastName    │ email                │
│ "Jane"     │ "Doe"       │ "jane.doe@acme.com"  │
└─────┬──────┴──────┬──────┴─────────┬────────────┘
      │             │                │
      ▼             ▼                ▼
   ┌──────────────────┐         ┌──────────┐
   │ Concatenate      │         │ Split    │
   │ with " "         │         │ on "@"   │
   └────────┬─────────┘         └────┬─────┘
            │                        │
            ▼                        ▼
      ┌──────────┐            ┌──────────┐
      │ fullName │            │  domain  │
      │"Jane Doe"│            │"acme.com"│
      └──────────┘            └──────────┘

Context Data (RunContext)
┌────────────────────┬─────────────────────┐
│ ctx.now            │ ctx.seed            │
│ "2025-10-06T..."   │ "GuidedMapping-001" │
└──────────┬─────────┴──────────┬──────────┘
           │                    │
           ▼                    ▼
     ┌─────────────┐      ┌──────────────┐
     │ processedAt │      │ processSeed  │
     │ (timestamp) │      │ (tracking)   │
     └─────────────┘      └──────────────┘

All fields combined → Enriched Record
```

### Before/After Comparison

```
Input Record:
┌──────────────┬─────────────────────┬─────────┐
│ Field        │ Value               │ Type    │
├──────────────┼─────────────────────┼─────────┤
│ FirstName    │ "Jane"              │ string  │
│ LastName     │ "Doe"               │ string  │
│ email        │ "jane.doe@acme.com" │ string  │
│ id           │ "001"               │ string  │
└──────────────┴─────────────────────┴─────────┘
                       │
                       ▼ Transformation Applied
                       │
Output Record (Enriched):
┌──────────────┬─────────────────────────┬──────────────────────┐
│ Field        │ Value                   │ Source/Derivation    │
├──────────────┼─────────────────────────┼──────────────────────┤
│ FirstName    │ "Jane"                  │ (original)           │
│ LastName     │ "Doe"                   │ (original)           │
│ email        │ "jane.doe@acme.com"     │ (original)           │
│ id           │ "001"                   │ (original)           │
│ fullName     │ "Jane Doe"              │ FirstName + LastName │
│ domain       │ "acme.com"              │ email.split("@")[1]  │
│ processedAt  │ "2025-10-06T10:00:00Z"  │ ctx.now              │
│ processSeed  │ "GuidedMapping-001"     │ ctx.seed             │
└──────────────┴─────────────────────────┴──────────────────────┘

Summary: 4 original fields + 4 derived fields = 8 total fields
```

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
