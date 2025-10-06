# 01_validation: Input → Output Comparison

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
  "OwnerId": "005xx00000ABCD1AAP"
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

## Statistics

- **Input records:** 20
- **Output records:** 20
- **Input fields per record:** 6
- **Output fields per record:** 6
- **Valid records:** 20
- **Invalid records:** 0

---

*Auto-generated visualization • [View operation documentation](../../operations/01_validation.md)*
