# 08_redaction: Input → Output Comparison

**Auto-generated from:** `out/runs/2025-10-06T11-39-56Z`
**Timestamp:** 2025-10-06T11:39:56.473Z
**Seed:** GuidedMapping-default

---

## Sample Record Transformation

### Input Record

```json
{}
```

### Output Record

```json
{
  "Id": "001xx00000ABCDQAA4",
  "Name": "Acme Corporation",
  "Industry": "Technology",
  "Type": "Customer - Direct",
  "BillingCountry": "USA",
  "OwnerId": "005xx00000ABCD1AAP",
  "id": "001xx00000ABCDQAA4",
  "name": "Acme Corporation",
  "fullName": "Acme Corporation",
  "processedAt": "2025-10-06T11:39:56.473Z",
  "processSeed": "GuidedMapping-default"
}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `BillingCountry` | **Added** | New field |
| `Id` | **Added** | New field |
| `Industry` | **Added** | New field |
| `Name` | **Added** | New field |
| `OwnerId` | **Added** | New field |
| `Type` | **Added** | New field |
| `fullName` | **Added** | New field |
| `id` | **Added** | New field |
| `name` | **Added** | New field |
| `processSeed` | **Added** | New field |
| `processedAt` | **Added** | New field |

## Statistics

- **Input records:** 0
- **Output records:** 12
- **Output fields per record:** 11

---

*Auto-generated visualization • [View operation documentation](../../operations/08_redaction.md)*
