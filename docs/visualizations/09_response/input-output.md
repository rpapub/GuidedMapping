# 09_response: Input → Output Comparison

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
  "OwnerId": "005xx00000ABCD1AAP",
  "id": "001xx00000ABCDQAA4",
  "name": "Acme Corporation",
  "fullName": "Acme Corporation",
  "processedAt": "2025-10-06T11:39:56.473Z",
  "processSeed": "GuidedMapping-default"
}
```

### Output Record

```json
{
  "data": {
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
  },
  "metadata": {
    "processedAt": "2025-10-06T11:39:56.473Z",
    "domain": "salesforce",
    "seed": "GuidedMapping-default"
  }
}
```

## Field Changes

| Field | Status | Note |
|-------|--------|------|
| `BillingCountry` | **Removed** | Field dropped |
| `Id` | **Removed** | Field dropped |
| `Industry` | **Removed** | Field dropped |
| `Name` | **Removed** | Field dropped |
| `OwnerId` | **Removed** | Field dropped |
| `Type` | **Removed** | Field dropped |
| `data` | **Added** | New field |
| `fullName` | **Removed** | Field dropped |
| `id` | **Removed** | Field dropped |
| `metadata` | **Added** | New field |
| `name` | **Removed** | Field dropped |
| `processSeed` | **Removed** | Field dropped |
| `processedAt` | **Removed** | Field dropped |

## Statistics

- **Input records:** 12
- **Output records:** 12
- **Input fields per record:** 11
- **Output fields per record:** 2

---

*Auto-generated visualization • [View operation documentation](../../operations/09_response.md)*
