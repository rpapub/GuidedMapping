# 02_normalization: Input → Output Comparison

**Auto-generated from:** `out/runs/2025-10-06T11-39-56Z`
**Timestamp:** 2025-10-06T11:39:56.473Z
**Seed:** GuidedMapping-default

---

## Sample Record Transformation

### Input Record

```json
{
  "Id": "001xx00000ABCDQAA4",
  "Name": "Acme Corporation",
  "Industry": "Technology",
  "Type": "Customer - Direct",
  "BillingCountry": "USA",
  "OwnerId": "005xx00000ABCD1AAP"
}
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
  "name": "Acme Corporation"
}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `BillingCountry` | Preserved | Unchanged |
| `Id` | Preserved | Unchanged |
| `Industry` | Preserved | Unchanged |
| `Name` | Preserved | Unchanged |
| `OwnerId` | Preserved | Unchanged |
| `Type` | Preserved | Unchanged |
| `id` | **Added** | New field |
| `name` | **Added** | New field |

## Statistics

- **Input records:** 20
- **Output records:** 20
- **Input fields per record:** 6
- **Output fields per record:** 8

---

*Auto-generated visualization • [View operation documentation](../../operations/02_normalization.md)*
